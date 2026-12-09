#!/usr/bin/env python3
"""Add the Codex Oxford-account sessions that built or revised snacks to the audit (9 Dec 2026).

Uses scripts/search-log.py (which now reads every account). Scoping looks only at each rollout's
working directory and first user message; a rollout is kept when either names the research-snacks
repo, a snack worktree or "Research Snack". Rows from every other rollout are dropped unread.
Prints counts to stderr and writes the kept searches as JSONL to stdout.
Usage: python3 -I oxford_codex_extension.py [--since 2026-11-15] > oxford_codex.jsonl
"""
import importlib.util, json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("search_log", os.path.join(here, "..", "..", "scripts", "search-log.py"))
sl = importlib.util.module_from_spec(spec); spec.loader.exec_module(sl)

SNACK = re.compile(r"research[- ]snack|research-snacks", re.I)
since = sl.parse_time(sys.argv[sys.argv.index("--since") + 1]) if "--since" in sys.argv else sl.parse_time("2026-11-15")
home = os.path.expanduser("~")
oxford = [r for r in sl.codex_roots() if not r.endswith(".codex-t3")]


def first_user_text(path, limit=40):
    n = 0
    for d in sl.read_jsonl(path):
        p = d.get("payload") or {}
        if d.get("type") == "response_item" and p.get("type") == "message" and p.get("role") == "user":
            return " ".join(b.get("text", "") for b in p.get("content") or [] if isinstance(b, dict))[:4000]
        n += 1
        if n > limit:
            break
    return ""


seen = kept = 0
rows = []
sessions = []
for p in sl.all_rollouts():
    if not any(p.startswith(r + os.sep) for r in oxford):
        continue
    meta = sl.codex_meta(p)
    ts = sl.parse_time(meta.get("timestamp")) if meta.get("timestamp") else None
    if ts and ts < since:
        continue
    seen += 1
    parent = meta.get("parent_thread_id") or meta.get("forked_from_id")
    if SNACK.search(meta.get("cwd") or "") or SNACK.search(first_user_text(p)):
        sessions.append((p, meta))
# children of kept sessions are kept too
ids = {m.get("id") for _, m in sessions}
for p in sl.all_rollouts():
    if not any(p.startswith(r + os.sep) for r in oxford):
        continue
    m = sl.codex_meta(p)
    if m.get("id") not in ids and (m.get("parent_thread_id") in ids or m.get("forked_from_id") in ids):
        sessions.append((p, m)); ids.add(m.get("id"))
for p, m in sessions:
    name = sl.codex_label(m)
    rs = sl.codex_searches(p, f"{name} [{(m.get('id') or '')[:8]}]", since, None)
    for r in rs:
        r["session"] = (m.get("id") or "")[:8]; r["account"] = "Codex Oxford"
    rows += rs
    kept += 1
rows.sort(key=lambda r: r["time"] or "")
print(f"{seen} Oxford-account rollouts since {since.date()}; {kept} snack-related; {len(rows)} searches", file=sys.stderr)
for r in rows:
    print(json.dumps(r, ensure_ascii=False))
