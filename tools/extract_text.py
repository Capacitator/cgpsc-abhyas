"""Extract text from the downloaded CGPSC paper PDFs into extracted/*.txt and report per-page text density."""
import sys, os, pymupdf
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for name in sorted(os.listdir(src)):
    if not name.lower().endswith('.pdf'): continue
    doc = pymupdf.open(os.path.join(src, name))
    parts = []; imgs = 0
    for i, page in enumerate(doc):
        t = page.get_text()
        imgs += len(page.get_images())
        parts.append(f"\n===== PAGE {i+1} =====\n{t}")
    text = "".join(parts)
    open(os.path.join(dst, name[:-4] + '.txt'), 'w', encoding='utf-8').write(text)
    print(f"{name}: pages={len(doc)} chars={len(text)} images={imgs}")
