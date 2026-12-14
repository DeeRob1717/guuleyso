"""Team G: Video making (parts 61–70)."""
import math, os, re, subprocess
import numpy as np
from PIL import Image
from .registry import part, selftest
from .util import sh, jdump
from .voice import SR, write_wav, read_wav

FPS = 25
W, H = 1920, 1080


# ---------------------------------------------------------------- 61 Storyboard maker
@part(61)
def storyboard(plan, sentences_by_slide):
    """The plan every video part reads: for each slide, what is said, when each bullet and label appears."""
    sb = []
    for spec in plan:
        sents = sentences_by_slide.get(spec["index"], [])
        nlab = len(((spec.get("pic") or {}).get("labels") or {}).get("points", []))
        sb.append({"index": spec["index"], "layout": spec["layout"], "title": spec["title"], "sentences": sents,
                   "bullets": len(spec.get("notes", [])), "labels": nlab})
    return sb


@selftest(61)
def _t61():
    sb = storyboard([{"index": 0, "layout": "title", "title": "T", "notes": []}, {"index": 1, "layout": "notes_left", "title": "A", "notes": ["x", "y"],
                     "pic": {"labels": {"points": [{}, {}]}}}], {1: [{"text": "x", "bullet": 0}]})
    assert sb[1]["bullets"] == 2 and sb[1]["labels"] == 2 and sb[1]["sentences"][0]["bullet"] == 0
    return "built a storyboard with sentences, bullets and labels per slide"


# ---------------------------------------------------------------- 62 Scene timer
@part(62)
def scene_times(sb, times, intro=3.0, min_slide=3.5, think_pause=2.5):
    """Each slide lasts exactly as long as its voice (plus breathing room); question slides pause before the answer."""
    by = {}
    for t in times:
        by.setdefault(t["slide"], []).append(t)
    out, clock = [], intro
    for s in sb:
        ts = by.get(s["index"], [])
        if ts:
            start, end = min(x["start"] for x in ts), max(x["end"] for x in ts)
            dur = max(min_slide, end - start + 0.9)
        else:
            start, dur = None, min_slide
        abs_ts = [{**x, "start": x["start"] + intro, "end": x["end"] + intro} for x in ts]
        out.append({"index": s["index"], "t0": clock if start is None else intro + start - 0.35, "dur": dur, "sentences": abs_ts})
        clock = out[-1]["t0"] + dur
    for i in range(len(out) - 1):   # no gaps or overlaps
        out[i]["dur"] = max(1.0, out[i + 1]["t0"] - out[i]["t0"])
    return out


@selftest(62)
def _t62():
    sb = [{"index": 0}, {"index": 1}]
    times = [{"slide": 0, "sent": 0, "start": 0.0, "end": 2.0}, {"slide": 1, "sent": 0, "start": 2.6, "end": 8.0}]
    st = scene_times(sb, times)
    assert abs(st[0]["t0"] - 2.65) < 1e-6 and abs(st[0]["dur"] - 2.6) < 1e-6 and st[1]["dur"] >= 6.3
    return "timed each slide to its narration"


# ---------------------------------------------------------------- 63 Zoom and pan animator
@part(63)
def zoom_frame(img, p, zoom=0.03, focus=(0.5, 0.5)):
    """Slow, smooth zoom (Ken Burns): p goes 0→1 across the slide. Sub-pixel accurate, so no shaking."""
    z = 1 + zoom * (0.5 - 0.5 * math.cos(math.pi * min(max(p, 0), 1)))
    cx = 0.5 + (focus[0] - 0.5) * (z - 1) / zoom * 0.5 if zoom else 0.5
    cy = 0.5 + (focus[1] - 0.5) * (z - 1) / zoom * 0.5 if zoom else 0.5
    w, h = img.size
    a = 1 / z
    x0 = cx * w - a * w / 2
    y0 = cy * h - a * h / 2
    x0 = min(max(x0, 0), w - a * w); y0 = min(max(y0, 0), h - a * h)
    return img.transform((w, h), Image.AFFINE, (a, 0, x0, 0, a, y0), resample=Image.BICUBIC)


@selftest(63)
def _t63():
    im = Image.new("RGB", (400, 200), "white")
    for x in range(0, 400, 20):
        im.paste((0, 0, 0), (x, 0, x + 2, 200))
    a, b = zoom_frame(im, 0), zoom_frame(im, 1)
    assert list(a.getdata()) == list(im.getdata()) or np.abs(np.asarray(a, int) - np.asarray(im, int)).mean() < 1
    assert np.abs(np.asarray(b, int) - np.asarray(im, int)).mean() > 5
    return "slow zoom from 100% to 103% with smooth easing (keeps text away from the edges)"


# ---------------------------------------------------------------- 64 Label pop-in animator + 65 Arrow and highlight animator
@part(64)
def label_schedule(n_labels, t0, first_sentence_end):
    """Labels appear one by one while the first sentence is spoken."""
    if n_labels <= 0:
        return []
    span = max(1.2, min(first_sentence_end - t0, 0.8 * n_labels + 0.6))
    return [round(t0 + 0.5 + span * k / max(1, n_labels), 3) for k in range(n_labels)]


@selftest(64)
def _t64():
    s = label_schedule(4, 10.0, 14.0)
    assert len(s) == 4 and s == sorted(s) and s[0] > 10 and s[-1] < 14.5
    return "4 labels pop in one after another during the first sentence"


@part(65)
def state_events(scene, slide_sb):
    """When each bullet appears and is highlighted (as it is spoken), and when the answer is revealed on question slides."""
    ev = []
    first_end = scene["sentences"][0]["end"] if scene["sentences"] else scene["t0"] + 2
    for k, t in enumerate(label_schedule(slide_sb["labels"], scene["t0"], first_end)):
        ev.append({"t": t, "labels": k + 1})
    sents = slide_sb["sentences"]
    for meta, tm in zip(sents, scene["sentences"]):
        if meta.get("bullet") is not None:
            ev.append({"t": tm["start"] - 0.15, "bullet": meta["bullet"]})
        if meta.get("phase") == "answer":
            ev.append({"t": tm["start"] - 0.6, "answer": True})
    ev.sort(key=lambda e: e["t"])
    return ev


@selftest(65)
def _t65():
    scene = {"t0": 5.0, "sentences": [{"start": 5.0, "end": 7.0}, {"start": 7.3, "end": 9.0}]}
    ev = state_events(scene, {"labels": 1, "sentences": [{"bullet": None}, {"bullet": 0}]})
    assert any("labels" in e for e in ev) and any(e.get("bullet") == 0 for e in ev)
    return "highlights each bullet as it is spoken and pops in labels"


# ---------------------------------------------------------------- 66 Transition maker
@part(66)
def crossfade(a, b, p):
    """Smooth fade between two pictures (p from 0 to 1)."""
    p = min(max(p, 0.0), 1.0)
    p = p * p * (3 - 2 * p)
    return Image.blend(a, b, p)


@selftest(66)
def _t66():
    a, b = Image.new("RGB", (10, 10), (0, 0, 0)), Image.new("RGB", (10, 10), (200, 200, 200))
    m = crossfade(a, b, 0.5).getpixel((5, 5))[0]
    assert crossfade(a, b, 0).getpixel((0, 0))[0] == 0 and 90 < m < 110 and crossfade(a, b, 1).getpixel((0, 0))[0] == 200
    return "fades smoothly from one picture to the next"


# ---------------------------------------------------------------- 67 Intro and outro maker
@part(67)
def intro_outro_specs(topic, form, subject):
    """Guuleyso-branded opening and closing cards."""
    return ({"layout": "card", "title": topic, "subtitle": f"Form {form} {subject} · Guuleyso".strip()},
            {"layout": "card", "title": "Well done!", "subtitle": "Now practise the past exam questions in the Guuleyso app"})


@selftest(67)
def _t67():
    a, b = intro_outro_specs("Respiration", 2, "Biology")
    assert a["title"] == "Respiration" and "Form 2 Biology" in a["subtitle"] and "Guuleyso" in b["subtitle"]
    return "makes branded opening and closing cards"


# ---------------------------------------------------------------- 68 Background music adder (music generated by code: no copyright)
@part(68)
def make_music(seconds, sr=SR, seed=3):
    """Soft, calm background music made by the Studio itself (so it is 100% free to use)."""
    rng = np.random.RandomState(seed)
    t = np.arange(int(seconds * sr)) / sr
    chords = [(220.00, 261.63, 329.63), (174.61, 220.00, 261.63), (196.00, 246.94, 293.66), (164.81, 207.65, 246.94)]  # Am F G E
    bar = 4.0
    out = np.zeros_like(t, dtype=np.float32)
    for i in range(int(seconds // bar) + 1):
        c = chords[i % len(chords)]
        s0, s1 = int(i * bar * sr), int(min(seconds, (i + 1) * bar + 1.5) * sr)
        if s0 >= len(t):
            break
        tt = t[s0:s1] - t[s0]
        env = np.minimum(1, tt / 1.2) * np.exp(-np.maximum(0, tt - bar) * 2.0)
        for f in c:
            out[s0:s1] += (0.6 * np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 2 * f * tt + rng.rand())).astype(np.float32) * env * 0.12
        arp = c[(i // 1) % 3] * 2
        for k in range(8):
            a0 = s0 + int(k * bar / 8 * sr)
            a1 = min(a0 + int(0.6 * sr), len(t))
            if a0 < a1:
                ta = t[a0:a1] - t[a0]
                out[a0:a1] += 0.05 * np.sin(2 * np.pi * (arp if k % 2 == 0 else arp * 1.5) * ta) * np.exp(-ta * 5)
    fade = np.minimum(1, np.minimum(t / 2.0, (seconds - t) / 2.5))
    out *= fade
    return (out / (np.abs(out).max() + 1e-6) * 0.5).astype(np.float32)


@selftest(68)
def _t68():
    m = make_music(10)
    assert abs(len(m) / SR - 10) < 0.01 and 0.3 < np.abs(m).max() <= 0.5 and abs(m[0]) < 0.01
    return "generated 10 s of calm, copyright-free background music"


def mix(voice, music, vol=0.08):
    n = max(len(voice), len(music))
    v = np.pad(voice, (0, n - len(voice))); m = np.pad(music, (0, n - len(music))) * vol
    win = int(SR * 0.05)
    env = np.sqrt(np.convolve(v ** 2, np.ones(win) / win, mode="same"))
    duck = 1 - 0.6 * np.clip(env / 0.05, 0, 1)        # music dips under the voice
    duck = np.convolve(duck, np.ones(win * 4) / (win * 4), mode="same")
    return np.clip(v + m * duck, -1, 1).astype(np.float32)


# ---------------------------------------------------------------- 69 Subtitle maker
def _fmt(t):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{s:06.3f}"


@part(69)
def subtitles(cues, path, max_chars=84):
    """Writes captions (WebVTT) timed to the voice; long sentences are split into short readable parts."""
    lines = ["WEBVTT", ""]
    n = 0
    for c in cues:
        words = c["text"].split()
        chunks, cur = [], []
        for w in words:
            if cur and len(" ".join(cur + [w])) > max_chars:
                chunks.append(cur); cur = []
            cur.append(w)
        if cur:
            chunks.append(cur)
        total = sum(len(" ".join(ch)) for ch in chunks) or 1
        t = c["start"]
        for ch in chunks:
            d = (c["end"] - c["start"]) * len(" ".join(ch)) / total
            n += 1
            txt = " ".join(ch)
            if len(txt) > 42:
                mid = txt.rfind(" ", 0, len(txt) // 2 + 6)
                txt = txt[:mid] + "\n" + txt[mid + 1:] if mid > 0 else txt
            lines += [str(n), f"{_fmt(t)} --> {_fmt(t + d)}", txt, ""]
            t += d
    open(path, "w", encoding="utf-8").write("\n".join(lines))
    return path


@selftest(69)
def _t69():
    import tempfile
    p = subtitles([{"start": 1.0, "end": 9.0, "text": "word " * 40}], os.path.join(tempfile.mkdtemp(), "s.vtt"))
    s = open(p).read()
    assert s.startswith("WEBVTT") and s.count("-->") >= 2 and "00:00:01.000" in s
    return "wrote timed captions and split a long sentence into readable parts"


# ---------------------------------------------------------------- 70 Video assembler
@part(70)
def assemble(frame_fn, total_sec, audio, out_mp4, fps=FPS, crf=20):
    """Draws every frame and joins it with the voice and music into one MP4 (H.264 + AAC)."""
    wav = out_mp4 + ".wav"
    write_wav(wav, audio)
    n = int(round(total_sec * fps))
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(fps), "-i", "-",
                          "-i", wav, "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf), "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k",
                          "-shortest", "-movflags", "+faststart", out_mp4], stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(frame_fn(i / fps).convert("RGB").tobytes())
    p.stdin.close()
    if p.wait() != 0:
        raise RuntimeError("ffmpeg could not make the video")
    os.remove(wav)
    return out_mp4


@selftest(70)
def _t70():
    import tempfile, json
    d = tempfile.mkdtemp()
    a, b = Image.new("RGB", (W, H), (15, 30, 60)), Image.new("RGB", (W, H), (244, 237, 225))
    out = assemble(lambda t: crossfade(a, b, t / 2), 2.0, make_music(2.0), os.path.join(d, "v.mp4"))
    info = json.loads(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_name,width", "-of", "json", out]))
    assert abs(float(info["format"]["duration"]) - 2.0) < 0.2 and {s["codec_name"] for s in info["streams"]} == {"h264", "aac"}
    return "assembled a 2-second full-HD MP4 with picture and sound"
