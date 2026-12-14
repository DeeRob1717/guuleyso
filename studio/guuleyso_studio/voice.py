"""Team F: Voice (parts 51–60). Narration uses YOUR words: your script lines ('> ...'), or your slide notes read aloud."""
import os, re, subprocess, tempfile
import numpy as np
from .registry import part, selftest
from .util import sh

SR = 24000


# ---------------------------------------------------------------- 51 Narration writer
@part(51)
def narration_for(spec):
    """Turns one slide into spoken sentences. Uses your '>' script lines if you wrote them; otherwise reads your slide words as written.
    Each sentence remembers which bullet it belongs to, so the video can highlight it while it is spoken."""
    out = []
    if spec["layout"] == "title":
        out.append({"text": spec["title"] + ".", "bullet": None})
        if spec.get("subtitle"):
            out.append({"text": spec["subtitle"].rstrip(".") + ".", "bullet": None})
        return out
    if spec["layout"] == "question":
        q = spec["question"]
        qt = re.sub(r"<[^>]+>", " ", q["q"])
        out.append({"text": "Past exam question" + (f", {q['ref']}" if q.get("ref") else "") + ". " + qt, "bullet": None, "phase": "question"})
        if q.get("options"):
            for i, o in enumerate(q["options"]):
                out.append({"text": f"{'ABCDEFG'[i]}: {re.sub(r'<[^>]+>', ' ', o)}.", "bullet": None, "phase": "question"})
            if q.get("answer") in q["options"]:
                out.append({"text": f"The answer is {'ABCDEFG'[q['options'].index(q['answer'])]}: {q['answer']}.", "bullet": None, "phase": "answer"})
            if q.get("why"):
                out.append({"text": re.sub(r"<[^>]+>", " ", q["why"]), "bullet": None, "phase": "answer"})
        elif q.get("answer"):
            out.append({"text": "Model answer: " + q["answer"], "bullet": None, "phase": "answer"})
        return out
    if spec["layout"] == "keywords":
        out.append({"text": "Key exam words for this topic.", "bullet": None})
        for k in spec["keywords"][:15]:
            out.append({"text": f"{k['term']}: {k['meaning']}.", "bullet": None})
        return out
    if spec.get("narration"):
        n = len(spec["notes"])
        for i, line in enumerate(spec["narration"]):
            out.append({"text": line, "bullet": min(i, n - 1) if n else None})
        return out
    out.append({"text": re.sub(r"\s*\(continued\)$", "", spec["title"]) + ".", "bullet": None})
    for i, n in enumerate(spec["notes"]):
        out.append({"text": n, "bullet": i})
    if spec.get("table"):
        rows = spec["table"]
        for r in rows[1:]:
            out.append({"text": "; ".join(f"{h}: {c}" for h, c in zip(rows[0], r)) + ".", "bullet": None})
    return out


@selftest(51)
def _t51():
    n = narration_for({"layout": "notes_left", "title": "Parts", "notes": ["Stage: holds the slide."], "narration": []})
    m = narration_for({"layout": "notes_left", "title": "Parts", "notes": ["a", "b"], "narration": ["My own sentence."]})
    assert n == [{"text": "Parts.", "bullet": None}, {"text": "Stage: holds the slide.", "bullet": 0}] and m[0]["text"] == "My own sentence."
    return "reads your slide words as written, or your own script lines when you give them"


# ---------------------------------------------------------------- 52 Pronunciation dictionary
BUILTIN = [
    (r"CO₂|CO2", "carbon dioxide"), (r"H₂O|H2O", "water"), (r"\bO₂\b|\bO2\b", "oxygen"), (r"µm|μm", " micrometres"),
    (r"(?<=\d)\s?mm\b", " millimetres"), (r"(?<=\d)\s?cm\b", " centimetres"), (r"(?<=\d)\s?km\b", " kilometres"), (r"(?<=\d)\s?kg\b", " kilograms"),
    (r"°C", " degrees Celsius"), (r"%", " percent"), (r"×", " times "), (r"÷", " divided by "), (r"→|➜|->", ", which gives, "),
    (r"\be\.g\.", "for example"), (r"\bi\.e\.", "that is"), (r"\betc\.", "and so on"), (r"\bvs\.?\b", "versus"),
    (r"\bP(\d)\s*Q(\d+)", r"Paper \1, question \2"), (r"\bQ(\d+)", r"question \1"), (r"(\d)\s*–\s*(\d)", r"\1 to \2"),
    (r"\bMRS GREN\b", "Mrs Gren"), (r"\bDNA\b", "D N A"), (r"\bATP\b", "A T P"), (r"\bRNA\b", "R N A"),
]


@part(52)
def speakable(text, user_dict=None):
    """Changes how words are SAID (not shown): CO₂ → 'carbon dioxide', × → 'times'. Your own dictionary in Settings comes first."""
    t = text
    for word, say in (user_dict or {}).items():
        t = re.sub(r"(?<!\w)" + re.escape(word) + r"(?!\w)", say, t)
    for rx, rep in BUILTIN:
        t = re.sub(rx, rep, t)
    t = re.sub(r"[\[\]{}*_#|]", " ", t)
    return re.sub(r"\s+", " ", t).strip()


@selftest(52)
def _t52():
    s = speakable("Total = ×10 × ×40; CO₂ leaves (2019 P2 Q5)", {"Hargeisa": "Har-gay-sa"})
    assert "carbon dioxide" in s and "times" in s and "Paper 2, question 5" in s
    assert speakable("Hargeisa is big", {"Hargeisa": "Har-gay-sa"}) == "Har-gay-sa is big"
    return "says CO₂ as 'carbon dioxide', × as 'times', P2 Q5 as 'Paper 2, question 5', plus your own words"


# ---------------------------------------------------------------- 53 English voice (Kokoro-82M, Apache 2.0)
@part(53)
def tts_english(text, voice="bm_george", speed=0.95):
    """Free natural English voice. British voices: bm_george, bm_lewis, bf_emma, bf_isabella. American: af_heart, am_michael."""
    from .models import kokoro
    lang = "b" if voice.startswith("b") else "a"
    pipe = kokoro(lang)
    chunks = [a for _, _, a in pipe(text, voice=voice, speed=speed)]
    if not chunks:
        return np.zeros(int(SR * 0.3), dtype=np.float32)
    return np.concatenate([np.asarray(c, dtype=np.float32) for c in chunks])


@selftest(53)
def _t53():
    a = tts_english("Respiration releases energy from food in every living cell.")
    sec = len(a) / SR
    assert 2.0 < sec < 8.0 and np.abs(a).max() > 0.05
    return f"spoke a 9-word sentence in a natural British voice ({sec:.1f} s)"


# ---------------------------------------------------------------- 54 Somali voice (Meta MMS, licence CC BY-NC 4.0: only for free, non-commercial videos)
@part(54)
def tts_somali(text, settings):
    """Somali computer voice. Switched OFF unless you allow it in Settings, because its licence forbids use in paid content."""
    if not settings.get("allow_noncommercial_voice"):
        raise PermissionError("Somali voice is off: its licence (CC BY-NC) only allows free, non-commercial videos. Turn it on in Settings if your videos are free.")
    import torch
    from .models import mms_somali
    model, tok = mms_somali()
    with torch.no_grad():
        wav = model(**tok(text, return_tensors="pt")).waveform[0].numpy().astype(np.float32)
    sr = model.config.sampling_rate
    if sr != SR:   # resample to 24 kHz
        x = np.linspace(0, len(wav) - 1, int(len(wav) * SR / sr))
        wav = np.interp(x, np.arange(len(wav)), wav).astype(np.float32)
    return wav


@selftest(54)
def _t54():
    try:
        tts_somali("Nabad", {})
        raise AssertionError("should be blocked")
    except PermissionError:
        pass
    a = tts_somali("Unuggu waa qaybta ugu yar ee nolosha.", {"allow_noncommercial_voice": True})
    assert len(a) / SR > 1.0
    return f"Somali voice works ({len(a)/SR:.1f} s) and stays off unless you allow it"


# ---------------------------------------------------------------- helpers
def write_wav(path, a, sr=SR):
    import soundfile as sf
    sf.write(path, np.clip(a, -1, 1), sr, subtype="PCM_16")


def read_wav(path):
    import soundfile as sf
    a, sr = sf.read(path, dtype="float32", always_2d=False)
    if a.ndim > 1:
        a = a.mean(axis=1)
    if sr != SR:
        x = np.linspace(0, len(a) - 1, int(len(a) * SR / sr))
        a = np.interp(x, np.arange(len(a)), a).astype(np.float32)
    return a


def _ff(a, af):
    with tempfile.TemporaryDirectory() as d:
        i, o = os.path.join(d, "i.wav"), os.path.join(d, "o.wav")
        write_wav(i, a)
        sh(["ffmpeg", "-y", "-loglevel", "error", "-i", i, "-af", af, "-ar", str(SR), "-ac", "1", o])
        return read_wav(o)


# ---------------------------------------------------------------- 55 Noise cleaner
@part(55)
def clean_noise(a):
    """Removes hum and background hiss (most useful for your own recordings)."""
    return _ff(a, "highpass=f=70,lowpass=f=11000,afftdn=nf=-28")


@selftest(55)
def _t55():
    t = np.arange(SR * 2) / SR
    sig = 0.4 * np.sin(2 * np.pi * 220 * t) * (t < 1)
    noisy = (sig + 0.03 * np.random.RandomState(1).randn(len(t))).astype(np.float32)
    out = clean_noise(noisy)
    tail_before, tail_after = np.std(noisy[int(1.3 * SR):]), np.std(out[int(1.3 * SR):int(1.9 * SR)])
    assert tail_after < tail_before * 0.7, (tail_before, tail_after)
    return f"reduced background hiss by {100*(1-tail_after/tail_before):.0f}%"


# ---------------------------------------------------------------- 56 Volume leveller
@part(56)
def level(a, target_lufs=-16):
    """Makes every slide's voice the same loudness (broadcast standard)."""
    return _ff(a, f"loudnorm=I={target_lufs}:TP=-1.5:LRA=11")


@selftest(56)
def _t56():
    t = np.arange(SR * 3) / SR
    quiet = (0.02 * np.sin(2 * np.pi * 200 * t)).astype(np.float32)
    out = level(quiet)
    assert np.sqrt(np.mean(out ** 2)) > 3 * np.sqrt(np.mean(quiet ** 2))
    return "raised a quiet voice to the standard loudness"


# ---------------------------------------------------------------- 57 Silence trimmer
@part(57)
def trim_silence(a, max_pause=0.45, edge=0.08, thresh_db=-42):
    """Cuts silence at the start/end and shortens long pauses to under half a second."""
    win = int(SR * 0.02)
    n = len(a) // win
    if n == 0:
        return a
    rms = np.sqrt(np.mean(a[:n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
    loud = 20 * np.log10(rms) > thresh_db
    if not loud.any():
        return a[:int(SR * 0.2)]
    first, last = np.argmax(loud), n - 1 - np.argmax(loud[::-1])
    out, quiet_run = [], 0
    for i in range(max(0, first - int(edge * SR / win)), min(n, last + int(edge * SR / win) + 1)):
        if loud[i]:
            quiet_run = 0
        else:
            quiet_run += 1
            if quiet_run * win > max_pause * SR:
                continue
        out.append(a[i * win:(i + 1) * win])
    return np.concatenate(out)


@selftest(57)
def _t57():
    t = np.arange(int(SR * 0.5)) / SR
    beep = (0.3 * np.sin(2 * np.pi * 300 * t)).astype(np.float32)
    a = np.concatenate([np.zeros(SR), beep, np.zeros(SR * 2), beep, np.zeros(SR)]).astype(np.float32)
    out = trim_silence(a)
    assert len(out) / SR < 1.7, len(out) / SR
    return f"shortened {len(a)/SR:.1f} s with long silences to {len(out)/SR:.1f} s"


# ---------------------------------------------------------------- 58 Speed controller
@part(58)
def control_speed(a, words, target_wpm=(135, 165)):
    """Keeps a comfortable teaching pace: 135–165 words per minute."""
    sec = len(a) / SR
    wpm = words / (sec / 60) if sec > 0 else 0
    lo, hi = target_wpm
    if lo <= wpm <= hi or words < 4:
        return a, round(wpm)
    factor = min(max((hi if wpm > hi else lo) / wpm, 0.8), 1.25)   # atempo factor: >1 faster
    return _ff(a, f"atempo={factor:.3f}"), round(wpm * factor)


@selftest(58)
def _t58():
    t = np.arange(SR * 10) / SR
    a = (0.2 * np.sin(2 * np.pi * 200 * t)).astype(np.float32)
    out, wpm = control_speed(a, 40)   # 40 words in 10 s = 240 wpm: too fast → slowed
    assert len(out) > len(a) * 1.15 and wpm <= 200
    return f"slowed a 240-words-per-minute reading to about {wpm} wpm"


# ---------------------------------------------------------------- 59 Voice checker
def _wer(ref, hyp):
    r, hy = re.findall(r"[a-z0-9]+", ref.lower()), re.findall(r"[a-z0-9]+", hyp.lower())
    d = np.zeros((len(r) + 1, len(hy) + 1), dtype=int)
    d[:, 0] = range(len(r) + 1); d[0, :] = range(len(hy) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(hy) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != hy[j - 1]))
    return d[len(r), len(hy)] / max(1, len(r))


@part(59)
def check_voice(a, text, listen=True):
    """Catches cut-off, silent, distorted or garbled speech. It listens back with Whisper and compares to your words."""
    probs = []
    sec = len(a) / SR
    words = len(re.findall(r"\w+", text))
    if sec < 0.3 or np.sqrt(np.mean(a ** 2)) < 0.005:
        probs.append("silent")
    if words and not (0.18 * words <= sec <= 1.0 * words + 1.5):
        probs.append(f"length {sec:.1f}s does not fit {words} words")
    if np.mean(np.abs(a) > 0.995) > 0.001:
        probs.append("distorted (clipping)")
    wer = None
    if listen and words >= 3 and not probs:
        from .models import whisper
        segs, _ = whisper().transcribe(a.astype(np.float32), language="en", beam_size=1)
        hyp = " ".join(s.text for s in segs)
        wer = _wer(speakable(text), hyp)
        if wer > 0.35:
            probs.append(f"unclear speech ({int(wer*100)}% of words not recognised)")
    return probs, wer


@selftest(59)
def _t59():
    p, _ = check_voice(np.zeros(SR, dtype=np.float32), "hello there friend", listen=False)
    assert "silent" in p
    a = tts_english("Plants make food by photosynthesis.")
    p2, wer = check_voice(a, "Plants make food by photosynthesis.")
    assert not p2, (p2, wer)
    return f"caught silent audio; a good sentence passed (Whisper heard {100-int(wer*100)}% of words)"


# ---------------------------------------------------------------- 60 Audio joiner
@part(60)
def join_audio(pieces, gap=0.28, slide_gap=0.6):
    """pieces: [(slide_index, sentence_index, audio)] → one track + the exact start/end time of every sentence."""
    out, t, times, last_slide = [], 0.0, [], None
    for si, k, a in pieces:
        if last_slide is not None:
            g = slide_gap if si != last_slide else gap
            out.append(np.zeros(int(SR * g), dtype=np.float32)); t += g
        times.append({"slide": si, "sent": k, "start": round(t, 3), "end": round(t + len(a) / SR, 3)})
        out.append(a.astype(np.float32)); t += len(a) / SR
        last_slide = si
    return (np.concatenate(out) if out else np.zeros(1, dtype=np.float32)), times


@selftest(60)
def _t60():
    one = np.ones(SR, dtype=np.float32) * 0.1
    a, times = join_audio([(0, 0, one), (0, 1, one), (1, 0, one)])
    assert abs(len(a) / SR - (3 + 0.28 + 0.6)) < 0.01 and times[2]["start"] == 2.88
    return "joined 3 sentences with natural pauses and recorded each sentence's timing"
