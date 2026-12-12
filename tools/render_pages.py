"""Render scanned paper pages to JPEGs so they can be read visually."""
import sys, os, pymupdf
pdf, outdir, dpi = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 110
os.makedirs(outdir, exist_ok=True)
doc = pymupdf.open(pdf)
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=dpi)
    pix.save(os.path.join(outdir, f"p{i+1:02d}.jpg"), jpg_quality=70)
print(len(doc), "pages ->", outdir)
