"""Shared rules for CGPSC Abhyas question files (stdlib only).

A slice file is a JSON array of question objects:
  topic       one of TOPICS
  subtopic    short English label
  format      one of FORMATS
  difficulty  1 (easy) | 2 (moderate) | 3 (hard)
  q           {"en": "...", "hi": "..."}   lead-in / stem
  statements  optional [{"en","hi"}, ...]   numbered statements shown under the stem
  match       optional {"left": [{"en","hi"}...], "right": [{"en","hi"}...]}  Column I (1,2,3..) and Column II (a,b,c..)
  tail        optional {"en","hi"}          closing line after statements / columns
  options     exactly 4 x {"en","hi"}
  answer      0..3 index into options
  shuffle     optional false when option order matters (codes, 'All of the above', 'Both 1 and 2' ...)
  exp         {"en","hi"} explanation
  asOf        optional "Month YYYY" the fact was checked (current affairs / changeable facts)
  src         optional source URL
"""
import json, re, hashlib

TOPICS = ["HIS", "GEO", "POL", "ECO", "SCI", "CUL", "CA", "ENV",
          "CG_HIS", "CG_GEO", "CG_CUL", "CG_TRB", "CG_ECO", "CG_ADM", "CG_IND", "CG_CA",
          "APT_REASON", "APT_NUM", "APT_IPS", "APT_HINDI", "APT_CGL"]
FORMATS = ["direct", "statements", "match", "assertion_reason", "chronology", "pair", "negative", "numeric", "passage"]
HINDI_ONLY_OK = {"APT_HINDI", "APT_CGL"}          # language questions may have no English version
DEVANAGARI = re.compile(r"[ऀ-ॿ]")
POSITIONAL = re.compile(r"(all of the above|none of the above|none of these|all of these|both \(?[a-d1-4]\)?|\([a-d]\) and \([a-d]\)|"
                        r"उपर्युक्त|उपरोक्त|इनमें से कोई नहीं|इनमें से सभी|ये सभी|दोनों \(?[a-d1-4]\)?)", re.I)


def bil(x, need_en=True, need_hi=True):
    if not isinstance(x, dict):
        return "must be an object with en/hi"
    en, hi = (x.get("en") or "").strip(), (x.get("hi") or "").strip()
    if need_en and not en:
        return "missing en"
    if need_hi and not hi:
        return "missing hi"
    if need_hi and hi and not DEVANAGARI.search(hi) and re.search(r"[A-Za-z]{4,}", hi) and not re.fullmatch(r"[\w\s\-,.()/:%+₹]*", hi):
        return "hi text has no Devanagari"
    return None


def check_question(q):
    """Return a list of problems (empty list = valid)."""
    errs = []
    if not isinstance(q, dict):
        return ["not an object"]
    t = q.get("topic")
    if t not in TOPICS:
        errs.append(f"topic {t!r} not in list")
    if q.get("format") not in FORMATS:
        errs.append(f"format {q.get('format')!r} not in list")
    if q.get("difficulty") not in (1, 2, 3):
        errs.append("difficulty must be 1, 2 or 3")
    need_en = t not in HINDI_ONLY_OK
    for key in ("q", "exp"):
        e = bil(q.get(key), need_en=need_en)
        if e:
            errs.append(f"{key}: {e}")
    if "tail" in q and q["tail"] is not None:
        e = bil(q["tail"], need_en=need_en)
        if e:
            errs.append(f"tail: {e}")
    for i, s in enumerate(q.get("statements") or []):
        e = bil(s, need_en=need_en)
        if e:
            errs.append(f"statements[{i}]: {e}")
    m = q.get("match")
    if m is not None:
        if not isinstance(m, dict) or not m.get("left") or not m.get("right"):
            errs.append("match needs left and right lists")
        else:
            for side in ("left", "right"):
                for i, s in enumerate(m[side]):
                    e = bil(s, need_en=need_en)
                    if e:
                        errs.append(f"match.{side}[{i}]: {e}")
    opts = q.get("options")
    if not isinstance(opts, list) or len(opts) != 4:
        errs.append("options must be a list of exactly 4")
    else:
        seen = set()
        for i, o in enumerate(opts):
            e = bil(o, need_en=need_en, need_hi=True)
            if e:
                errs.append(f"options[{i}]: {e}")
            key = ((o.get("en") or "") + "|" + (o.get("hi") or "")).strip().lower() if isinstance(o, dict) else str(o)
            if key in seen:
                errs.append(f"options[{i}] duplicates another option")
            seen.add(key)
    a = q.get("answer")
    if not isinstance(a, int) or isinstance(a, bool) or not 0 <= a <= 3:
        errs.append("answer must be an integer 0..3")
    if q.get("shuffle") not in (None, True, False):
        errs.append("shuffle must be true/false")
    if isinstance(opts, list) and q.get("shuffle") is not False:
        for o in opts:
            if isinstance(o, dict) and POSITIONAL.search((o.get("en") or "") + " " + (o.get("hi") or "")):
                errs.append('an option refers to other options ("all/none of the above", "both ..."): set "shuffle": false')
                break
    if q.get("format") in ("statements", "assertion_reason") and q.get("shuffle") is not False:
        errs.append(f'format {q.get("format")} uses conventional option order: set "shuffle": false')
    return errs


def load_slice(path):
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, list):
        raise ValueError("file must contain a JSON array")
    return data


def norm(text):
    return re.sub(r"[^a-z0-9ऀ-ॿ ]+", " ", (text or "").lower()).split()


def stem_text(q):
    parts = [q.get("q", {}).get("en") or q.get("q", {}).get("hi") or ""]
    parts += [(s.get("en") or s.get("hi") or "") for s in q.get("statements") or []]
    if q.get("match"):
        parts += [(s.get("en") or s.get("hi") or "") for s in q["match"].get("left", [])]
    return " ".join(parts)


def qid(q):
    h = hashlib.sha1((stem_text(q) + "|" + json.dumps(q.get("options"), ensure_ascii=False, sort_keys=True)).encode("utf-8")).hexdigest()[:7]
    return f"{q['topic']}-{h}"
