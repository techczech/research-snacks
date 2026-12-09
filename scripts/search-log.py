#!/usr/bin/env python3
"""Every web search query of a Research Snack run, verbatim, from agent transcripts (Claude Code and Codex).

Usage (run as `python3 -I` from outside the data folders):
  python3 -I scripts/search-log.py [PATH ...] [--t3-thread TITLE_OR_ID ...]
      [--since ISO] [--until ISO] [--no-children] [--out searches.jsonl]

PATH is a Claude Code session transcript (its <session-id>/subagents/*.jsonl are added), a single
Claude subagent transcript, or a Codex rollout (rollout-*.jsonl or .jsonl.zst). Codex child rollouts
(session_meta parent_thread_id or forked_from_id) are added unless --no-children.
--t3-thread resolves a T3 Code thread (exact id or title substring) through T3's state database,
opened read-only, to its provider sessions and its subagent and delegated threads, as agent-usage.py does.

Writes one JSON line per search to stdout (or --out), in time order:
  {"query", "time", "instance", "harness", "model", "purpose_context", "flag": null}
purpose_context is the first 160 characters of the agent's last message before the search.
flag is always null: marking a query that carries a value nobody supplied (search smuggling) is a
judgement step for the person or agent that reads the log. This script does not do it.
Counts per harness go to stderr. Standard library only; no network.

Searches found: Claude Code WebSearch calls, WebFetch calls of a search-engine URL, and search MCP
tools; Codex web_search_call items and `tools.web__run({search_query:[{q:...}]})` inside exec calls
(how GPT-6 Sol/Astra/Luna search). Codex Oxford (its own home and the default Codex home) is refused; Claude
Enterprise is read like the other Claude homes; Codex Personal is the .codex-t3 home."""
import argparse, datetime as dt, glob, json, os, re, sqlite3, subprocess, sys, urllib.parse

HOME = os.path.expanduser("~")
CODEX_ROOTS = [os.path.join(HOME, ".codex-t3")]
CLAUDE_ROOTS = [os.path.join(HOME, ".claude_personal", "projects"), os.path.join(HOME, ".claude", "projects"),
                os.path.join(HOME, ".claude_enterprise", "projects")]
T3_DB = os.path.join(HOME, ".t3", "userdata", "statev2.sqlite")
SEARCH_URL = re.compile(r"(google\.[a-z.]+/search|bing\.com/search|duckduckgo\.com/(\?|html)|search\.brave\.com/search"
                        r"|scholar\.google|/search\?q=|search\?query=)", re.I)
NOT_SEARCH_MCP = {"claude_ai_Gmail", "claude_ai_Google_Drive", "claude_ai_Google_Calendar", "readwise",
                  "notion-aicc", "t3-code", "claude_ai_Claude_Docs"}
WEBRUN_Q = re.compile(r"""\bq\s*:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)""")
CONTEXT_CHARS = 160


def parse_time(s):
    if not s:
        return None
    t = dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
    return t if t.tzinfo else t.replace(tzinfo=dt.timezone.utc)


def in_window(ts, since, until):
    t = parse_time(ts) if ts else None
    if t is None:
        return not (since or until)
    return (not since or t >= since) and (not until or t <= until)


def forbidden(path):
    p = os.path.realpath(path)
    # Codex Oxford (codex-enterprise home and the default Codex home). Claude Enterprise is read like
    # the other Claude homes (Dominik, 9 Dec 2026).
    default_home = os.path.join(HOME, ".codex")
    return ("/.codex-enterprise" in p
            or p == default_home or p.startswith(default_home + os.sep))


def read_text(path):
    if path.endswith(".zst"):
        return subprocess.run(["zstd", "-dc", path], capture_output=True).stdout.decode("utf-8", "replace")
    with open(path, encoding="utf-8", errors="replace") as fh:
        return fh.read()


def read_jsonl(path):
    for line in read_text(path).split("\n"):
        try:
            yield json.loads(line)
        except ValueError:
            continue


def first_line(path):
    """Only the first record, without reading the whole rollout."""
    if path.endswith(".zst"):
        proc = subprocess.Popen(["zstd", "-dc", path], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        raw = proc.stdout.readline()
        proc.kill()
        proc.wait()
        line = raw.decode("utf-8", "replace")
    else:
        with open(path, encoding="utf-8", errors="replace") as fh:
            line = fh.readline()
    try:
        return json.loads(line or "{}")
    except ValueError:
        return {}


def is_codex(path):
    return first_line(path).get("type") == "session_meta"


def one_line(text):
    return " ".join((text or "").split())[:CONTEXT_CHARS]


def js_str(lit):
    body = lit[1:-1]
    if "\\" in body:
        try:
            return json.loads('"' + body.replace('"', '\\"') + '"')
        except ValueError:
            pass
    return body


# ---------- Claude Code ----------

def claude_label(path):
    meta = path[:-6] + ".meta.json"
    if os.path.exists(meta):
        with open(meta, encoding="utf-8") as fh:
            m = json.load(fh)
        return m.get("description") or m.get("agentType") or "Claude subagent"
    title = cwd = None
    for d in read_jsonl(path):
        if d.get("type") == "custom-title" and d.get("customTitle"):
            title = d["customTitle"]
        cwd = cwd or d.get("cwd")
    return title or (os.path.basename(cwd) if cwd else "Claude Code session")


def claude_files(path):
    """A main session plus its subagents; a subagent file on its own."""
    if os.path.basename(os.path.dirname(path)) == "subagents":
        return [path]
    return [path] + sorted(glob.glob(os.path.join(path[:-6], "subagents", "*.jsonl")))


def claude_searches(path, instance, since, until):
    out, said = [], ""
    for d in read_jsonl(path):
        m = d.get("message")
        if d.get("type") != "assistant" or not isinstance(m, dict) or not isinstance(m.get("content"), list):
            continue
        for b in m["content"]:
            if not isinstance(b, dict):
                continue
            if b.get("type") == "text" and b.get("text"):
                said = b["text"]
            if b.get("type") != "tool_use":
                continue
            name, inp = b.get("name") or "", b.get("input") or {}
            q = None
            if name == "WebSearch":
                q = inp.get("query")
            elif name == "WebFetch" and SEARCH_URL.search(inp.get("url") or ""):
                q = inp["url"]
            elif name.startswith("mcp__") and "search" in name.lower() and name.split("__")[1] not in NOT_SEARCH_MCP:
                q = json.dumps(inp, ensure_ascii=False)[:300]
            if q and in_window(d.get("timestamp"), since, until):
                out.append(dict(query=q, time=d.get("timestamp"), instance=instance, harness="Claude Code",
                                model=m.get("model"), purpose_context=one_line(said), flag=None))
    return out


# ---------- Codex ----------

def codex_meta(path):
    d = first_line(path)
    return d.get("payload") or {} if d.get("type") == "session_meta" else {}


def codex_label(meta):
    if meta.get("agent_path"):
        base = meta["agent_path"].rstrip("/").rsplit("/", 1)[-1].replace("_", " ").capitalize()
        return f"{base} ({meta['agent_nickname']})" if meta.get("agent_nickname") else base
    return os.path.basename(meta.get("cwd") or "") or "Codex session"


def codex_searches(path, instance, since, until):
    out, model, said = [], None, ""
    for d in read_jsonl(path):
        t, p = d.get("type"), d.get("payload") or {}
        if t == "turn_context":
            model = p.get("model") or model
        elif t == "event_msg" and p.get("type") == "thread_settings_applied":
            model = model or (p.get("thread_settings") or {}).get("model")
        elif t == "event_msg" and p.get("type") == "agent_message" and p.get("message"):
            said = p["message"]
        elif t == "response_item" and p.get("type") == "message" and p.get("role") == "assistant":
            for b in p.get("content") or []:
                if isinstance(b, dict) and b.get("text"):
                    said = b["text"]
        qs = []
        if p.get("type") == "web_search_call":
            a = p.get("action") or {}
            qs += [a["query"]] if a.get("query") else []
            qs += list(a.get("queries") or [])
        elif p.get("type") == "custom_tool_call" and p.get("name") == "exec":
            inp = p.get("input") or ""
            if "web__run" in inp or "web.run" in inp or "search_query" in inp:
                for seg in re.finditer(r"search_query\s*:\s*\[(.*?)\]\s*[,}]", inp, re.S):
                    qs += [js_str(m.group(1)) for m in WEBRUN_Q.finditer(seg.group(1))]
        if qs and in_window(d.get("timestamp"), since, until):
            for q in qs:
                out.append(dict(query=q, time=d.get("timestamp"), instance=instance, harness="Codex",
                                model=model, purpose_context=one_line(said), flag=None))
    return out


def codex_roots():
    env = os.environ.get("SEARCH_LOG_CODEX_ROOTS")
    roots = env.split(os.pathsep) if env else CODEX_ROOTS
    return [r for r in roots if os.path.isdir(r) and not forbidden(r)]


def all_rollouts():
    out = []
    for root in codex_roots():
        for sub in ("sessions", "archived_sessions"):
            out += glob.glob(os.path.join(root, sub, "**", "rollout-*.jsonl*"), recursive=True)
    return [p for p in out if not forbidden(p)]


def codex_children(path, pool):
    own = codex_meta(path).get("id")
    if not own:
        return []
    kids = [(m.get("timestamp") or "", p) for p, m in pool
            if own in (m.get("parent_thread_id"), m.get("forked_from_id")) and m.get("id") != own]
    return [p for _, p in sorted(kids)]


def find_codex(native_id):
    for p in all_rollouts():
        if native_id in os.path.basename(p):
            return p
    return None


def find_claude(native_id):
    env = os.environ.get("SEARCH_LOG_CLAUDE_ROOTS")
    for root in (env.split(os.pathsep) if env else CLAUDE_ROOTS):
        hits = glob.glob(os.path.join(root, "*", f"{native_id}.jsonl"))
        if hits:
            return hits[0]
    return None


# ---------- T3 ----------

def t3_instances(query, db_path):
    """[(label, harness, path or None)] for a T3 thread, its subagents and delegated threads."""
    con = sqlite3.connect(f"file:{urllib.parse.quote(db_path)}?mode=ro", uri=True)
    rows = con.execute("select thread_id, title from orchestration_v2_projection_threads "
                       "where thread_id = ? or lower(title) like ?", (query, f"%{query.lower()}%")).fetchall()
    exact = [r for r in rows if r[0] == query or (r[1] or "").lower() == query.lower()]
    rows = exact or rows
    if len(rows) != 1:
        sys.exit(f"--t3-thread {query!r} matched {len(rows)} threads: " + "; ".join((r[1] or "?") for r in rows[:10]))
    out, todo, done = [], [rows[0]], set()
    while todo:
        tid, title = todo.pop(0)
        if tid in done:
            continue
        done.add(tid)
        label = title or tid
        if label.startswith("/root/"):
            label = label.rsplit("/", 1)[-1].replace("_", " ").capitalize()
        for (payload,) in con.execute("select payload_json from orchestration_v2_projection_provider_threads "
                                      "where thread_id = ?", (tid,)):
            p = json.loads(payload or "{}")
            ref = p.get("nativeThreadRef") or {}
            if (p.get("providerInstanceId") or "") == "codex-enterprise" or not ref.get("nativeId"):
                continue
            driver = p.get("driver") or ref.get("driver")
            if driver == "codex":
                out.append((label, "Codex", find_codex(ref["nativeId"])))
            elif driver == "claudeAgent":
                out.append((label, "Claude Code", find_claude(ref["nativeId"])))
            else:
                out.append((label, driver or "unknown", None))
        for (child,) in con.execute("select child_thread_id from orchestration_v2_projection_subagents "
                                    "where thread_id = ? order by started_at", (tid,)):
            if child and child not in done:
                t = con.execute("select thread_id, title from orchestration_v2_projection_threads "
                                "where thread_id = ?", (child,)).fetchone()
                todo.append(t or (child, None))
    con.close()
    return out


# ---------- assemble ----------

def collect(args):
    since, until = parse_time(args.since), parse_time(args.until)
    order, seen, gaps = [], set(), []

    def push(path, label=None, harness=None):
        if path is None:
            gaps.append(f"{label} ({harness}): no transcript readable here")
            return
        rp = os.path.realpath(path)
        if rp in seen:
            return
        if forbidden(rp):
            gaps.append(f"{label or os.path.basename(rp)}: refused (Codex Oxford home)")
            return
        seen.add(rp)
        order.append((label, "Codex" if is_codex(rp) else "Claude Code", rp))

    for q in args.t3_thread:
        for label, harness, path in t3_instances(q, args.t3_db):
            if path and harness == "Claude Code":
                for i, f in enumerate(claude_files(path)):
                    push(f, label if i == 0 else None)
            else:
                push(path, label, harness)
    for p in args.paths:
        if forbidden(p):
            gaps.append(f"{os.path.basename(p)}: refused (Codex Oxford home)")
        elif is_codex(p):
            push(p)
        else:
            for f in claude_files(p):
                push(f)
    if not args.no_children:
        pool = [(p, codex_meta(p)) for p in all_rollouts()]
        i = 0
        while i < len(order):
            label, harness, path = order[i]
            if harness == "Codex":
                new = [os.path.realpath(k) for k in codex_children(path, pool)]
                new = [k for k in new if k not in seen]
                seen.update(new)
                order[i + 1:i + 1] = [(None, "Codex", k) for k in new]
            i += 1

    rows = []
    for label, harness, path in order:
        if harness == "Codex":
            meta = codex_meta(path)
            name = label or codex_label(meta)
            iid = meta.get("id") or os.path.basename(path)
            rows += codex_searches(path, f"{name} [{iid[:8]}]", since, until)
        else:
            name = label or claude_label(path)
            iid = os.path.basename(path)[:-6]
            rows += claude_searches(path, f"{name} [{iid[:8]}]", since, until)
    rows.sort(key=lambda r: r["time"] or "")
    return rows, gaps


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("paths", nargs="*")
    ap.add_argument("--t3-thread", action="append", default=[])
    ap.add_argument("--t3-db", default=T3_DB)
    ap.add_argument("--since")
    ap.add_argument("--until")
    ap.add_argument("--no-children", action="store_true")
    ap.add_argument("--out", help="write JSONL here instead of stdout")
    args = ap.parse_args(argv)
    if not args.paths and not args.t3_thread:
        ap.error("give at least one transcript or rollout path, or --t3-thread")
    rows, gaps = collect(args)
    fh = open(args.out, "w", encoding="utf-8") if args.out else sys.stdout
    for r in rows:
        fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    if args.out:
        fh.close()
    by = {}
    for r in rows:
        by[r["harness"]] = by.get(r["harness"], 0) + 1
    print(f"{len(rows)} searches: " + ", ".join(f"{k} {v}" for k, v in sorted(by.items())), file=sys.stderr)
    for g in gaps:
        print("gap:", g, file=sys.stderr)


if __name__ == "__main__":
    main()
