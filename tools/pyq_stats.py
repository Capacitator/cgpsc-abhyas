"""Summarise the transcribed real papers (analysis/pyq/*.json): topic weights and question formats per year,
and write per-topic lists to analysis/pyq_by_topic/<TOPIC>.json for question writers."""
import os, json, glob, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = []
for path in sorted(glob.glob(os.path.join(ROOT, "analysis", "pyq", "*.json"))):
    rows += json.load(open(path, encoding="utf-8"))
p1 = [r for r in rows if r.get("paper") == 1]
p2 = [r for r in rows if r.get("paper") == 2]
years = sorted(set(r["year"] for r in p1))
topics = ["HIS", "GEO", "POL", "ECO", "SCI", "CUL", "CA", "ENV", "CG_HIS", "CG_GEO", "CG_CUL", "CG_TRB", "CG_ECO", "CG_ADM", "CG_IND", "CG_CA"]
print("Paper 1 questions per topic per year")
print("topic   " + " ".join(f"{y:>5}" for y in years) + "   avg  avg22-25")
for t in topics:
    c = [sum(1 for r in p1 if r["year"] == y and r["topic"] == t) for y in years]
    recent = [n for y, n in zip(years, c) if y >= 2022]
    print(f"{t:7} " + " ".join(f"{n:>5}" for n in c) + f"  {sum(c)/len(c):5.1f}  {sum(recent)/max(1,len(recent)):5.1f}")
other = collections.Counter(r["topic"] for r in p1 if r["topic"] not in topics)
print("other topic codes:", dict(other))
print("\nformats per year")
fmts = sorted(set(r["format"] for r in p1))
for f in fmts:
    print(f"{f:17} " + " ".join(f"{sum(1 for r in p1 if r['year']==y and r['format']==f):>5}" for y in years))
print("options per question:", {y: dict(collections.Counter(len(r["options"]) for r in p1 if r["year"] == y)) for y in years})
print("questions per year:", {y: sum(1 for r in p1 if r["year"] == y) for y in years})
if p2:
    print("\nPaper 2:", {y: dict(collections.Counter(r["topic"] for r in p2 if r["year"] == y)) for y in sorted(set(r["year"] for r in p2))})
os.makedirs(os.path.join(ROOT, "analysis", "pyq_by_topic"), exist_ok=True)
for t in sorted(set(r["topic"] for r in rows)):
    sel = sorted([r for r in rows if r["topic"] == t], key=lambda r: (-r["year"], r["n"]))
    json.dump(sel, open(os.path.join(ROOT, "analysis", "pyq_by_topic", t + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("\nwrote analysis/pyq_by_topic/*.json for", len(set(r["topic"] for r in rows)), "topics")
