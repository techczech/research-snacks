#!/usr/bin/env python3
"""Assign pre-filtered searches to a snack and decide which sessions are snack work.

A session is in scope when the tool inputs/brief/cwd name a snack at least 5 times (slug_hits),
or its cwd is a snack repo/worktree, or it is on the hand-made lists below (judged from its brief).
Usage: python3 -I scope_sessions.py PREFILTERED.jsonl > scoped.jsonl
"""
import json, sys

# Sessions that mention snacks but are not snack work (checked by reading their briefs).
EXCLUDE = ("01a218a1",  # unrelated research
           "13ab0c1b", "8d48847b",  # AI-vocabulary talk work
           "c24dcb82",  # unrelated
           "d8c5bc26",  # context handoff
           "01a2025d")  # unrelated maintenance
# Snack infrastructure, not evidence for a snack's figures (licence checks, dataset catalogue, clipboard API reviews).
INFRA = ("01a1ed95", "01a1fe97", "01a25183", "01a251ad")
SCOPING = ("01a1ea38",)  # candidate scan of old papers for snack ideas
# Claude Sonnet sub-agent on the small-score snack (brief says 'Research Snack'; no slug in its inputs)
MANUAL_SNACK = {"agent-ac": "small-score-big-shift"}


def main():
    for l in open(sys.argv[1]):
        r = json.loads(l)
        sid = r["session"]
        if sid[:8] in EXCLUDE:
            continue
        sh = r["slug_hits"] or {}
        top = max(sh.items(), key=lambda x: x[1]) if sh else (None, 0)
        manual = sid[:8] in INFRA + SCOPING or (sid[:8] in MANUAL_SNACK and ".claude_enterprise" in r["file"])
        if not (top[1] >= 5 or r["cwd_snack"] or manual):
            continue
        if sid[:8] in INFRA:
            r["snack"], r["category"] = "infrastructure", "infra"
        elif sid[:8] in SCOPING:
            r["snack"], r["category"] = "scoping", "scoping"
        elif manual:
            r["snack"], r["category"] = MANUAL_SNACK[sid[:8]], "evidence"
        else:
            r["snack"], r["category"] = (top[0] or "unmapped"), "evidence"
        print(json.dumps(r, ensure_ascii=False))


if __name__ == "__main__":
    main()
