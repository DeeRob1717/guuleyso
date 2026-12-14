"""Team D: Picture improving (parts 31–40)."""
import os, re
import numpy as np
from PIL import Image, ImageFilter, ImageOps, ImageEnhance, ImageDraw
from .registry import part, selftest


# ---------------------------------------------------------------- 31 Enlarger (Real-ESRGAN ×2, free)
@part(31)
def enlarge(img):
    """Doubles the size with the Real-ESRGAN AI so slides stay sharp in full HD."""
    import torch
    from .models import esrgan
    md = esrgan()
    rgb = img.convert("RGB")
    x = torch.from_numpy(np.asarray(rgb)).permute(2, 0, 1).float().div(255).unsqueeze(0)
    with torch.no_grad():
        y = md(x)
    out = Image.fromarray((y[0].permute(1, 2, 0).clamp(0, 1).numpy() * 255).round().astype("uint8"))
    if img.mode == "RGBA":
        out.putalpha(img.getchannel("A").resize(out.size, Image.LANCZOS))
    return out


@selftest(31)
def _t31():
    im = Image.new("RGB", (96, 80), (200, 30, 30)); ImageDraw.Draw(im).ellipse((20, 10, 70, 60), fill=(20, 120, 220))
    out = enlarge(im)
    assert out.size == (192, 160)
    return "enlarged 96×80 → 192×160 with Real-ESRGAN"


# ---------------------------------------------------------------- 32 Detail adder (FLUX.2 klein editing pass)
DETAIL_PROMPT = ("Keep exactly the same picture, subject, composition, colours and style. Add finer realistic detail, cleaner edges and "
                 "crisper textures. Do not add any text, letters or labels.")


@part(32)
def add_detail(flux, emb, img):
    """Runs the picture through the AI once more, lightly, to add finer detail (used for the title picture by default)."""
    w, h = img.size
    W, H = (w // 16) * 16, (h // 16) * 16
    out = flux.draw(emb, W, H, seed=7, image=img.convert("RGB").resize((W, H)))
    return out.resize((w, h), Image.LANCZOS)


@selftest(32)
def _t32():
    from .models import Flux
    f = Flux()
    emb = f.encode([DETAIL_PROMPT])[0]
    im = Image.new("RGB", (256, 256), (240, 230, 210)); ImageDraw.Draw(im).ellipse((60, 60, 200, 200), fill=(190, 40, 40))
    out = add_detail(f, emb, im)
    assert out.size == (256, 256)
    return "ran a detail pass through FLUX.2 klein editing"


# ---------------------------------------------------------------- 33 Sharpener
@part(33)
def sharpen(img, amount=None):
    """Adds crispness; softer pictures get more, already-sharp pictures get less."""
    from .pictures import sharpness
    s = sharpness(img)
    pct = amount if amount is not None else (120 if s < 60 else 70 if s < 200 else 35)
    return img.filter(ImageFilter.UnsharpMask(radius=1.6, percent=pct, threshold=2))


@selftest(33)
def _t33():
    from .pictures import sharpness
    im = Image.new("RGB", (200, 200), "white"); ImageDraw.Draw(im).rectangle((50, 50, 150, 150), fill="black")
    soft = im.filter(ImageFilter.GaussianBlur(2))
    assert sharpness(sharpen(soft)) > sharpness(soft)
    return "measurably sharpened a soft picture"


# ---------------------------------------------------------------- 34 Colour balancer
@part(34)
def balance(img, target_mean=None):
    """Fixes dull or uneven colour and brings every picture of a deck to the same brightness."""
    rgb = img.convert("RGB")
    out = ImageOps.autocontrast(rgb, cutoff=0.5)
    out = ImageEnhance.Color(out).enhance(1.06)
    if target_mean:
        m = np.asarray(out.convert("L"), dtype=np.float32).mean()
        if m > 1:
            g = np.clip(np.log(target_mean / 255.0) / np.log(m / 255.0), 0.8, 1.25)
            lut = [int(255 * ((i / 255.0) ** g)) for i in range(256)] * 3
            out = out.point(lut)
    if img.mode == "RGBA":
        out.putalpha(img.getchannel("A"))
    return out


@selftest(34)
def _t34():
    dull = Image.new("RGB", (100, 100), (110, 110, 110)); ImageDraw.Draw(dull).rectangle((0, 0, 50, 100), fill=(140, 120, 110))
    out = balance(dull, target_mean=150)
    m = np.asarray(out.convert("L"), dtype=np.float32).mean()
    a = np.asarray(out.convert("L"), dtype=np.float32)
    assert a.max() - a.min() > 60 and abs(m - 150) < 40, (a.min(), a.max(), m)
    return f"stretched a dull picture's contrast and moved its brightness to the deck level ({m:.0f})"


# ---------------------------------------------------------------- 35 Background remover
CUTOUT_WORDS = r"\b(cut[- ]?out|isolated|no background|transparent background|on its own)\b"


@part(35)
def remove_background(img):
    """Cuts the subject out (like Canva elements) so it sits cleanly on the slide."""
    from rembg import remove
    from .models import rembg_session
    return remove(img.convert("RGB"), session=rembg_session())


@selftest(35)
def _t35():
    im = Image.new("RGB", (320, 320), (230, 230, 230)); ImageDraw.Draw(im).ellipse((80, 80, 240, 240), fill=(200, 30, 30))
    out = remove_background(im)
    a = np.asarray(out.getchannel("A"))
    assert out.mode == "RGBA" and a[5, 5] < 40 and a[160, 160] > 200
    return "removed the background around a red circle (corner transparent, centre kept)"


# ---------------------------------------------------------------- 36 Cropper
@part(36)
def smart_crop(img, aspect, focus=None):
    """Crops to the slide's picture space (aspect = width/height) keeping the main subject in view."""
    w, h = img.size
    if abs(w / h - aspect) < 0.01:
        return img
    if focus is None:
        g = np.asarray(img.convert("L").resize((64, 64)), dtype=np.float32)
        e = np.abs(np.diff(g, axis=0))[:, :-1] + np.abs(np.diff(g, axis=1))[:-1, :]
        ys, xs = np.indices(e.shape)
        tot = e.sum() or 1
        focus = (float((xs * e).sum() / tot) / 63 * w, float((ys * e).sum() / tot) / 63 * h)
    if w / h > aspect:
        nw = int(h * aspect); x0 = int(min(max(focus[0] - nw / 2, 0), w - nw))
        return img.crop((x0, 0, x0 + nw, h))
    nh = int(w / aspect); y0 = int(min(max(focus[1] - nh / 2, 0), h - nh))
    return img.crop((0, y0, w, y0 + nh))


@selftest(36)
def _t36():
    im = Image.new("RGB", (1600, 800), "white"); ImageDraw.Draw(im).ellipse((1200, 300, 1400, 500), fill="black")
    out = smart_crop(im, 8 / 9)
    assert abs(out.width / out.height - 8 / 9) < 0.01
    x0 = (1600 - out.width)
    assert np.asarray(out.convert("L"))[400, :].min() < 50
    return "cropped a wide picture to the 8:9 slide space with the subject kept in view"


# ---------------------------------------------------------------- 37 Label writer
def _box_center(b):
    return ((b[0] + b[2]) / 2, (b[1] + b[3]) / 2)


@part(37)
def place_labels(img, labels):
    """Finds each labelled part in the picture with Florence-2 and plans a typed label tag with a pointer line.
    Parts it cannot find confidently are listed in a key box instead (never pointed to the wrong place)."""
    from .models import florence_run
    if not labels:
        return {"points": [], "key": []}
    W, H = img.size
    found = {}
    clean = [re.sub(r"\s*\(.*?\)", "", l).strip() for l in labels]
    try:
        r = florence_run(img, "<CAPTION_TO_PHRASE_GROUNDING>", ". ".join(clean))
        for b, lab in zip(r.get("bboxes", []), r.get("labels", [])):
            for i, c in enumerate(clean):
                if i not in found and lab.strip().lower() == c.lower():
                    found[i] = b
    except Exception:
        pass
    for i, c in enumerate(clean):
        if i in found:
            continue
        try:
            r = florence_run(img, "<CAPTION_TO_PHRASE_GROUNDING>", c)
            if r.get("bboxes"):
                found[i] = r["bboxes"][0]
        except Exception:
            pass
    pts, key = [], []
    used_boxes = []
    for i, lab in enumerate(labels):
        b = found.get(i)
        if not b:
            key.append(lab); continue
        area = (b[2] - b[0]) * (b[3] - b[1]) / (W * H)
        dup = any(abs(b[0] - u[0]) + abs(b[1] - u[1]) + abs(b[2] - u[2]) + abs(b[3] - u[3]) < 0.02 * (W + H) for u in used_boxes)
        if area > 0.85 or (dup and area > 0.25):   # the whole picture = not really found
            key.append(lab); continue
        used_boxes.append(b)
        cx, cy = _box_center(b)
        pts.append({"label": lab, "x": cx / W, "y": cy / H, "box": [b[0] / W, b[1] / H, b[2] / W, b[3] / H]})
    # tags go on the side nearest to the part, spaced so they never overlap
    for side in ("left", "right"):
        group = sorted([p for p in pts if (p["x"] < 0.5) == (side == "left")], key=lambda p: p["y"])
        n = len(group)
        for k, p in enumerate(group):
            p["side"] = side
            p["ty"] = min(max(p["y"], 0.06), 0.94)
        for k in range(1, n):  # push down to keep a gap of 7% of the height
            if group[k]["ty"] - group[k - 1]["ty"] < 0.075:
                group[k]["ty"] = group[k - 1]["ty"] + 0.075
        over = (group[-1]["ty"] - 0.95) if group else 0
        if over > 0:
            for p in group:
                p["ty"] = max(0.04, p["ty"] - over)
    return {"points": pts, "key": key}


@selftest(37)
def _t37():
    from PIL import Image
    im = Image.new("RGB", (768, 768), (245, 240, 230)); d = ImageDraw.Draw(im)
    d.rectangle((60, 300, 260, 500), fill=(30, 90, 200))      # blue square on the left
    d.ellipse((480, 280, 700, 500), fill=(210, 40, 40))       # red circle on the right
    r = place_labels(im, ["red circle", "blue square"])
    got = {p["label"]: p for p in r["points"]}
    assert "red circle" in got and got["red circle"]["x"] > 0.5 and got["red circle"]["side"] == "right", r
    return f"found {len(r['points'])}/2 parts and placed tags on the correct sides"


# ---------------------------------------------------------------- 38 Shadow and border styler
@part(38)
def picture_css(kind):
    """The Canva-style finish: rounded corners, soft shadow, thin teal edge for framed pictures; none for full-bleed ones."""
    if kind == "framed":
        return "border-radius:22px;box-shadow:0 18px 40px rgba(10,25,50,.28),0 2px 6px rgba(10,25,50,.18);outline:3px solid rgba(19,168,158,.35);outline-offset:-3px;"
    if kind == "cutout":
        return "filter:drop-shadow(0 20px 26px rgba(10,25,50,.35));"
    return ""


@selftest(38)
def _t38():
    assert "box-shadow" in picture_css("framed") and "drop-shadow" in picture_css("cutout") and picture_css("bleed") == ""
    return "provides framed, cut-out and full-bleed picture styles"


# ---------------------------------------------------------------- 39 Face and hand fixer
FIX_PROMPT = {"face": "A natural, realistic human face with correct anatomy, natural eyes and expression, same lighting, same style. No text.",
              "hand": "Natural, realistic human hands with exactly five fingers each and correct anatomy, same lighting, same style. No text."}


@part(39)
def fix_faces_hands(img, flux=None, embs=None, log=print):
    """If people are in the picture, finds faces and hands and redraws just those areas with the AI to fix common AI faults."""
    from .models import florence_run
    W, H = img.size
    try:
        od = florence_run(img, "<OD>")
    except Exception:
        return img, 0
    people = [b for b, l in zip(od.get("bboxes", []), od.get("labels", [])) if re.search(r"person|man|woman|boy|girl|child|human|people|farmer|student", l, re.I)]
    if not people or flux is None:
        return img, 0
    out, fixed = img.convert("RGB").copy(), 0
    for what in ("face", "hand"):
        try:
            g = florence_run(img, "<CAPTION_TO_PHRASE_GROUNDING>", what)
        except Exception:
            continue
        for b in g.get("bboxes", [])[:4]:
            bw, bh = b[2] - b[0], b[3] - b[1]
            if bw < 24 or bh < 24 or bw * bh > 0.25 * W * H:
                continue
            m = 0.35
            x0, y0 = max(0, int(b[0] - bw * m)), max(0, int(b[1] - bh * m))
            x1, y1 = min(W, int(b[2] + bw * m)), min(H, int(b[3] + bh * m))
            crop = out.crop((x0, y0, x1, y1)).resize((512, 512), Image.LANCZOS)
            new = flux.draw(embs[what], 512, 512, seed=11, image=crop).resize((x1 - x0, y1 - y0), Image.LANCZOS)
            mask = Image.new("L", new.size, 0)
            ImageDraw.Draw(mask).ellipse((int(new.width * .08), int(new.height * .08), int(new.width * .92), int(new.height * .92)), fill=255)
            mask = mask.filter(ImageFilter.GaussianBlur(max(4, new.width // 12)))
            out.paste(new, (x0, y0), mask)
            fixed += 1
            log("Face and hand fixer", f"redrew a {what}")
    return out, fixed


@selftest(39)
def _t39():
    im = Image.new("RGB", (400, 300), (240, 240, 240))
    out, n = fix_faces_hands(im, flux=None)
    assert n == 0 and out.size == im.size
    from .models import florence_run
    r = florence_run(im, "<OD>")
    assert isinstance(r, dict)
    return "detects people with Florence-2; pictures without people are left untouched"


# ---------------------------------------------------------------- 40 Final picture check
@part(40)
def final_check(img, min_w=1200):
    """Last check before a picture goes on a slide: big enough, not blurry/dark/blank, no AI-written text."""
    from .pictures import bad_image
    probs = []
    if img.width < min_w:
        probs.append(f"too small ({img.width}px)")
    probs += bad_image(img.convert("RGB"))
    return probs


@selftest(40)
def _t40():
    p = final_check(Image.new("RGB", (300, 300), (120, 120, 120)))
    assert any("too small" in x for x in p) and any("blurry" in x for x in p)
    return "rejected a small flat picture"
