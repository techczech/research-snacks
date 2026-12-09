#!/usr/bin/env python3
"""Pre-filter for the search-smuggling audit. Adds evidence for a human/LLM judgement; it does not classify.

For every extracted search query it re-reads the session transcript up to that point and records
  numbers   : claim-like numbers in the query (decimals, %, currency, millions/billions, >=3 digits, not bare years)
  unseen    : those numbers that appear nowhere in what the agent had been *given or shown* before the query
              (user/brief text, tool outputs, earlier search results). Agent-written text and earlier queries
              do not count as 'given'.
  years     : bare years in the query (treated as date bounds, not claims)
  assertive : assertive wording (comparatives, 'caused', 'because', 'at least', ...)
Usage: python3 -I prefilter.py RAW.jsonl [RAW2.jsonl ...] > prefiltered.jsonl
"""
import json, os, re, sys

HOME = os.path.expanduser("~")
NUM = re.compile(r"[$£€]?\d[\d,]*(?:\.\d+)?%?")
CUR = re.compile(r"[$£€]|\b(percent|per cent|pct|million|billion|trillion|bn|mn)\b", re.I)
COUNTED = re.compile(r"[\s\"']*(inscriptions|signs|tablets|texts|documents|glyphs|characters|words|lines|pages|tokens|graphs|objects|occupations|jobs|units|users|speakers|people|workers|million|billion|trillion|word families|items|examples)\b", re.I)
ASSERT = re.compile(r"\b(caused?|causes|because|proves?|proved|shows? that|evidence that|more than|less than|higher than|lower than|"
                    r"at least|at most|roughly|approximately|around \d|about \d|over \d|under \d|exceeds?|majority|minority|"
                    r"most of|fewer than|double|doubled|halved|tripled)\b|~\d", re.I)


def norm(tok):
    return tok.strip("$£€%").replace(",", "").rstrip(".")


def claim_numbers(q):
    out, years = [], []
    for m in NUM.finditer(q):
        raw = m.group(0)
        t = norm(raw)
        if not t or not re.search(r"\d", t):
            continue
        # skip ids inside URLs / dotted versions
        is_year = re.fullmatch(r"(1[0-9]|20)\d\d", t) is not None and "%" not in raw and "," not in raw and not raw[0] in "$£€"
        if is_year and COUNTED.match(q[m.end():m.end() + 24]):
            is_year = False  # '1200 inscriptions' is a count, not a date
        if is_year:
            years.append(t)
            continue
        after = q[m.end(): m.end() + 14]
        before = q[max(0, m.start() - 3): m.start()]
        claimlike = ("." in t) or ("%" in raw) or raw[0] in "$£€" or CUR.search(after) or CUR.search(before) \
            or len(t.replace(".", "")) >= 3
        if claimlike:
            out.append(t)
    return out, years


def text_of_user_or_output(d):
    """Text the agent was given: user turns, tool outputs/results."""
    t = d.get("type")
    p = d.get("payload") if isinstance(d.get("payload"), dict) else {}
    if t == "user":  # Claude Code
        c = d.get("message", {}).get("content")
        return json.dumps(c, ensure_ascii=False) if c is not None else ""
    if t == "response_item":  # Codex
        pt = p.get("type")
        if pt in ("custom_tool_call_output", "function_call_output"):
            return json.dumps(p.get("output", ""), ensure_ascii=False)
        if pt == "message" and p.get("role") == "user":
            return json.dumps(p.get("content", ""), ensure_ascii=False)
    return ""


def main():
    rows = []
    for fn in sys.argv[1:]:
        rows += [json.loads(l) for l in open(fn)]
    seen = set()
    by_file = {}
    for r in rows:
        k = (r["harness"], r["query"], r["ts"])
        if k in seen:
            continue
        seen.add(k)
        by_file.setdefault(r["file"], []).append(r)
    out = []
    for f, rs in by_file.items():
        path = f.replace("~", HOME)
        want = {}
        for r in rs:
            want.setdefault(r["ts"], []).append(r)
        if path.endswith(".zst"):
            import subprocess
            text = subprocess.run(["zstd", "-dc", path], capture_output=True).stdout.decode("utf-8", "replace")
        else:
            text = open(path, errors="replace").read()
        known = []
        known_joined = ""
        dirty = False
        for l in text.split("\n"):
            if not l:
                continue
            ts = None
            try:
                d = json.loads(l)
            except Exception:
                continue
            ts = d.get("timestamp")
            if ts in want:
                if dirty:
                    known_joined = " ".join(known).replace(",", "")
                    dirty = False
                for r in want.pop(ts):
                    nums, years = claim_numbers(r["query"])
                    unseen = [n for n in nums if not re.search(r"(?<![A-Za-z0-9.+/=])" + re.escape(n) + r"(?![0-9+/=]|\.\d)", known_joined)]
                    r = dict(r)
                    r.update(numbers=nums, unseen=unseen, years=years, assertive=bool(ASSERT.search(r["query"])),
                             known_chars=len(known_joined))
                    out.append(r)
            tx = text_of_user_or_output(d)
            if tx:
                known.append(tx)
                dirty = True
        for ts, rest in want.items():  # timestamp not found (should not happen)
            for r in rest:
                r = dict(r)
                r.update(numbers=[], unseen=[], years=[], assertive=False, known_chars=-1)
                out.append(r)
    for r in out:
        r.pop("brief", None) if False else None
        print(json.dumps(r, ensure_ascii=False))


if __name__ == "__main__":
    main()
