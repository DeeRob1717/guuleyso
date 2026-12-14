"""Team C: Picture making (parts 21–30)."""
import io, json, os, re, shutil, time, urllib.parse, urllib.request
import numpy as np
from PIL import Image, ImageFilter, ImageStat
from .registry import part, selftest
from .util import ROOT, h, jload, jdump, norm_text

NO_TEXT = ("Draw the picture only: do not write any words, letters, numbers or labels anywhere in the picture "
           "(labels are added separately).")

# ---------------------------------------------------------------- 22 Style keeper
STYLES = {
    "textbook": "Style: accurate scientific textbook illustration, anatomically and scientifically correct, clearly separated parts, "
                "soft natural colours, plain light cream background, even studio lighting, sharp focus, high detail, professional educational quality.",
    "scene": "Style: realistic photograph-quality illustration, natural daylight, East African / Somaliland setting where relevant, "
             "sharp focus, rich detail, professional educational quality.",
    "object": "Style: realistic educational illustration, three-quarter view, plain light cream background, soft studio lighting, "
              "sharp focus, high detail, professional textbook quality.",
}
TEXTBOOK_WORDS = r"\b(cell|cells|organ|organs|tissue|cross[- ]section|section|structure|system|anatomy|diagram|leaf|root|stem|flower|heart|lung|lungs|kidney|eye|ear|brain|neuron|skeleton|joint|teeth|tooth|chloroplast|mitochondri\w*|dna|chromosome|blood|villus|alveol\w*|nephron|embryo|seed|molecule|atom|circuit|wave|lens|ray)\b"
SCENE_WORDS = r"\b(landscape|farm|farmer|people|person|student|students|market|village|town|field|desert|livestock|herd|camel|goat|cattle|sheep|lab|laboratory|classroom|hospital|scene|outdoors)\b"


@part(22)
def style_for(desc):
    """Every picture of a topic gets the same Guuleyso look; the style is chosen from what the picture shows."""
    d = desc.lower()
    if re.search(TEXTBOOK_WORDS, d):
        return "textbook"
    if re.search(SCENE_WORDS, d):
        return "scene"
    return "object"


@selftest(22)
def _t22():
    assert style_for("realistic 3D labelled animal cell") == "textbook"
    assert style_for("a farmer milking a camel in Hargeisa") == "scene"
    assert style_for("a beaker and a test tube") == "object"
    return "chooses textbook style for cells, scene style for farms, object style for apparatus"


# ---------------------------------------------------------------- 21 Prompt builder
@part(21)
def build_prompt(desc, labels=None):
    """Your picture description is kept word for word; the Studio only ADDS the style and 'no writing' instructions after it."""
    style = STYLES[style_for(desc)]
    parts = [desc.strip().rstrip(".") + "."]
    if labels:
        parts.append("The picture must clearly show these parts so they can be labelled: " + ", ".join(labels) + ".")
    parts += [style, NO_TEXT]
    return " ".join(parts)


@selftest(21)
def _t21():
    d = "realistic labelled compound light microscope"
    p = build_prompt(d, ["eyepiece lens", "stage"])
    assert p.startswith(d + ".") and "eyepiece lens, stage" in p and "do not write any words" in p
    return "keeps your description first and unchanged, then adds style and 'no writing' instructions"


# ---------------------------------------------------------------- 24 Multi-version maker (planning)
@part(24)
def versions_plan(key, n):
    """Each picture is drawn n times with different seeds so the best one can be chosen."""
    base = int(h(key, 8), 16) % 100000
    return [base + 7919 * k for k in range(max(1, int(n)))]


@selftest(24)
def _t24():
    a, b = versions_plan("x", 3), versions_plan("x", 3)
    assert a == b and len(set(a)) == 3
    return "plans 3 different, repeatable versions per picture"


# ---------------------------------------------------------------- 23 Image generator (FLUX.2 klein 4B, free and open)
def _cpu_fast():
    """Measures (not guesses) whether this computer handles the picture AI's number format (bfloat16) quickly."""
    global _FAST
    try:
        return _FAST
    except NameError:
        pass
    cpu = "?"
    try:
        cpu = next((l.split(":", 1)[1].strip() for l in open("/proc/cpuinfo") if l.startswith("model name")), "?")
        import torch
        a = torch.randn(1024, 1024); b = torch.randn(1024, 1024)
        def t(x, y, n=4):
            x @ y; t0 = time.time()
            for _ in range(n):
                x @ y
            return (time.time() - t0) / n
        f32, bf = t(a, b), t(a.bfloat16(), b.bfloat16())
        _FAST = (bf < 3 * f32, f"{cpu} (bfloat16 {bf*1000:.0f} ms vs float32 {f32*1000:.0f} ms)")
    except Exception:
        _FAST = (True, cpu)
    return _FAST


@part(23)
def generate_images(tasks, out_dir, log=print, claim=None, budget_min=None):
    """tasks: [{key, prompt, w, h, seeds}] → out_dir/<key>_v<k>.png, drawn with FLUX.2 klein on the free GitHub computer.
    With several computers, each takes the next picture from a shared queue (version 1 of every picture first). A computer that
    turns out to be slow (over 5 minutes a picture) only helps when nobody else is working, and a computer still loading the AI
    leaves as soon as all the work is taken, so no single computer holds a job up."""
    import threading
    from .models import Flux
    os.makedirs(out_dir, exist_ok=True)
    budget = 60 * float(budget_min if budget_min is not None else os.environ.get("STUDIO_SHARD_BUDGET", 20))
    fast, cpu = _cpu_fast()
    log("Image generator", f"computer: {cpu}{'' if fast else ' (slow for the picture AI: it only helps if no fast computer is working)'}")
    by_key = {t["key"]: t for t in tasks}
    items = [{"key": k, "versions": len(t["seeds"])} for k, t in by_key.items()]
    flux, box = Flux(), {}

    def load():
        try:
            box["embs"] = dict(zip(by_key, flux.encode([t["prompt"] for t in tasks]))) if tasks else {}
            flux.load()
        except Exception as e:  # noqa
            box["err"] = e
    t0 = time.time()
    th = threading.Thread(target=load, daemon=True); th.start()
    first, last_poll = None, 0
    while th.is_alive():
        th.join(5)
        if claim is not None and th.is_alive() and time.time() - t0 > 150 and time.time() - last_poll > 30:
            last_poll = time.time()
            r = claim(items, False, None)          # only takes work if nobody else is drawing
            if r.get("none") or (r.get("wait") and not r.get("left")):
                log("Image generator", "all pictures were taken by faster computers while this one was loading; leaving")
                return 0
            if r.get("key"):
                if int(r["v"]) > 0 and not fast:
                    log("Image generator", "only extra versions are left; a slow computer does not draw extras, so it leaves")
                    return 0
                first = (r["key"], int(r["v"])); th.join(); break
    if "err" in box:
        raise box["err"]
    embs = box.get("embs", {})
    log("Image generator", f"ready in {round(time.time()-t0)}s")
    start, n, last, slow = time.time(), 0, None, False

    def draw(key, k):
        t = by_key[key]
        t1 = time.time()
        flux.draw(embs[key], t["w"], t["h"], t["seeds"][k]).save(os.path.join(out_dir, f"{key}_v{k}.png"))
        sec = time.time() - t1
        log("Image generator", f"drew {key} version {k+1} in {round(sec)}s")
        return sec
    if claim is None:
        for k in range(max((len(t["seeds"]) for t in tasks), default=0)):
            for key, t in by_key.items():
                if k < len(t["seeds"]) and not os.path.exists(os.path.join(out_dir, f"{key}_v{k}.png")):
                    if k > 0 and time.time() - start > budget:
                        return n
                    draw(key, k); n += 1
        return n
    slow = not fast
    if first:
        slow = draw(*first) > 300 or slow; n += 1; last = first
    while True:
        r = claim(items, not slow, last)
        last = None
        if r.get("none"):
            return n
        if r.get("wait"):
            if not r.get("left"):
                return n
            time.sleep(45); continue
        key, k = r["key"], int(r["v"])
        if k > 0 and (slow or time.time() - start > budget):
            return n
        slow = draw(key, k) > 300 or slow; n += 1
        last = (key, k)


@selftest(23)
def _t23():
    import tempfile
    d = tempfile.mkdtemp()
    n = generate_images([{"key": "t", "prompt": build_prompt("a red apple on a table"), "w": 256, "h": 256, "seeds": [1]}], d, log=lambda *a: None)
    im = Image.open(os.path.join(d, "t_v0.png"))
    assert n == 1 and im.size == (256, 256)
    return f"drew a test picture with FLUX.2 klein ({im.size[0]}×{im.size[1]})"


# ---------------------------------------------------------------- 29 Bad-image catcher
def sharpness(img):
    g = np.asarray(img.convert("L").resize((512, int(512 * img.height / img.width))), dtype=np.float32)
    lap = g[1:-1, 1:-1] * 4 - g[:-2, 1:-1] - g[2:, 1:-1] - g[1:-1, :-2] - g[1:-1, 2:]
    return float(lap.var())


@part(29)
def bad_image(img, check_text=True):
    """Rejects blurry, too dark/bright, blank, or pictures where the AI wrote messy text. Returns a list of problems."""
    probs = []
    st = ImageStat.Stat(img.convert("L"))
    mean, std = st.mean[0], st.stddev[0]
    if sharpness(img) < 25:
        probs.append("blurry")
    if mean < 35:
        probs.append("too dark")
    if mean > 245:
        probs.append("too bright / blank")
    if std < 12:
        probs.append("almost no detail")
    if check_text:
        from .models import florence_run
        txt = florence_run(img, "<OCR>")
        letters = re.sub(r"[^A-Za-z]", "", txt if isinstance(txt, str) else str(txt))
        if len(letters) >= 6:
            probs.append(f"AI wrote text in the picture ('{str(txt)[:30]}')")
    return probs


@selftest(29)
def _t29():
    flat = Image.new("RGB", (400, 300), (128, 128, 128))
    p = bad_image(flat, check_text=False)
    assert "blurry" in p and "almost no detail" in p, p
    from PIL import ImageDraw, ImageFont
    im = Image.new("RGB", (1200, 600), "white"); d = ImageDraw.Draw(im)
    for i in range(0, 1200, 9):
        d.line([(i, 0), (1200 - i, 600)], fill=(i % 255, 80, 160), width=2)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 90)
    except Exception:
        font = ImageFont.load_default(size=90)
    d.rectangle((40, 200, 1160, 360), fill="white")
    d.text((60, 220), "STOMACH LIVER", fill="black", font=font)
    p2 = bad_image(im, check_text=True)
    assert any("text" in x for x in p2), p2
    return "caught a flat blurry picture and a picture with written text"


# ---------------------------------------------------------------- 25 Best-picture picker
@part(25)
def pick_best(paths, desc, labels=None):
    """Scores each version: how well it matches your description (CLIP), sharpness, and no bad faults. Returns best path and scores."""
    from .models import clip_score
    rows = []
    for p in paths:
        img = Image.open(p).convert("RGB")
        probs = bad_image(img)
        cs = clip_score(img, desc)
        lab = 0.0
        if labels:
            lab = float(np.mean([clip_score(img, l) for l in labels[:6]]))
        score = cs * 100 + lab * 20 + min(sharpness(img), 400) / 40 - 15 * len(probs)
        rows.append({"path": p, "score": round(score, 2), "clip": round(cs, 3), "problems": probs})
    rows.sort(key=lambda r: -r["score"])
    return rows[0]["path"], rows


@selftest(25)
def _t25():
    import tempfile
    from PIL import ImageDraw
    d = tempfile.mkdtemp()
    a = Image.new("RGB", (384, 384), (250, 245, 235)); ImageDraw.Draw(a).ellipse((80, 80, 300, 300), fill=(200, 20, 30))
    for i in range(0, 384, 24):
        ImageDraw.Draw(a).line([(i, 0), (i, 20)], fill=(0, 0, 0))
    b = Image.new("RGB", (384, 384), (20, 80, 200))
    a.save(d + "/a.png"); b.save(d + "/b.png")
    best, rows = pick_best([d + "/b.png", d + "/a.png"], "a red circle")
    assert best.endswith("a.png"), rows
    return "picked the version that best matches the description"


# ---------------------------------------------------------------- 26 Diagram drawer
def _esc(s):
    return (s or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


@part(26)
def draw_diagram(desc, labels=None):
    """Draws exact diagrams in code (chalkboard worked examples, step sequences, timelines) using your words, so nothing is invented."""
    d = desc.strip()
    head, _, body = d.partition(":")
    items = [x.strip() for x in re.split(r";|,(?![^()]*\))", body) if x.strip()] if body else [d]
    low = head.lower()
    if any(w in low for w in ("sequence", "steps", "flow", "timeline", "cycle")):
        cyc = "cycle" in low
        cells = "".join(f'<div class="dg-step"><b>{i+1}</b><span>{_esc(x)}</span></div>' + ('<i class="dg-arrow">➜</i>' if i < len(items) - 1 or cyc else "")
                        for i, x in enumerate(items))
        return f'<div class="dg dg-flow{" dg-cycle" if cyc else ""}">{cells}</div>'
    lines = "".join(f'<div class="dg-line">{_esc(x)}</div>' for x in items)
    return f'<div class="dg dg-chalk"><div class="dg-head">{_esc(head) if body else ""}</div>{lines}</div>'


@selftest(26)
def _t26():
    a = draw_diagram("chalkboard worked example: eyepiece ×10; objective ×40; total ×400")
    b = draw_diagram("sequence: peel onion epidermis, add iodine, lower cover slip")
    assert "dg-chalk" in a and "objective ×40" in a and b.count("dg-step") == 3 and "add iodine" in b
    return "draws a chalkboard worked example and a 3-step sequence from your exact words"


# ---------------------------------------------------------------- 27 Free image finder + 28 Licence checker
OK_LICENCES = re.compile(r"^(cc0|public domain|pd|cc by(-sa)? ?\d(\.\d)?( [a-z]+)?)$", re.I)


@part(28)
def licence_ok(meta):
    """Only free-to-use pictures: CC0, public domain, CC BY, CC BY-SA. Returns (ok, credit line)."""
    lic = (meta.get("LicenseShortName", {}) or {}).get("value", "") if isinstance(meta.get("LicenseShortName"), dict) else meta.get("LicenseShortName", "")
    art = meta.get("Artist", {}).get("value", "") if isinstance(meta.get("Artist"), dict) else meta.get("Artist", "")
    art = re.sub(r"<[^>]+>", "", art or "").strip()[:60]
    nc = "nc" in lic.lower() or "nd" in lic.lower()
    ok = bool(OK_LICENCES.match(lic.strip())) and not nc
    credit = f"Picture: {art or 'unknown author'}, {lic}, Wikimedia Commons"
    return ok, credit


@selftest(28)
def _t28():
    assert licence_ok({"LicenseShortName": {"value": "CC BY-SA 4.0"}, "Artist": {"value": "<a>Ali</a>"}}) == (True, "Picture: Ali, CC BY-SA 4.0, Wikimedia Commons")
    assert licence_ok({"LicenseShortName": {"value": "CC BY-NC 2.0"}})[0] is False
    assert licence_ok({"LicenseShortName": {"value": "Public domain"}})[0] is True
    return "accepts CC0 / public domain / CC BY / CC BY-SA, rejects non-commercial; writes the credit line"


@part(27)
def find_free_image(query, out_path, min_w=900):
    """Searches Wikimedia Commons for a real photo or diagram that is free to use. Returns {path, credit, url} or None."""
    q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrnamespace": 6, "gsrlimit": 12,
                                "gsrsearch": query + " filetype:bitmap", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 1600})
    req = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers={"User-Agent": "GuuleysoStudio/1.0 (education app)"})
    data = json.load(urllib.request.urlopen(req, timeout=30))
    pages = sorted((data.get("query", {}).get("pages", {}) or {}).values(), key=lambda p: p.get("index", 99))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("width", 0) < min_w:
            continue
        ok, credit = licence_ok(ii.get("extmetadata", {}))
        if not ok:
            continue
        url = ii.get("thumburl") or ii.get("url")
        raw = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "GuuleysoStudio/1.0"}), timeout=60).read()
        Image.open(io.BytesIO(raw)).convert("RGB").save(out_path)
        return {"path": out_path, "credit": credit, "url": ii.get("descriptionurl", url)}
    return None


@selftest(27)
def _t27():
    import tempfile
    r = find_free_image("compound light microscope", os.path.join(tempfile.mkdtemp(), "m.png"))
    assert r and os.path.exists(r["path"]) and "Wikimedia" in r["credit"], r
    return "found a free microscope picture on Wikimedia Commons: " + r["credit"][:80]


# ---------------------------------------------------------------- 30 Picture library
LIB = os.path.join(ROOT, "img", "studio", "library")


@part(30)
def library(action, desc, path=None):
    """Remembers every approved picture by its description, so the same description is never drawn twice."""
    os.makedirs(LIB, exist_ok=True)
    idx_path = os.path.join(LIB, "index.json")
    idx = jload(idx_path, {})
    key = h(norm_text(desc).lower(), 16)
    if action == "get":
        f = idx.get(key, {}).get("file")
        return os.path.join(LIB, f) if f and os.path.exists(os.path.join(LIB, f)) else None
    if action == "put":
        fname = key + ".webp"
        Image.open(path).convert("RGB").save(os.path.join(LIB, fname), "WEBP", quality=90)
        idx[key] = {"file": fname, "desc": desc[:300], "t": time.strftime("%Y-%m-%d")}
        jdump(idx, idx_path)
        return os.path.join(LIB, fname)


@selftest(30)
def _t30():
    import tempfile
    p = os.path.join(tempfile.mkdtemp(), "x.png")
    Image.new("RGB", (64, 64), "red").save(p)
    desc = "selftest picture " + str(time.time())
    assert library("get", desc) is None
    library("put", desc, p)
    got = library("get", desc)
    assert got and os.path.exists(got)
    os.remove(got)
    idx = jload(os.path.join(LIB, "index.json"), {}); idx.pop(h(norm_text(desc).lower(), 16), None); jdump(idx, os.path.join(LIB, "index.json"))
    return "stores a picture under its description and finds it again"
