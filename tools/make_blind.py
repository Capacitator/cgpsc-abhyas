"""Usage: python3 tools/make_blind.py content/raw/<slice>.json [output.json]
Writes content/blind/<slice>.json (or the given output path): the same questions without answer,
explanation or source, so a checker can solve them before seeing the key."""
import sys, json, os
src = sys.argv[1]
data = json.load(open(src, encoding="utf-8"))
out = []
for i, q in enumerate(data):
    b = {k: v for k, v in q.items() if k not in ("answer", "exp", "src", "asOf", "difficulty")}
    b["i"] = i
    out.append(b)
if len(sys.argv) > 2:
    dst = sys.argv[2]
else:
    dst = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(src))), "blind", os.path.basename(src))
os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(dst, len(out), "questions")
