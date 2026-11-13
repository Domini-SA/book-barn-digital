# Gera public/samples/<slug>-parts-list.pdf: a lista de materiais de cada manual do catálogo (amostra grátis, 04).
# PDF mínimo em Helvetica, sem dependências. FICTÍCIO: trocar pelas folhas reais dos manuais antes de publicar (09).
# Rodar da raiz do projeto: python scripts/make-samples.py
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
catalog = json.load(open(os.path.join(ROOT, "src", "content", "catalog.json"), encoding="utf-8"))
out_dir = os.path.join(ROOT, "public", "samples")
os.makedirs(out_dir, exist_ok=True)


def esc(s):
    s = s.replace("–", "-").replace("—", "-").replace("’", "'").replace("·", "-").replace("×", "x")
    return s.replace("\\", "\\\\").replace("(", r"\(").replace(")", r"\)")


def text(x, y, size, s, font="F1"):
    return f"BT /{font} {size} Tf 1 0 0 1 {x} {y:.0f} Tm ({esc(s)}) Tj ET"


def page(m):
    ops = [
        "2 w 36 36 540 720 re S",  # moldura da folha
        text(56, 724, 9, f"BOOK BARN DIGITAL  -  MANUAL {m['n']:02d}  -  SCALE {m['scale']}"),
        text(56, 690, 22, f"{m['title']}: the parts list", "F2"),
        text(56, 668, 11, f"{m['pages']} pages - {m['plans']} plans - {m['parts']} parts in all, including fixings."),
        "0.08 0.09 0.04 rg 56 630 500 24 re f 1 1 1 rg",
        text(64, 638, 10, "PART", "F2"), text(110, 638, 10, "ITEM", "F2"),
        text(380, 638, 10, "QTY", "F2"), text(420, 638, 10, "SIZE", "F2"),
        "0 0 0 rg",
    ]
    y = 610
    for i, (name, item, qty, size) in enumerate(m["assemblies"], 1):
        ops += [text(64, y, 10, f"{i:02d}"), text(110, y, 10, item[:46]), text(380, y, 10, str(qty)), text(420, y, 10, size)]
        ops.append(f"0.5 w 56 {y - 8} m 556 {y - 8} l S")
        y -= 26
    ops.append(text(56, 96, 9, "SAFETY SHEET FIRST: use each tool the way its maker says, wear eye, ear and hand protection,"))
    ops.append(text(56, 84, 9, "check local codes and permits before you cut, and keep animals out of the work area."))
    ops.append(text(56, 56, 8, "Sample sheet. The full manual has the exploded view, the plans and the order of assembly."))
    return "\n".join(ops).encode("latin-1", "replace")


def pdf_bytes(stream):
    objs = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R "
        b"/Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    ]
    pdf = b"%PDF-1.4\n"
    offsets = []
    for i, o in enumerate(objs, 1):
        offsets.append(len(pdf))
        pdf += b"%d 0 obj\n" % i + o + b"\nendobj\n"
    xref = len(pdf)
    pdf += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
    for off in offsets:
        pdf += b"%010d 00000 n \n" % off
    pdf += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, xref)
    return pdf


for m in catalog["manuals"]:
    path = os.path.join(out_dir, f"{m['slug']}-parts-list.pdf")
    with open(path, "wb") as f:
        f.write(pdf_bytes(page(m)))
    print("ok", os.path.relpath(path, ROOT))
