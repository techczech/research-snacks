#!/usr/bin/env python3
"""Extract every web search query made in agent sessions that worked on Research Snacks.

Read-only. Prints nothing but counts. Writes queries_raw.jsonl (one search per line).

Sources
  Claude Code : ~/.claude*/projects/**/*.jsonl  -> tool_use WebSearch {query}, WebFetch of search URLs
  Codex       : the Codex Personal home's {sessions,archived_sessions}/**/rollout-*.jsonl(.zst)
                -> payload web_search_call {action.query}, and `tools.web__run({search_query:[{q:..}]})`
                   inside custom_tool_call `exec` inputs (how GPT-6.x Sol/Astra/Luna search)

A session is IN SCOPE when its cwd is a snack repo/worktree OR its first user message
mentions a snack (brief_snack). Out-of-scope sessions are not written.
Usage: python3 -I extract_searches.py OUT.jsonl [CAND_LIST_FILE ...]
"""
import json, os, re, sys, glob, subprocess, io, datetime

HOME = os.path.expanduser("~")
SINCE = os.environ.get("SNACK_SINCE", "2026-11-15")  # first snack is 2026-11-16; set SNACK_SINCE=2026-08-01 to include the August explorations
SINCE_EPOCH = int(datetime.datetime.fromisoformat(SINCE).replace(tzinfo=datetime.timezone.utc).timestamp())
CWD_RE = re.compile(r"research-snacks|idea-explorations-modeling|research-snack", re.I)
BRIEF_RE = re.compile(r"research snack|research-snack|researchsnacks|snack", re.I)
SEARCH_URL_RE = re.compile(r"(google\.[a-z.]+/search|bing\.com/search|duckduckgo\.com/\?|duckduckgo\.com/html|search\.brave\.com/search|scholar\.google|/search\?q=|search\?query=)", re.I)


SNACK_KEYS = {
    "one-in-270-jobs": ["one-in-270-jobs", "occupation-obsolescence", "elevator operator"],
    "ai-wealth-control-2035": ["ai-wealth-control-2035", "pace-ai-wealth-control", "ai-wealth-model"],
    "can-a-cake-be-sickly": ["can-a-cake-be-sickly", "cake-be-sickly"],
    "pace-of-change-1900-2026": ["pace-of-change"],
    "ai-capex-historical-booms": ["ai-capex-historical-booms"],
    "canals-nuclear-investment-booms": ["canals-nuclear"],
    "decipherment-methods-and-agents": ["decipherment-methods"],
    "hawks-and-doves": ["hawks-and-doves", "hawks-kill-doves"],
    "literally-pet-peeve-redo": ["literally-pet-peeve"],
    "revolution-speed-2011-redo": ["revolution-speed"],
    "roman-numerals-across-periods": ["roman-numerals-across", "roman-numeral-reader"],
    "medicine-training-routes": ["medicine-training-routes", "professional-qualification-duration"],
    "questionnaire-keyword-associations": ["questionnaire-keyword"],
    "greek-words-for-wisdom": ["greek-words-for-wisdom"],
    "price-of-saturation": ["price-of-saturation"],
    "small-score-big-shift": ["small-score-big-shift", "small-score-pair"],
    "czech-culture-wvs": ["czech-culture-wvs"],
    "war-and-peace-names": ["war-and-peace"],
    "metaphor-use-pilot": ["metaphor-use-pil", "metaphor-classification-pilot"],
    "translation-consistency": ["translation-consistency"],
    "scinet-ideas": ["scinet"],
    "czech-common-crawl": ["czech-common-crawl"],
    "guardian-headline-metaphors": ["guardian-view", "guardian-headline"],
}


def slug_hits(text):
    t = text.lower()
    return {k: sum(t.count(a) for a in v) for k, v in SNACK_KEYS.items() if any(a in t for a in v)}


def first_user_text_claude(lines):
    for l in lines[:60]:
        try:
            d = json.loads(l)
        except Exception:
            continue
        if d.get("type") == "user":
            m = d.get("message", {})
            c = m.get("content")
            if isinstance(c, str):
                return c
            if isinstance(c, list):
                for b in c:
                    if isinstance(b, dict) and b.get("type") == "text":
                        return b.get("text", "")
    return ""


def claude_file(path, out):
    n = 0
    sid = os.path.basename(path)[:-6]
    with open(path, errors="replace") as f:
        lines = f.read().split("\n")
    cwd = None
    model = None
    for l in lines:
        if '"cwd"' in l:
            try:
                cwd = json.loads(l).get("cwd")
            except Exception:
                pass
            if cwd:
                break
    first = first_user_text_claude(lines)
    cwd_snack = bool(cwd and CWD_RE.search(cwd))
    brief_snack = bool(BRIEF_RE.search(first[:6000]))
    # subagent files carry the parent's brief in their first user message too
    in_scope = bool(cwd_snack or brief_snack)
    hits = slug_hits(" ".join(l for l in lines if '"tool_use"' in l) + " " + first + " " + (cwd or ""))
    for l in lines:
        if '"tool_use"' not in l:
            continue
        if not ('"WebSearch"' in l or '"WebFetch"' in l or "search" in l.lower()):
            continue
        try:
            d = json.loads(l)
        except Exception:
            continue
        msg = d.get("message", {})
        if msg.get("model"):
            model = msg["model"]
        c = msg.get("content")
        if not isinstance(c, list):
            continue
        for b in c:
            if not (isinstance(b, dict) and b.get("type") == "tool_use"):
                continue
            nm = b.get("name", "")
            inp = b.get("input", {}) or {}
            q = None
            kind = None
            if nm == "WebSearch":
                q, kind = inp.get("query"), "search"
            elif nm == "WebFetch":
                u = inp.get("url", "")
                if SEARCH_URL_RE.search(u):
                    q, kind = u, "fetch-search-url"
            elif nm.startswith("mcp__") and "search" in nm.lower() and nm.split("__")[1] not in ("claude_ai_Gmail", "claude_ai_Google_Drive", "claude_ai_Google_Calendar", "readwise", "notion-aicc", "t3-code", "claude_ai_Claude_Docs"):
                q, kind = json.dumps(inp)[:300], "mcp:" + nm
            if q:
                out.append(dict(harness="claude-code", session=sid, file=path.replace(HOME, "~"), ts=d.get("timestamp"),
                                model=model or msg.get("model"), cwd=cwd, kind=kind, query=q,
                                cwd_snack=cwd_snack, brief_snack=brief_snack, in_scope=in_scope, slug_hits=hits, brief=first[:300].replace("\n", " ")))
                n += 1
    return n


WEBRUN_Q = re.compile(r"""\bq\s*:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)""")


def js_str(s):
    s = s[1:-1]
    try:
        return json.loads('"' + s.replace('"', '\\"') + '"') if s_is_plain(s) else s
    except Exception:
        return s


def s_is_plain(s):
    return "\\" in s


def codex_text(path):
    if path.endswith(".zst"):
        return subprocess.run(["zstd", "-dc", path], capture_output=True).stdout.decode("utf-8", "replace")
    with open(path, errors="replace") as f:
        return f.read()


def codex_file(path, out, meta):
    txt = codex_text(path)
    lines = txt.split("\n")
    sid = None; cwd = None; model = None; first = ""
    for l in lines[:400]:
        try:
            d = json.loads(l)
        except Exception:
            continue
        p = d.get("payload", {}) if isinstance(d.get("payload"), dict) else {}
        if d.get("type") == "session_meta":
            sid = p.get("id"); cwd = p.get("cwd")
        if d.get("type") == "turn_context":
            model = p.get("model") or model
            cwd = cwd or p.get("cwd")
        if d.get("type") == "response_item" and p.get("type") == "message" and p.get("role") == "user" and not first:
            for b in p.get("content", []):
                if isinstance(b, dict) and b.get("text"):
                    first = b["text"]; break
        if d.get("type") == "event_msg" and p.get("type") == "user_message" and not first:
            first = p.get("message", "")
    m = meta.get(sid or "", {})
    cwd = cwd or m.get("cwd")
    model = m.get("model") or model
    first = m.get("first", "") or first
    cwd_snack = bool(cwd and CWD_RE.search(cwd))
    brief_snack = bool(BRIEF_RE.search(first[:6000]))
    in_scope = bool(cwd_snack or brief_snack)
    hits = slug_hits(" ".join(l for l in lines if "custom_tool_call" in l and '"input"' in l) + " " + first + " " + (cwd or ""))
    n = 0
    for l in lines:
        if "web" not in l and "search" not in l:
            continue
        try:
            d = json.loads(l)
        except Exception:
            continue
        ts = d.get("timestamp")
        p = d.get("payload", {}) if isinstance(d.get("payload"), dict) else {}
        qs = []
        if p.get("type") == "web_search_call":
            a = p.get("action", {}) or {}
            if a.get("query"):
                qs.append(("search", a["query"]))
            for q in a.get("queries", []) or []:
                qs.append(("search", q))
        if p.get("type") == "custom_tool_call" and p.get("name") == "exec":
            inp = p.get("input", "")
            if "web__run" in inp or "web.run" in inp or "search_query" in inp:
                for seg in re.finditer(r"search_query\s*:\s*\[(.*?)\]\s*[,}]", inp, re.S):
                    for qm in WEBRUN_Q.finditer(seg.group(1)):
                        qs.append(("search", js_str(qm.group(1))))
        if p.get("type") in ("function_call",) and "web" in (p.get("name") or ""):
            qs.append(("search", p.get("arguments", "")[:300]))
        for kind, q in qs:
            out.append(dict(harness="codex", session=sid, file=path.replace(HOME, "~"), ts=ts, model=model, cwd=cwd,
                            kind=kind, query=q, cwd_snack=cwd_snack, brief_snack=brief_snack, in_scope=in_scope, slug_hits=hits,
                            brief=first[:300].replace("\n", " ")))
            n += 1
    return n


def main():
    outp = sys.argv[1]
    out = []
    claude_files = []
    codex_files = []
    for lst in sys.argv[2:]:
        for l in open(lst):
            l = l.strip()
            if not l:
                continue
            p = os.path.join(HOME, l) if not l.startswith("/") else l
            (codex_files if ".codex" in p else claude_files).append(p)
    # codex metadata from sqlite (cwd/model are not always in the rollout)
    meta = {}
    import sqlite3
    for home in (".codex-t3",):  # the default Codex home is an Oxford account: never read
        db = os.path.join(HOME, home, "state_5.sqlite")
        if os.path.exists(db):
            c = sqlite3.connect("file:%s?mode=ro&immutable=1" % db, uri=True)
            for r in c.execute("select id,cwd,model,first_user_message,rollout_path from threads where created_at>=? and (lower(cwd) like '%snack%' or lower(first_user_message) like '%snack%' or lower(cwd) like '%idea-explor%')", (SINCE_EPOCH,)):
                meta[r[0]] = dict(cwd=r[1], model=r[2], first=r[3] or "", path=r[4])
                for cand in (r[4], (r[4] or "") + ".zst"):
                    if cand and os.path.exists(cand):
                        codex_files.append(cand)
                        break
    codex_files = sorted(set(codex_files))
    tot = 0
    for p in sorted(set(claude_files)):
        try:
            tot += claude_file(p, out)
        except Exception as e:
            print("ERR", p, e, file=sys.stderr)
    for p in codex_files:
        try:
            tot += codex_file(p, out, meta)
        except Exception as e:
            print("ERR", p, e, file=sys.stderr)
    # drop searches before the snack project started
    out = [o for o in out if (o.get("ts") or "9999") >= SINCE]
    with open(outp, "w") as f:
        for o in out:
            f.write(json.dumps(o, ensure_ascii=False) + "\n")
    print(len(out), "searches written to", outp)


if __name__ == "__main__":
    main()
