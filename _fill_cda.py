"""Overlay applicant details + signature onto SYSTEMONEX CDA UK.pdf.

Strategy:
  1. Build a transparent overlay PDF with reportlab, placing text and signature
     image at coordinates derived from pdfplumber word positions.
  2. Merge each overlay page onto the corresponding original page with pypdf.
"""
from io import BytesIO
from pathlib import Path

from PIL import Image
from pypdf import PdfReader, PdfWriter
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

SRC = Path(r"D:\60 Days\10Weeks\SYSTEMONEX CDA UK.pdf")
SIG = Path(r"D:\60 Days\10Weeks\sig.png")
OUT = Path(r"D:\60 Days\10Weeks\SYSTEMONEX CDA UK - FILLED.pdf")

NAME = "Sahabaj Alam"
ADDRESS = "79A Fitzharris Avenue, Bournemouth, BH9 1BY"
NIN = "TH 171754C"
DATE = "03/06/2026"
DATE_LONG_DAY = "3rd"
DATE_LONG_MONTH_YEAR = "June 2026"

PAGE_W, PAGE_H = A4  # 595.27 x 841.89 — original is 595.56 x 842.52, close enough

def y_from_top(top: float) -> float:
    return PAGE_H - top

def build_overlay() -> BytesIO:
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=A4)

    # ---------- Page 1 ----------
    c.setFont("Helvetica", 10)

    # Mask the form template's leftover ",26" year-hint at top=167, x=363-379
    # so it doesn't collide with the date we draw.
    c.setFillColorRGB(1, 1, 1)
    c.rect(360, y_from_top(180), 22, 14, fill=1, stroke=0)
    c.setFillColorRGB(0, 0, 0)

    # "made on the [day] Day of [month year] Between Systemonex..."
    # Anchors on line top=168.3:
    #   "the" ends at x=217.5, "Day" starts at x=261.8  -> day-number blank
    #   "of"  ends at x=296.4, "Between" starts at x=396.6 -> month/year blank
    c.drawString(232, y_from_top(178), DATE_LONG_DAY)
    c.drawString(310, y_from_top(178), DATE_LONG_MONTH_YEAR)

    # "...UNITED KINGDOM and [NAME] ("Applicant") with NIN [NIN], in which..."
    # Name blank wraps onto line top=199.7, before '("Applicant")' at x=261.8.
    c.drawString(40, y_from_top(209), NAME)

    # NIN inline: blank between "NIN," (x1=379.6) and "in" (x0=417.3) is only ~37pt.
    # Mask "in which company and" run and re-write "in which" further right so NIN fits.
    c.setFillColorRGB(1, 1, 1)
    c.rect(381, y_from_top(212), 172, 13, fill=1, stroke=0)
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Helvetica", 9)
    c.drawString(384, y_from_top(209), NIN)
    c.setFont("Helvetica", 10)
    c.drawString(445, y_from_top(209), "in which company and")

    c.showPage()

    # ---------- Page 2 ----------
    c.setFont("Helvetica", 10)

    # Accepted By: label ends at x=148.1 top=542.2
    c.drawString(160, y_from_top(553), NAME)

    # Signature: label ends at x=126.6 top=573.8. Embed sig.png.
    sig_img = Image.open(SIG)
    sw, sh = sig_img.size
    target_w = 140.0
    target_h = target_w * sh / sw
    # Place so it sits on the signature line.
    sig_x = 140
    sig_y_top = 573.8 - target_h + 18  # nudge so visible portion straddles the line
    c.drawImage(
        str(SIG),
        sig_x,
        y_from_top(sig_y_top + target_h),
        width=target_w,
        height=target_h,
        mask="auto",
    )

    # Name (As per passport or NIN Copy): label ends at x=246.7 top=616.0
    c.drawString(255, y_from_top(626), NAME)

    # Address: label ends at x=96.6 top=631.0
    c.drawString(105, y_from_top(641), ADDRESS)

    # Full NIN: label ends at x=95.5 top=646.0
    c.drawString(105, y_from_top(656), NIN)

    # Date: label ends at x=78.2 top=661.0
    c.drawString(90, y_from_top(671), DATE)

    c.showPage()
    c.save()
    buf.seek(0)
    return buf

def main():
    overlay_pdf = PdfReader(build_overlay())
    base_pdf = PdfReader(str(SRC))
    writer = PdfWriter()

    for i, page in enumerate(base_pdf.pages):
        if i < len(overlay_pdf.pages):
            page.merge_page(overlay_pdf.pages[i])
        writer.add_page(page)

    with OUT.open("wb") as f:
        writer.write(f)
    print(f"wrote {OUT}")

if __name__ == "__main__":
    main()
