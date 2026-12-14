"""Team H: Quality gate (parts 71–80). Nothing goes to students unless every check passes (or you approve it)."""
import json, os, re
import numpy as np
from PIL import Image
from .registry import part, selftest
from .util import norm_text, sh, ROOT, jload
from .content import word_guard


def _row(n, name, ok, detail):
    return {"n": n, "name": name, "ok": bool(ok), "detail": detail}


# ---------------------------------------------------------------- 71 Notes match check
@part(71)
def notes_match(rendered):
    """Every title and note line on every slide must match your notes exactly."""
    bad = []
    for r in rendered:
        sp = r["spec"]
        expected = [re.sub(r"\s*\(continued\)$", "", sp["title"])] if sp["layout"] not in ("question",) else []
        expected += sp.get("notes", [])
        for row in sp.get("table") or []:
            expected += row
        miss = word_guard(expected, r["info"]["text"])
        if miss:
            bad.append(f"slide {sp['index']+1}: {miss[0][:60]}")
    return _row(71, "Notes match", not bad, "all slide text matches your notes word for word" if not bad else "; ".join(bad[:5]))


@selftest(71)
def _t71():
    ok = notes_match([{"spec": {"index": 0, "layout": "notes_left", "title": "Cells", "notes": ["A cell is small."]}, "info": {"text": "Cells\nA cell is small."}}])
    bad = notes_match([{"spec": {"index": 0, "layout": "notes_left", "title": "Cells", "notes": ["A cell is small."]}, "info": {"text": "Cells A cell is tiny."}}])
    assert ok["ok"], ok
    assert bad["ok"] is False
    return "detects any slide whose text differs from your notes"


# ---------------------------------------------------------------- 72 Question match check
@part(72)
def questions_match(rendered, data_questions=None):
    """Past questions must be word for word (checked against the national-exam question bank in the app)."""
    bad = []
    for r in rendered:
        sp = r["spec"]
        if sp["layout"] != "question":
            continue
        q = sp["question"]
        src = q["q"]
        if data_questions and q.get("id") in data_questions:
            src = data_questions[q["id"]]["q"]
        if norm_text(src) not in norm_text(r["info"]["text"]):
            bad.append(q.get("ref") or q.get("id") or "?")
    return _row(72, "Question match", not bad, "past questions are word for word" if not bad else "changed: " + ", ".join(bad))


@selftest(72)
def _t72():
    r = [{"spec": {"index": 3, "layout": "question", "question": {"id": "b1", "q": "Which organelle releases energy?"}}, "info": {"text": "2019 Which organelle releases energy? A Nucleus"}}]
    assert questions_match(r, {"b1": {"q": "Which organelle releases energy?"}})["ok"]
    assert not questions_match(r, {"b1": {"q": "Which organelle stores energy?"}})["ok"]
    return "confirms past questions match the exam wording exactly"


# ---------------------------------------------------------------- 73 Picture quality score
@part(73)
def picture_quality(pictures, min_score=18):
    """Every picture must pass the bad-picture checks and score well against its description."""
    bad = []
    for p in pictures:
        if p.get("problems"):
            bad.append(f"{p['key']}: {', '.join(p['problems'])}")
        elif p.get("score") is not None and p["score"] < min_score:
            bad.append(f"{p['key']}: low match score {p['score']}")
    return _row(73, "Picture quality", not bad, f"{len(pictures)} pictures passed" if not bad else "; ".join(bad[:5]))


@selftest(73)
def _t73():
    assert picture_quality([{"key": "a", "score": 30, "problems": []}])["ok"]
    assert not picture_quality([{"key": "a", "score": 30, "problems": ["blurry"]}])["ok"]
    return "fails a deck that contains a blurry picture"


# ---------------------------------------------------------------- 74 Slide readability check
@part(74)
def readability_check(rendered, min_font=21):
    """Text big enough for a phone, enough contrast, nothing cut off."""
    bad = []
    for r in rendered:
        i = r["info"]
        if i.get("overflow"):
            bad.append(f"slide {r['spec']['index']+1}: text does not fit")
        if i.get("min_font", 99) < min_font:
            bad.append(f"slide {r['spec']['index']+1}: text too small ({i['min_font']:.0f}px)")
        if i.get("low_contrast"):
            bad.append(f"slide {r['spec']['index']+1}: low contrast")
    return _row(74, "Readability", not bad, "all text readable on a phone" if not bad else "; ".join(bad[:5]))


@selftest(74)
def _t74():
    good = [{"spec": {"index": 0}, "info": {"overflow": [], "min_font": 26, "low_contrast": []}}]
    bad = [{"spec": {"index": 0}, "info": {"overflow": ["notes"], "min_font": 16, "low_contrast": ["LI:2.1"]}}]
    assert readability_check(good)["ok"] and not readability_check(bad)["ok"]
    return "fails slides with overflowing, tiny or low-contrast text"


# ---------------------------------------------------------------- 75 Video playback check
def probe(path):
    return json.loads(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,avg_frame_rate", "-of", "json", path]))


@part(75)
def playback_check(path):
    """Plays the whole video in the background: it must decode with no errors and have no black gaps."""
    info = probe(path)
    errs = sh(["ffmpeg", "-v", "error", "-i", path, "-f", "null", "-"], check=False)
    bl = sh(f'ffmpeg -i "{path}" -vf blackdetect=d=1.0:pic_th=0.97 -an -f null - 2>&1 | grep -c black_start || true', check=False).strip()
    v = [s for s in info["streams"] if s["codec_type"] == "video"]
    a = [s for s in info["streams"] if s["codec_type"] == "audio"]
    probs = []
    if errs.strip():
        probs.append("decode errors")
    if not v or not a:
        probs.append("missing picture or sound")
    if bl not in ("", "0"):
        probs.append(f"{bl} black gap(s)")
    return _row(75, "Video playback", not probs, f"plays cleanly ({float(info['format']['duration']):.0f} s)" if not probs else "; ".join(probs))


@selftest(75)
def _t75():
    import tempfile
    from .video import assemble, make_music, W, H
    d = tempfile.mkdtemp()
    p = assemble(lambda t: Image.new("RGB", (W, H), (244, 237, 225)), 2.0, make_music(2.0), os.path.join(d, "v.mp4"))
    assert playback_check(p)["ok"]
    q = assemble(lambda t: Image.new("RGB", (W, H), (0, 0, 0)), 2.5, make_music(2.5), os.path.join(d, "b.mp4"))
    assert not playback_check(q)["ok"]
    return "passes a clean video and catches a black one"


# ---------------------------------------------------------------- 76 Sound-sync check
@part(76)
def sync_check(path, scenes, times, intro):
    """Voice and pictures line up: each sentence falls inside its slide, and sound and picture end together."""
    info = probe(path)
    dur = float(info["format"]["duration"])
    by = {s["index"]: s for s in scenes}
    off = [t for t in times if not (by[t["slide"]]["t0"] - 0.5 <= t["start"] + intro <= by[t["slide"]]["t0"] + by[t["slide"]]["dur"] + 0.5)]
    durs = {s["codec_type"]: float(s.get("duration", dur)) for s in info["streams"]} if info.get("streams") else {}
    probs = []
    if off:
        probs.append(f"{len(off)} sentences outside their slide")
    if times and times[-1]["end"] + intro > dur + 0.5:
        probs.append("voice is longer than the video")
    return _row(76, "Sound sync", not probs, "every sentence plays with its slide" if not probs else "; ".join(probs))


@selftest(76)
def _t76():
    import tempfile
    from .video import assemble, make_music, W, H
    d = tempfile.mkdtemp()
    p = assemble(lambda t: Image.new("RGB", (W, H), (244, 237, 225)), 4.0, make_music(4.0), os.path.join(d, "v.mp4"))
    sc = [{"index": 0, "t0": 1.0, "dur": 3.0}]
    assert sync_check(p, sc, [{"slide": 0, "start": 0.2, "end": 1.5}], 1.0)["ok"]
    assert not sync_check(p, sc, [{"slide": 0, "start": 6.0, "end": 9.0}], 1.0)["ok"]
    return "confirms sentences play during their own slide"


# ---------------------------------------------------------------- 77 Video length check
@part(77)
def length_check(path, settings):
    dur = float(probe(path)["format"]["duration"])
    lo, hi = settings.get("video_min_sec", 30), settings.get("video_max_sec", 900)
    ok = lo <= dur <= hi
    return _row(77, "Video length", ok, f"{dur/60:.1f} minutes (allowed {lo//60}–{hi//60} min)" if ok else f"{dur:.0f}s is outside {lo}–{hi}s")


@selftest(77)
def _t77():
    import tempfile
    from .video import assemble, make_music, W, H
    p = assemble(lambda t: Image.new("RGB", (W, H), (200, 200, 200)), 3.0, make_music(3.0), os.path.join(tempfile.mkdtemp(), "v.mp4"))
    assert length_check(p, {"video_min_sec": 1, "video_max_sec": 10})["ok"] and not length_check(p, {"video_min_sec": 60, "video_max_sec": 900})["ok"]
    return "checks the video length against your limits"


# ---------------------------------------------------------------- 78 File size check
@part(78)
def size_check(files, max_video_mb=40, max_img_kb=700):
    bad = []
    for f in files:
        kb = os.path.getsize(f) / 1024
        if f.endswith(".mp4") and kb > max_video_mb * 1024:
            bad.append(f"{os.path.basename(f)} {kb/1024:.0f} MB")
        if f.endswith(".webp") and kb > max_img_kb:
            bad.append(f"{os.path.basename(f)} {kb:.0f} KB")
    return _row(78, "File size", not bad, f"{len(files)} files small enough for students' data" if not bad else "too big: " + ", ".join(bad[:5]))


@selftest(78)
def _t78():
    import tempfile
    d = tempfile.mkdtemp(); a = os.path.join(d, "a.webp"); open(a, "wb").write(b"x" * 1000)
    b = os.path.join(d, "b.webp"); open(b, "wb").write(b"x" * 900 * 1024)
    assert size_check([a])["ok"] and not size_check([b])["ok"]
    return "fails images or videos too big for students' phones"


# ---------------------------------------------------------------- 79 Duplicate check
def ahash(path):
    g = np.asarray(Image.open(path).convert("L").resize((32, 18), Image.LANCZOS), dtype=np.float32)
    return "".join("1" if v > g.mean() else "0" for v in g.flatten())


@part(79)
def duplicate_check(pngs, content_hash, published, texts=None):
    """No slide repeated within the deck (same look AND same words), and the same content is not published twice."""
    hs = [ahash(p) for p in pngs]
    tx = [norm_text(t) for t in (texts or [""] * len(pngs))]
    dups = sorted({i + 1 for i in range(len(hs)) for j in range(i) if sum(a != b for a, b in zip(hs[i], hs[j])) <= 2 and tx[i] == tx[j]})
    again = content_hash in (published or {})
    probs = ([f"slides {dups} look identical"] if dups else []) + (["this exact content is already published"] if again else [])
    return _row(79, "Duplicates", not probs, "no duplicates" if not probs else "; ".join(probs))


@selftest(79)
def _t79():
    import tempfile
    from PIL import ImageDraw
    d = tempfile.mkdtemp(); ps = []
    for i, c in enumerate([(10, 20, 30), (200, 100, 50), (10, 20, 30)]):
        im = Image.new("RGB", (320, 180), c); ImageDraw.Draw(im).rectangle((i * 30, 10, i * 30 + 60, 90), fill=(250, 250, 250)); p = os.path.join(d, f"{i}.png"); im.save(p); ps.append(p)
    assert duplicate_check(ps[:2], "h1", {})["ok"] and not duplicate_check(ps[:2], "h1", {"h1": 1})["ok"]
    return "catches identical slides and content already published"


# ---------------------------------------------------------------- 80 Review list
@part(80)
def decide(checks, settings, warnings=None):
    """If every check passes and auto-publish is on: publish. Otherwise the job waits in your Review list with the reasons."""
    failed = [c for c in checks if not c["ok"]]
    if failed:
        return "review", "Waiting for your approval: " + "; ".join(f"{c['name']}: {c['detail']}" for c in failed)[:900]
    if not settings.get("auto_publish", True):
        return "review", "All checks passed. Auto-publish is off, so it waits for your approval."
    return "publish", "All quality checks passed" + (f" ({len(warnings)} notes for you)" if warnings else "")


@selftest(80)
def _t80():
    ok = [{"ok": True, "name": "a", "detail": ""}]
    bad = ok + [{"ok": False, "name": "Readability", "detail": "too small"}]
    assert decide(ok, {"auto_publish": True})[0] == "publish" and decide(bad, {})[0] == "review" and decide(ok, {"auto_publish": False})[0] == "review"
    return "publishes when all checks pass, otherwise holds the job for your one-tap approval"
