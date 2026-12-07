#!/usr/bin/env python3
"""Builds the media kit's downloads from its sources, then the zip of everything.

Sources (edit these, then run the script and commit the results):
  media-kit/headshots/vincent-phamvan-<style>-<shape>-2000.jpg   full-size headshots
  media-kit/vincent-phamvan-bio.md                               the bio

Writes:
  media-kit/headshots/...-1000.jpg / -500.jpg      smaller JPGs
  media-kit/headshots/...-<size>.webp              WebP at 2000, 1000 and 500 px
  media-kit/headshots/...-<size>.png               PNG at 1000 and 500 px (2000 px PNGs run 3-5 MB each)
  media-kit/vincent-phamvan-bio.docx / .pdf        the bio with the business headshot
  media-kit/vincent-phamvan-media-kit.zip          all of the above

  python3 scripts/build-media-kit.py
Needs Pillow, python-docx and reportlab.
"""
import glob, io, os, re, zipfile
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'media-kit')
HEAD = os.path.join(ROOT, 'headshots')
BIO_MD = os.path.join(ROOT, 'vincent-phamvan-bio.md')
PHOTO = os.path.join(HEAD, 'vincent-phamvan-business-square-1000.jpg')   # used in the .docx and .pdf
SIZES = (2000, 1000, 500)
PNG_SIZES = (1000, 500)


def build_images():
    for src in sorted(glob.glob(os.path.join(HEAD, '*-2000.jpg'))):
        base = src[:-len('-2000.jpg')]
        im = Image.open(src)
        icc = im.info.get('icc_profile')
        im = im.convert('RGB')
        for size in SIZES:
            r = im.copy()
            r.thumbnail((size, size), Image.LANCZOS)
            if size != 2000:
                r.save(f'{base}-{size}.jpg', 'JPEG', quality=90, optimize=True, progressive=True, icc_profile=icc)
            r.save(f'{base}-{size}.webp', 'WEBP', quality=86, method=6, icc_profile=icc)
            if size in PNG_SIZES:
                r.save(f'{base}-{size}.png', 'PNG', optimize=True, icc_profile=icc)
        print('images', os.path.basename(base))


def parse_bio():
    """The bio as (title, [(heading, [paragraph or ('li', text)])])."""
    lines = open(BIO_MD, encoding='utf-8').read().splitlines()
    title, sections, cur = '', [], None
    for line in lines:
        if line.startswith('# '):
            title = line[2:].strip()
        elif line.startswith('## '):
            cur = (line[3:].strip(), [])
            sections.append(cur)
        elif line.startswith('- ') and cur:
            cur[1].append(('li', line[2:].strip()))
        elif line.strip() and cur:
            cur[1].append(line.strip())
    return title, sections


def build_docx(title, sections):
    from docx import Document
    from docx.shared import Pt, Inches, RGBColor
    doc = Document()
    for s in doc.sections:
        s.left_margin = s.right_margin = Inches(1)
        s.top_margin = s.bottom_margin = Inches(0.9)
    normal = doc.styles['Normal']
    normal.font.name = 'Helvetica'
    normal.font.size = Pt(11)
    doc.core_properties.title = title
    doc.core_properties.author = 'VPV Group'
    doc.add_picture(PHOTO, width=Inches(1.6))
    h = doc.add_heading(title, level=1)
    for run in h.runs:
        run.font.color.rgb = RGBColor(0, 0, 0)
        run.font.size = Pt(20)
    for heading, items in sections:
        sh = doc.add_heading(heading, level=2)
        for run in sh.runs:
            run.font.color.rgb = RGBColor(0x33, 0x33, 0x33)
        for it in items:
            if isinstance(it, tuple):
                doc.add_paragraph(it[1], style='List Bullet')
            else:
                doc.add_paragraph(it)
    out = os.path.join(ROOT, 'vincent-phamvan-bio.docx')
    doc.save(out)
    print('docx', out)


def build_pdf(title, sections):
    from reportlab.lib.pagesizes import letter
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.units import inch
    from reportlab.lib import colors
    from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Image as RLImage, ListFlowable, ListItem
    from xml.sax.saxutils import escape
    out = os.path.join(ROOT, 'vincent-phamvan-bio.pdf')
    doc = SimpleDocTemplate(out, pagesize=letter, leftMargin=inch, rightMargin=inch, topMargin=0.85 * inch,
                            bottomMargin=0.85 * inch, title=title, author='VPV Group', invariant=1)
    ss = getSampleStyleSheet()
    h1 = ParagraphStyle('h1', parent=ss['Heading1'], fontName='Helvetica-Bold', fontSize=20, leading=24, spaceAfter=6)
    h2 = ParagraphStyle('h2', parent=ss['Heading2'], fontName='Helvetica-Bold', fontSize=12.5, leading=16,
                        textColor=colors.HexColor('#333333'), spaceBefore=10, spaceAfter=4, keepWithNext=1)
    body = ParagraphStyle('body', parent=ss['BodyText'], fontName='Helvetica', fontSize=10.5, leading=15, spaceAfter=6)
    link = lambda t: re.sub(r'(https?://\S+|hi@vpvg\.com)', lambda m: f'<link href="{"mailto:" if "@" in m.group(1) else ""}{m.group(1)}" color="#1D57F3">{m.group(1)}</link>', escape(t))
    story = [RLImage(PHOTO, width=1.5 * inch, height=1.5 * inch, hAlign='LEFT'), Spacer(1, 12), Paragraph(escape(title), h1)]
    for heading, items in sections:
        story.append(Paragraph(escape(heading), h2))
        bullets = []
        for it in items:
            if isinstance(it, tuple):
                bullets.append(ListItem(Paragraph(link(it[1]), body), leftIndent=12))
            else:
                if bullets:
                    story.append(ListFlowable(bullets, bulletType='bullet', start='•', leftIndent=12)); bullets = []
                story.append(Paragraph(link(it), body))
        if bullets:
            story.append(ListFlowable(bullets, bulletType='bullet', start='•', leftIndent=12))
    doc.build(story)
    print('pdf', out)


def build_zip():
    out = os.path.join(ROOT, 'vincent-phamvan-media-kit.zip')
    files = sorted(glob.glob(os.path.join(HEAD, '*.*'))) + [os.path.join(ROOT, 'vincent-phamvan-bio' + e) for e in ('.md', '.docx', '.pdf')]
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in files:
            arc = 'vincent-phamvan-media-kit/' + os.path.relpath(f, ROOT).replace(os.sep, '/')
            info = zipfile.ZipInfo(arc, date_time=(2026, 1, 1, 0, 0, 0))   # fixed date: rebuilds don't change the zip
            info.compress_type = zipfile.ZIP_STORED if f.endswith(('.jpg', '.webp', '.png', '.docx', '.zip')) else zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, open(f, 'rb').read())
    print('zip', out, f'{os.path.getsize(out) / 1e6:.1f} MB', len(files), 'files')


if __name__ == '__main__':
    build_images()
    title, sections = parse_bio()
    build_docx(title, sections)
    build_pdf(title, sections)
    build_zip()
