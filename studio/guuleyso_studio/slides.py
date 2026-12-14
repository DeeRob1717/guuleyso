"""Team E: Slide building (parts 41–50). Slides are HTML designed in the Guuleyso Canva style, rendered at 1920×1080."""
import html, os, re, shutil
from PIL import Image
from .registry import part, selftest
from .util import ASSETS, jdump

E = html.escape


# ---------------------------------------------------------------- 41 Template keeper
@part(41)
def prepare_templates(dest, colours=None):
    """Copies the Guuleyso theme (colours, fonts, layouts) next to the slides; your own colours from Settings override the defaults."""
    os.makedirs(dest, exist_ok=True)
    css = open(os.path.join(ASSETS, "theme.css"), encoding="utf-8").read()
    if colours:
        extra = ":root{" + ";".join(f"--{k}:{v}" for k, v in colours.items() if re.fullmatch(r"[a-z0-9]+", k) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)) + "}"
        css += "\n" + extra
    open(os.path.join(dest, "theme.css"), "w", encoding="utf-8").write(css)
    if not os.path.exists(os.path.join(dest, "fonts")):
        shutil.copytree(os.path.join(ASSETS, "fonts"), os.path.join(dest, "fonts"))
    logo = os.path.join(ASSETS, "logo.webp")
    if os.path.exists(logo):
        shutil.copy(logo, os.path.join(dest, "logo.webp"))
    return os.path.join(dest, "theme.css")


@selftest(41)
def _t41():
    import tempfile
    d = tempfile.mkdtemp()
    css = open(prepare_templates(d, {"teal": "#118899"})).read()
    assert "--teal:#118899" in css and os.path.exists(os.path.join(d, "fonts", "league-spartan-latin-800-normal.woff2"))
    return "theme with fonts ready; custom colours applied"


# ---------------------------------------------------------------- text helpers (never change your words)
def note_html(line, keywords=(), glossary=None, used=None):
    used = used if used is not None else set()
    m = re.match(r"^([A-Z][^:]{1,48}?):(\s+.*)$", line)
    if m:
        used.add(m.group(1).lower())
        body = f'<span class="k">{E(m.group(1))}:</span>{_hl(m.group(2), keywords, used)}'
    else:
        body = _hl(line, keywords, used)
    if glossary:
        for term, so in glossary.items():
            if term.lower() in line.lower() and ("so:" + term.lower()) not in used:
                used.add("so:" + term.lower())
                body += f'<span class="so">Af-Soomaali: <b>{E(term)}</b> = {E(so)}</span>'
                break
    return body


def _hl(text, keywords, used):
    out = E(text)
    for kw in keywords:
        k = kw.lower()
        if k in used or len(k) < 4:
            continue
        rx = re.compile(r"(?<![\w>])(" + re.escape(E(kw)) + r")(?![\w<])", re.I)
        if rx.search(out):
            out = rx.sub(r'<span class="k">\1</span>', out, count=1)
            used.add(k)
    return out


def title_html(spec):
    t = E(spec["title"])
    if spec.get("num"):
        return f'<h1 class="t fit"><span class="num">{spec["num"]}.</span> {t}</h1>'
    return f'<h1 class="t fit">{t}</h1>'


def picture_html(pic, x, y, w, h, style_kind="bleed", reveal_labels=None):
    """pic: {src, labels:{points,key}, credit, cutout}"""
    if not pic or not pic.get("src"):
        return ""
    from .improve import picture_css
    css = picture_css("cutout" if pic.get("cutout") else style_kind)
    cls = "pic contain" if pic.get("cutout") else "pic"
    pts = (pic.get("labels") or {}).get("points", [])
    if reveal_labels is not None:
        pts = pts[:reveal_labels]
    tags = "".join(f'<div class="tag" data-x="{p["x"]:.4f}" data-y="{p["y"]:.4f}" data-side="{p["side"]}" '
                   f'style="top:{p["ty"]*100:.2f}%;{"left:22px" if p["side"]=="left" else "right:22px"}">{E(p["label"])}</div>' for p in pts)
    key = (pic.get("labels") or {}).get("key", [])
    keyhtml = f'<div class="keybox"><b>Labels:</b>{"".join(f"<span>{E(k)}</span>" for k in key)}</div>' if key and reveal_labels is None else ""
    cred = f'<div class="credit">{E(pic["credit"])}</div>' if pic.get("credit") else ""
    return (f'<div class="{cls}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;{css}overflow:hidden">'
            f'<img class="main" src="{E(pic["src"])}"><svg class="lines"></svg>{tags}{keyhtml}{cred}</div>')


LINE_JS = """
for (const pic of document.querySelectorAll('.pic')) {
  const svg = pic.querySelector('svg.lines'); const R = pic.getBoundingClientRect(); let s='';
  for (const t of pic.querySelectorAll('.tag')) {
    const r = t.getBoundingClientRect(); const px = +t.dataset.x * R.width, py = +t.dataset.y * R.height;
    const tx = t.dataset.side==='left' ? r.right - R.left : r.left - R.left, ty = r.top - R.top + r.height/2;
    const col = getComputedStyle(t).backgroundColor;
    s += `<line x1="${tx}" y1="${ty}" x2="${px}" y2="${py}" stroke="${col}" stroke-width="3.5"/><circle cx="${px}" cy="${py}" r="8" fill="${col}" stroke="#fff" stroke-width="3"/>`;
  }
  svg.innerHTML = s;
}"""


def bullets_html(spec, ctx, reveal=None, now=None):
    used = set()
    items = []
    for i, n in enumerate(spec["notes"]):
        cls = []
        if reveal is not None and i >= reveal:
            cls.append("hidden")
        if now is not None and i == now:
            cls.append("now")
        items.append(f'<li class="{" ".join(cls)}">{note_html(n, ctx.get("keywords", []), ctx.get("glossary"), used)}</li>')
    return f'<ul class="notes fit">{"".join(items)}</ul>'


# ---------------------------------------------------------------- 42 Title slide maker
@part(42)
def html_title(spec, ctx, **kw):
    eyebrow = E(f"Form {ctx.get('form')} {ctx.get('subject','')}".strip()) if ctx.get("form") else E(ctx.get("subject", ""))
    pic = picture_html(spec.get("pic"), 0, 0, 960, 1080, "bleed")
    return (f'<div class="slide tl"><div class="panel navy" style="width:960px;padding:0 70px;display:flex;flex-direction:column;justify-content:center">'
            f'<div class="eyebrow">{eyebrow}</div><h1 class="big fit">{E(spec["title"])}</h1><div class="sub">{E(spec.get("subtitle",""))}</div></div>'
            f'<div class="panel bleed" style="width:960px">{pic}</div></div>')


@selftest(42)
def _t42():
    h = html_title({"title": "The Light Microscope", "subtitle": "How we see cells"}, {"form": 1, "subject": "Biology"})
    assert "Form 1 Biology" in h and "The Light Microscope" in h and "How we see cells" in h
    return "title slide with class, subject, title and subtitle"


# ---------------------------------------------------------------- 43 Notes slide maker
@part(43)
def html_notes(spec, ctx, reveal=None, now=None, reveal_labels=None, **kw):
    """Two layouts like your Canva decks: picture panel on cream + notes on navy, or notes on navy + full picture."""
    if spec["layout"] == "notes_left":
        pic = picture_html(spec.get("pic"), 46, 190, 868, 840, "framed", reveal_labels)
        return (f'<div class="slide"><div class="panel cream" style="width:960px;padding:56px 46px 0">{title_html(spec)}{pic}</div>'
                f'<div class="panel navy" style="width:960px;padding:110px 84px 60px 76px;display:flex;align-items:center">{bullets_html(spec, ctx, reveal, now)}</div></div>')
    pic = picture_html(spec.get("pic"), 0, 0, 1000, 1080, "bleed", reveal_labels)
    return (f'<div class="slide"><div class="panel navy" style="width:920px;padding:70px 64px 60px 70px;display:flex;flex-direction:column">'
            f'{title_html(spec)}<div style="flex:1;display:flex;align-items:center">{bullets_html(spec, ctx, reveal, now)}</div></div>'
            f'<div class="panel bleed" style="width:1000px">{pic}</div></div>')


@selftest(43)
def _t43():
    s = {"layout": "notes_left", "title": "Parts", "num": 1, "notes": ["Stage: holds the slide."], "pic": None}
    h = html_notes(s, {"keywords": [], "glossary": {"stage": "masraxa"}})
    assert '<span class="k">Stage:</span> holds the slide.' in h and "masraxa" in h
    return "notes slide with highlighted key term and your Somali meaning"


# ---------------------------------------------------------------- 44 Diagram slide maker
@part(44)
def html_diagram(spec, ctx, reveal=None, now=None, **kw):
    from .pictures import draw_diagram
    dg = spec.get("diagram_html") or draw_diagram(spec["image"]["prompt"], spec["image"].get("labels"))
    return (f'<div class="slide"><div class="panel cream" style="width:1100px;padding:56px 50px 50px">{title_html(spec)}'
            f'<div style="position:absolute;left:50px;right:30px;top:200px;bottom:50px">{dg}</div></div>'
            f'<div class="panel navy" style="width:820px;padding:90px 70px 60px 60px;display:flex;align-items:center">{bullets_html(spec, ctx, reveal, now)}</div></div>')


@selftest(44)
def _t44():
    s = {"layout": "diagram", "title": "Magnification", "num": 4, "notes": ["Total = eyepiece × objective"], "image": {"prompt": "chalkboard worked example: ×10; ×40; ×400", "labels": []}}
    h = html_diagram(s, {})
    assert "dg-chalk" in h and "×400" in h
    return "diagram slide with a code-drawn chalkboard example"


# ---------------------------------------------------------------- 45 Table slide maker
@part(45)
def html_table(spec, ctx, reveal=None, now=None, **kw):
    rows = spec.get("table") or []
    head, body = (rows[0], rows[1:]) if rows else ([], [])
    t = ("<table class='tb fit'><tr>" + "".join(f"<th>{E(c)}</th>" for c in head) + "</tr>" +
         "".join("<tr>" + "".join(f"<td>{E(c)}</td>" for c in r) + "</tr>" for r in body) + "</table>")
    return (f'<div class="slide"><div class="panel navy" style="width:1000px;padding:70px 60px 60px 70px;display:flex;flex-direction:column">{title_html(spec)}'
            f'<div style="flex:1;display:flex;align-items:center">{bullets_html(spec, ctx, reveal, now)}</div></div>'
            f'<div class="panel cream" style="width:920px;padding:60px 50px;display:flex;align-items:center">{t}</div></div>')


@selftest(45)
def _t45():
    h = html_table({"layout": "table", "title": "Mitosis vs meiosis", "num": 5, "notes": [], "table": [["Mitosis", "Meiosis"], ["body cells", "sex organs"]]}, {})
    assert "<th>Mitosis</th>" in h and "<td>sex organs</td>" in h
    return "table slide with header row and your cells word for word"


# ---------------------------------------------------------------- 46 Past-question slide maker + 47 Answer slide maker
@part(47)
def answer_html(q):
    """Shows the answer the way the marking scheme expects: the correct option, or your model answer split into marking points."""
    if q.get("options"):
        letter = "ABCDEFG"[q["options"].index(q["answer"])] if q.get("answer") in q["options"] else ""
        why = f'<div class="why">{q["why"]}</div>' if q.get("why") else ""
        return f'<div class="ans">Answer: {letter}. {E(q.get("answer",""))}{why}</div>'
    if q.get("answer"):
        pts = [p.strip() for p in re.split(r";\s+", q["answer"]) if p.strip()]
        body = "<br>".join("✓ " + E(p) for p in pts) if len(pts) > 1 else E(q["answer"])
        return f'<div class="ans">Model answer:<div class="why">{body}</div></div>'
    return ""


@selftest(47)
def _t47():
    a = answer_html({"options": ["Nucleus", "Mitochondrion"], "answer": "Mitochondrion", "why": "Site of respiration."})
    b = answer_html({"answer": "gene – section of DNA; chromosome – thread of DNA"})
    assert "Answer: B. Mitochondrion" in a and b.count("✓") == 2
    return "shows 'Answer: B' with the reason, and splits a model answer into marking points"


@part(46)
def html_question(spec, ctx, show_answer=True, **kw):
    """Past national exam question, word for word (questions from the app keep their exact wording and formatting)."""
    q = spec["question"]
    opts = ""
    if q.get("options"):
        opts = "<ol class='opts'>" + "".join(
            f"<li class='{'right' if show_answer and o == q.get('answer') else ''}'><span>{'ABCDEFG'[i]}</span>{o}</li>" for i, o in enumerate(q["options"])) + "</ol>"
    qtext = q["q"] if q.get("source") == "national exam" else E(q["q"])
    ans = answer_html(q) if show_answer else ""
    dg = q.get("diagram") or ""
    width = "1140px" if dg else "1752px"
    diag = (f'<div class="qdiag" style="position:absolute;right:70px;top:150px;width:600px;height:560px;background:#fff;border-radius:22px;'
            f'padding:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(15,30,60,.12)">{dg}</div>') if dg else ""
    return (f'<div class="slide q"><div class="panel cream" style="width:1920px;padding:70px 84px"><div class="bar"></div>'
            f'<div class="eyebrow">Past national exam question</div><div class="ref">{E(q.get("ref") or "")}</div>'
            f'<div style="width:{width}"><div class="qq fit">{qtext}</div>{opts}</div>{diag}{ans}</div></div>')


@selftest(46)
def _t46():
    h = html_question({"question": {"ref": "2019 Q3", "q": "Which organelle releases energy?", "options": ["Nucleus", "Mitochondrion"], "answer": "Mitochondrion", "source": "national exam"}}, {})
    assert "2019 Q3" in h and "Which organelle releases energy?" in h and "class='right'" in h
    return "question slide with reference, exact question, options and the correct one marked"


def html_keywords(spec, ctx, **kw):
    cards = "".join(f'<div class="card"><b>{E(k["term"])}</b>{E(k["meaning"])}</div>' for k in spec["keywords"][:15])
    return f'<div class="slide kw"><div class="panel cream" style="width:1920px;padding:64px 80px">{title_html(spec)}<div class="grid fit">{cards}</div></div></div>'


def html_card(spec, ctx, **kw):
    logo = '<img class="logo" src="logo.webp">' if os.path.exists(os.path.join(ctx.get("dir", ""), "logo.webp")) else ""
    return f'<div class="slide navy card-intro">{logo}<h1>{E(spec["title"])}</h1><p>{E(spec.get("subtitle",""))}</p></div>'


BUILDERS = {"title": html_title, "notes_left": html_notes, "notes_right": html_notes, "diagram": html_diagram, "table": html_table,
            "question": html_question, "keywords": html_keywords, "card": html_card}


def page_html(body):
    return f'<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="theme.css"></head><body>{body}</body></html>'


# ---------------------------------------------------------------- 48 Text-fit checker
FIT_JS = """() => { const bad=[]; for (const el of document.querySelectorAll('.fit')) { const p = el.parentElement.getBoundingClientRect(); const r = el.getBoundingClientRect();
  const slide = document.querySelector('.slide').getBoundingClientRect();
  if (el.scrollHeight > el.clientHeight + 2 || r.bottom > slide.bottom - 20 || r.right > slide.right - 10) bad.push(el.className); }
  const ans=document.querySelector('.ans'); const qq=document.querySelector('.qq,.opts'); if(ans&&qq){const a=ans.getBoundingClientRect(); for(const e of document.querySelectorAll('.qq,.opts')){if(e.getBoundingClientRect().bottom>a.top-10)bad.push('overlaps answer')}}
  const pane=document.querySelector('ul.notes'); if(pane){const pr=pane.parentElement.getBoundingClientRect(); if(pane.getBoundingClientRect().bottom>pr.bottom-10||pane.getBoundingClientRect().top<pr.top-2)bad.push('notes overflow')}
  return bad; }"""


@part(48)
def fit_check(page):
    """Measures the rendered slide: returns the parts whose text would be cut off or overlap."""
    return page.evaluate(FIT_JS)


@selftest(48)
def _t48():
    import tempfile
    from playwright.sync_api import sync_playwright
    d = tempfile.mkdtemp(); prepare_templates(d)
    long = {"layout": "notes_right", "title": "X", "num": 1, "notes": ["word " * 120] * 6, "pic": None}
    short = {"layout": "notes_right", "title": "X", "num": 1, "notes": ["short note"], "pic": None}
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1920, "height": 1080})
        res = []
        for s in (long, short):
            open(os.path.join(d, "s.html"), "w").write(page_html(html_notes(s, {})))
            pg.goto("file://" + os.path.join(d, "s.html")); res.append(fit_check(pg))
        b.close()
    assert res[0] and not res[1], res
    return "caught overflowing text and passed a slide that fits"


# ---------------------------------------------------------------- 49 Slide exporter (render + fit loop)
def readability(page):
    return page.evaluate("""() => { let min=99, lowc=[]; const lum=c=>{const m=c.match(/\\d+(\\.\\d+)?/g).map(Number).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*m[0]+.7152*m[1]+.0722*m[2]};
      const bgOf=el=>{while(el){const b=getComputedStyle(el).backgroundColor; if(b&&!b.startsWith('rgba(0, 0, 0, 0)')&&b!=='transparent')return b; el=el.parentElement}return 'rgb(15,30,60)'};
      for(const el of document.querySelectorAll('h1,li,td,th,.qq,.ans,.card,.sub,.eyebrow,.tag,.dg-step,.dg-line')){ if(el.classList.contains('hidden'))continue; const cs=getComputedStyle(el); const fs=parseFloat(cs.fontSize); if(fs<min)min=fs;
        const a=lum(cs.color), b=lum(bgOf(el)); const r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05); const big=fs>=32||(fs>=24&&+cs.fontWeight>=700); if(r<(big?3:4.5) && !el.closest('.pic'))lowc.push(el.tagName+':'+r.toFixed(1)); }
      return {min_font:min, low_contrast:lowc, text:[...document.querySelectorAll('h1,.sub,.eyebrow,li,td,th,.qq,.ans,.card,.tag,.keybox span,.dg-step,.dg-line,.dg-head')].map(e=>e.textContent).join('\\n')}; }""")


@part(49)
def render_slide(page, spec, ctx, out_png, reveal=None, now=None, reveal_labels=None, show_answer=True):
    """Renders one slide to a 1920×1080 PNG. If text does not fit, the text size is reduced step by step (never below 22 px)."""
    d = ctx["dir"]
    fs, hs = 31, 64
    for attempt in range(8):
        body = BUILDERS[spec["layout"]](spec, ctx, reveal=reveal, now=now, reveal_labels=reveal_labels, show_answer=show_answer)
        doc = page_html(body).replace("<body>", f'<body style="--fs:{fs}px;--hs:{hs}px">')
        path = os.path.join(d, f"render_{os.getpid()}.html")
        open(path, "w", encoding="utf-8").write(doc)
        page.goto("file://" + path)
        page.evaluate("document.fonts.ready")
        page.evaluate("() => new Promise(r => { const imgs=[...document.images]; let n=imgs.length; if(!n) return r(); imgs.forEach(i=>{ if(i.complete) { if(--n===0) r(); } else i.onload=i.onerror=()=>{ if(--n===0) r(); }; }); setTimeout(r, 8000); })")
        page.evaluate("() => {" + LINE_JS + "}")
        bad = fit_check(page)
        if not bad:
            break
        fs = max(22, fs - 2)
        hs = max(42, hs - 4)
    page.screenshot(path=out_png, clip={"x": 0, "y": 0, "width": 1920, "height": 1080})
    info = readability(page)
    info.update({"overflow": bad, "font": fs})
    return info


@selftest(49)
def _t49():
    import tempfile
    from playwright.sync_api import sync_playwright
    d = tempfile.mkdtemp(); prepare_templates(d)
    Image.new("RGB", (900, 1000), (120, 160, 200)).save(os.path.join(d, "p.png"))
    s = {"layout": "notes_left", "title": "Parts", "num": 1, "notes": ["Stage: holds the slide."],
         "pic": {"src": "p.png", "labels": {"points": [{"label": "stage", "x": .6, "y": .5, "side": "right", "ty": .5}], "key": ["base"]}}}
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1920, "height": 1080})
        info = render_slide(pg, s, {"dir": d}, os.path.join(d, "o.png")); b.close()
    im = Image.open(os.path.join(d, "o.png"))
    assert im.size == (1920, 1080) and not info["overflow"] and "Stage: holds the slide." in info["text"], info
    return f"rendered a full-HD slide with a picture, label tag, pointer line and key box (text {info['font']}px)"


# ---------------------------------------------------------------- 50 Slide preview sheet
@part(50)
def preview_sheet(pngs, out_jpg, cols=4):
    """One picture showing every slide of the topic, for a quick look before publishing."""
    tw, th, pad = 480, 270, 12
    rows = (len(pngs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + pad) + pad), (230, 226, 218))
    for i, p in enumerate(pngs):
        im = Image.open(p).convert("RGB").resize((tw, th), Image.LANCZOS)
        sheet.paste(im, (pad + (i % cols) * (tw + pad), pad + (i // cols) * (th + pad)))
    sheet.save(out_jpg, quality=82)
    return out_jpg


@selftest(50)
def _t50():
    import tempfile
    d = tempfile.mkdtemp(); ps = []
    for i in range(5):
        p = os.path.join(d, f"{i}.png"); Image.new("RGB", (1920, 1080), (i * 40, 80, 120)).save(p); ps.append(p)
    out = preview_sheet(ps, os.path.join(d, "sheet.jpg"))
    assert Image.open(out).size == (4 * 492 + 12, 2 * 282 + 12)
    return "made a contact sheet of 5 slides"
