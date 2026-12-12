#!/usr/bin/env python3
"""Build a feature-overview PPTX for Trade Finance Tools."""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn

# ---- Palette (Solar Aqua & Pine Forest) ----
AQUA_LIGHT = RGBColor(0xEC, 0xF8, 0xF9)
AQUA_MID = RGBColor(0xBA, 0xE4, 0xEB)
PETROL = RGBColor(0x0B, 0x3B, 0x31)
PETROL_DARK = RGBColor(0x08, 0x2A, 0x22)
EMBER = RGBColor(0xF5, 0x9E, 0x0B)
EMBER_DARK = RGBColor(0xB4, 0x7A, 0x08)
INK = RGBColor(0x16, 0x32, 0x2A)
MUTE = RGBColor(0x5C, 0x6F, 0x67)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
CARD = RGBColor(0xFF, 0xFF, 0xFF)

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
SW, SH = prs.slide_width, prs.slide_height
BLANK = prs.slide_layouts[6]


def add_rect(slide, x, y, w, h, fill, line=None, shadow=False):
    shp = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y, w, h)
    shp.fill.solid()
    shp.fill.fore_color.rgb = fill
    if line is None:
        shp.line.fill.background()
    else:
        shp.line.color.rgb = line
        shp.line.width = Pt(1)
    shp.shadow.inherit = False
    return shp


def add_text(slide, x, y, w, h, runs, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP,
             space_after=Pt(6), line_spacing=1.0):
    """runs: list of paragraphs; each paragraph is list of (text, size, color, bold, italic)."""
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    for i, para in enumerate(runs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.space_after = space_after
        p.space_before = Pt(0)
        p.line_spacing = line_spacing
        for (text, size, color, bold, italic) in para:
            r = p.add_run()
            r.text = text
            r.font.size = Pt(size)
            r.font.color.rgb = color
            r.font.bold = bold
            r.font.italic = italic
            r.font.name = "Calibri"
    return tb


def base_slide(bg=AQUA_LIGHT):
    s = prs.slides.add_slide(BLANK)
    add_rect(s, 0, 0, SW, SH, bg)
    return s


def header(s, kicker, title, tagline=None):
    # Ember accent bar
    add_rect(s, 0, 0, Inches(13.333), Inches(0.12), EMBER)
    # Petrol header band
    add_rect(s, 0, Inches(0.12), SW, Inches(1.55), PETROL)
    add_text(s, Inches(0.6), Inches(0.32), Inches(12.1), Inches(0.4),
             [[(kicker, 12, EMBER, True, False)]])
    add_text(s, Inches(0.6), Inches(0.62), Inches(12.1), Inches(0.9),
             [[(title, 30, WHITE, True, False)]])
    if tagline:
        add_text(s, Inches(0.6), Inches(1.72), Inches(12.1), Inches(0.6),
                 [[(tagline, 15, MUTE, False, True)]])


def bullets(s, items, x=Inches(0.7), y=Inches(2.5), w=Inches(11.9), h=Inches(4.4),
            size=16, gap=Pt(10)):
    paras = []
    for it in items:
        paras.append([("▸  ", size, EMBER, True, False), (it, size, INK, False, False)])
    add_text(s, x, y, w, h, paras, space_after=gap, line_spacing=1.05)


def footer(s, n):
    add_text(s, Inches(0.6), Inches(7.05), Inches(8), Inches(0.35),
             [[("Trade Finance Tools  ·  Feature overview", 10, MUTE, False, False)]])
    add_text(s, Inches(11.8), Inches(7.05), Inches(1.0), Inches(0.35),
             [[(str(n), 10, MUTE, False, False)]], align=PP_ALIGN.RIGHT)


# ============================ SLIDE 1 — TITLE ============================
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, SW, SH, PETROL)
# decorative ember + aqua accents
add_rect(s, 0, 0, SW, Inches(0.18), EMBER)
add_rect(s, 0, Inches(6.9), SW, Inches(0.6), PETROL_DARK)
add_text(s, Inches(1.0), Inches(2.15), Inches(11.3), Inches(0.5),
         [[("TRADE FINANCE TOOLS", 16, EMBER, True, False)]])
add_text(s, Inches(1.0), Inches(2.7), Inches(11.3), Inches(1.4),
         [[("Tool Suite & Features", 48, WHITE, True, False)]])
add_text(s, Inches(1.0), Inches(4.15), Inches(10.5), Inches(0.9),
         [[("A presentation of the free, browser-based tools built for the trade finance desk —", 17, AQUA_MID, False, False)],
          [("document processing, tariff lookup, client compliance and cost calculators.", 17, AQUA_MID, False, False)]],
         space_after=Pt(4))
add_text(s, Inches(1.0), Inches(6.95), Inches(11.3), Inches(0.45),
         [[("CDCS Practitioner Built  ·  Browser-based  ·  Free", 13, WHITE, False, True)]])

# ============================ SLIDE 2 — OVERVIEW ============================
s = base_slide()
header(s, "OVERVIEW", "The Tool Suite",
       "Four live tools, all running in the browser — no installation, no sign-up (except the login-protected client tool).")
overview = [
    ("1", "PI-OCR-TEXT", "Document processing", "Turn a scanned proforma invoice into a searchable PDF and copy-ready item lines."),
    ("2", "HS Code Finder", "Tariff lookup", "Look up any HS code and see its full 2026-27 tariff and tax details."),
    ("3", "Clients' Data Management", "Client compliance", "Track import-client documents by financial year, with expiry reminders."),
    ("4", "Cost Calculator", "Calculators", "Estimate the full cost of issuing a Letter of Credit in BDT."),
]
y = Inches(2.65)
for num, name, cat, desc in overview:
    add_rect(s, Inches(0.7), y, Inches(11.9), Inches(0.98), CARD)
    add_rect(s, Inches(0.7), y, Inches(0.12), Inches(0.98), EMBER)
    # number circle
    c = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(1.0), y + Inches(0.24), Inches(0.5), Inches(0.5))
    c.fill.solid(); c.fill.fore_color.rgb = PETROL; c.line.fill.background(); c.shadow.inherit = False
    tf = c.text_frame; tf.word_wrap = False
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = num; r.font.size = Pt(16); r.font.bold = True; r.font.color.rgb = WHITE; r.font.name = "Calibri"
    add_text(s, Inches(1.75), y + Inches(0.14), Inches(10.6), Inches(0.4),
             [[(name, 19, PETROL, True, False), ("   ·   " + cat, 13, EMBER_DARK, True, False)]])
    add_text(s, Inches(1.75), y + Inches(0.52), Inches(10.6), Inches(0.4),
             [[(desc, 13, MUTE, False, False)]])
    y += Inches(1.12)
footer(s, 2)

# ============================ TOOL SLIDES ============================
def tool_slide(n, kicker, title, tagline, features):
    s = base_slide()
    header(s, kicker, title, tagline)
    bullets(s, features, y=Inches(2.7))
    footer(s, n)
    return s

tool_slide(
    3, "DOCUMENT PROCESSING  ·  ENGLISH + BENGALI", "PI-OCR-TEXT",
    "Turn a scanned proforma invoice into a searchable PDF and clean, copy-ready item lines — without installing anything.",
    [
        "Multi-format upload: PDF, PNG, JPG, JPEG — multiple files at once",
        "OCR language selector: English only, or English + Bangla",
        "Page-range control for PDFs (e.g. 1-3, 5) or all pages",
        "AI item-line extraction: description, quantity, unit price, HS code",
        "Beneficiary and PI number extraction",
        "Bangladesh HS Code check — controlled & banned goods",
        "Tariff description check",
        "Searchable PDF output — select, copy, and download",
        "100% browser-based — no install, no sign-up",
    ],
)

tool_slide(
    4, "LOOKUP  ·  2026-27 TARIFF YEAR", "HS Code Finder",
    "Look up any HS code and see its details exactly as published for the 2026-27 tariff year.",
    [
        "Look up any 8-digit HS code — instant published details",
        "Flexible input: with or without dots (52083900 = 5208.39.00)",
        "Multiple codes at once, comma-separated",
        "Description, chapter and statistical unit",
        "Every tax component: CD, SD, VAT, AIT, RD, AT",
        "Total Tax Incidence (%) shown per code",
        "Clear not-found handling with matched / missing summary",
        "Runs in the browser from a static 2026-27 data file",
    ],
)

tool_slide(
    5, "CLIENT COMPLIANCE  ·  LOGIN-PROTECTED", "Clients' Data Management",
    "Check and update the required documents of each import client by financial year.",
    [
        "Per-client, per-financial-year document tracking",
        "Two views: Client-wise (edit) and Overall (read-only overview)",
        "Status colour-coding: Current (green), Expired (red), Not collected",
        "Document types: IRC, Trade License, Income tax ACK, Membership, Sanction, TP & KYC",
        "Add/edit clients (name, UCIC, IRC number) and financial years",
        "Record document collection and expiry dates",
        "Re-authentication required before deleting data",
        "Pause reminder emails per client until a chosen date",
        "Automatic weekly expiry reminders by email",
    ],
)

tool_slide(
    6, "CALCULATORS  ·  OUTPUT IN BDT", "Cost Calculator",
    "Calculate bank charges and trade finance costs from one place — starting with the LC Issue Cost Calculator.",
    [
        "Calculator hub listing every available calculator",
        "LC Issue Cost Calculator estimates the full cost of issuing an LC in BDT",
        "Charges: margin, issuance commission, VAT, SWIFT charge, confirmation,",
        "     credit report, importer & LC application fee, other charge, and total",
        "Flexible inputs: LC value, currency, tolerance, exchange rate, tenor",
        "Commission basis: flat (first quarter) or first quarter + extra days",
        "Live exchange rate to BDT fetched automatically",
        "Calculation notes explaining tolerance, commission and VAT formulas",
        "Copy summary to clipboard; form saved locally (localStorage)",
    ],
)

# ============================ SLIDE 7 — COMING SOON ============================
s = base_slide()
header(s, "ROADMAP", "Coming Soon",
       "Announced tools that are in the pipeline — each will follow the same free, browser-based approach.")
coming = [
    ("Insurance OCR", "Extract key fields from insurance certificates and policies"),
    ("Credit report analysis", "Summarize credit reports and flag points to check"),
    ("Bill of Lading Checker", "Check bills of lading for discrepancies before presentation"),
    ("LC Draft Generator", "Draft Letter of Credit text with proper SWIFT formatting"),
    ("AutoMailer", "Send routine trade finance emails from saved templates"),
    ("PII entry helper", "Speed up entering customer identity details from source documents"),
    ("Bank SWIFT/BIC Code Finder", "Look up a bank's SWIFT/BIC code by name, city or country"),
    ("INCOTERMS Calculator", "Work out costs and responsibilities under INCOTERMS 2020"),
]
# two columns
col_w = Inches(5.85)
xs = [Inches(0.7), Inches(6.78)]
for i, (name, desc) in enumerate(coming):
    col = 0 if i < 4 else 1
    row = i % 4
    x = xs[col] + (Inches(0) if row == 0 else Inches(0))
    y = Inches(2.7) + row * Inches(1.05)
    add_rect(s, x, y, col_w, Inches(0.92), CARD)
    add_rect(s, x, y, Inches(0.1), Inches(0.92), EMBER)
    add_text(s, x + Inches(0.28), y + Inches(0.13), col_w - Inches(0.4), Inches(0.35),
             [[(name, 15, PETROL, True, False)]])
    add_text(s, x + Inches(0.28), y + Inches(0.48), col_w - Inches(0.4), Inches(0.4),
             [[(desc, 11.5, MUTE, False, False)]])
footer(s, 7)

# ============================ SLIDE 8 — CLOSING ============================
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, SW, SH, PETROL)
add_rect(s, 0, 0, SW, Inches(0.18), EMBER)
add_text(s, Inches(1.0), Inches(1.9), Inches(11.3), Inches(0.5),
         [[("KEY TAKEAWAYS", 16, EMBER, True, False)]])
add_text(s, Inches(1.0), Inches(2.4), Inches(11.3), Inches(1.0),
         [[("Built for the trade finance desk.", 34, WHITE, True, False)]])
takeaways = [
    "Free to use and runs entirely in the browser — nothing to install",
    "One place for document processing, tariff lookup, compliance and cost calculation",
    "Designed around real trade-finance workflows, from PI extraction to LC costs",
    "More tools on the roadmap — the suite keeps growing",
]
add_text(s, Inches(1.0), Inches(3.7), Inches(11.0), Inches(2.6),
         [[("▸  ", 16, EMBER, True, False), (t, 16, AQUA_MID, False, False)] for t in takeaways],
         space_after=Pt(14))
add_text(s, Inches(1.0), Inches(6.5), Inches(11.3), Inches(0.5),
         [[("Thank you  ·  Trade Finance Tools", 15, WHITE, True, False)]])

out = "/home/user/PI-to-OCR/Trade-Finance-Tools-Features.pptx"
prs.save(out)
print("Saved:", out)
print("Slides:", len(prs.slides._sldIdLst))
