"""Usage: python3 tools/validate_slice.py content/raw/<slice>.json
Checks a question file against the bank rules and prints every problem. Exit code 0 = clean."""
import sys, collections
sys.path.insert(0, __file__.rsplit("/", 1)[0])
import bank

path = sys.argv[1]
try:
    data = bank.load_slice(path)
except Exception as e:
    print(f"INVALID JSON / structure: {e}")
    sys.exit(2)
bad = 0
for i, q in enumerate(data):
    errs = bank.check_question(q)
    if errs:
        bad += 1
        print(f"[{i}] {str((q.get('q') or {}).get('en', ''))[:60]!r}")
        for e in errs:
            print(f"     - {e}")
stems = collections.Counter(" ".join(bank.norm(bank.stem_text(q))) for q in data if isinstance(q, dict))
for s, c in stems.items():
    if c > 1:
        bad += 1
        print(f"duplicate stem x{c}: {s[:70]}")
ans = collections.Counter(q.get("answer") for q in data if isinstance(q, dict))
print(f"{len(data)} questions, {bad} with problems. Answer positions A-D: {[ans.get(i, 0) for i in range(4)]}")
if len(data) >= 8 and max(ans.get(i, 0) for i in range(4)) > 0.45 * len(data):
    print("WARNING: correct answers are bunched on one position: spread them across A-D.")
sys.exit(1 if bad else 0)
