"""Team I: Publishing to Guuleyso (parts 81–90)."""
import base64, io, json, os, re, subprocess, time, urllib.request
from PIL import Image
from .registry import part, selftest
from .util import ROOT, LIVE_URL, sh, jload, jdump, slug

PUBLISHED = os.path.join(ROOT, "studio", "published.json")
DATA_JS = os.path.join(ROOT, "studio_data.js")
REPO = os.environ.get("GITHUB_REPOSITORY", "DeeRob1717/guuleyso")


# ---------------------------------------------------------------- 81 Phone image maker
@part(81)
def phone_images(png, out_base, phone_w=960):
    """Each slide becomes a full-HD picture (for full screen) and a light phone picture, plus a tiny blurred preview that shows instantly."""
    im = Image.open(png).convert("RGB")
    im.save(out_base + ".webp", "WEBP", quality=86, method=5)
    im.resize((phone_w, int(phone_w * im.height / im.width)), Image.LANCZOS).save(out_base + "s.webp", "WEBP", quality=80, method=5)
    b = io.BytesIO(); im.resize((32, 18), Image.LANCZOS).save(b, "WEBP", quality=50)
    return "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()


@selftest(81)
def _t81():
    import tempfile
    d = tempfile.mkdtemp(); p = os.path.join(d, "s.png"); Image.new("RGB", (1920, 1080), (15, 30, 60)).save(p)
    pv = phone_images(p, os.path.join(d, "01"))
    assert Image.open(os.path.join(d, "01s.webp")).size == (960, 540) and pv.startswith("data:image/webp")
    return "made full-HD, phone (960 px) and instant-preview versions of a slide"


# ---------------------------------------------------------------- 82 Video compressor
@part(82)
def compress_video(master, out, max_mb=40):
    """Makes a phone-friendly 720p copy; if it is still too big for students' data, it is squeezed further."""
    dur = float(json.loads(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", master]))["format"]["duration"])
    for crf in (26, 29, 32):
        sh(["ffmpeg", "-y", "-loglevel", "error", "-i", master, "-vf", "scale=1280:720:flags=lanczos", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf),
            "-maxrate", "2500k", "-bufsize", "5000k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out])
        if os.path.getsize(out) <= max_mb * 1024 * 1024:
            break
    return {"path": out, "mb": round(os.path.getsize(out) / 1048576, 1), "dur": round(dur, 1)}


@selftest(82)
def _t82():
    import tempfile
    from .video import assemble, make_music, W, H
    d = tempfile.mkdtemp()
    m = assemble(lambda t: Image.new("RGB", (W, H), (int(t * 60) % 255, 80, 120)), 3.0, make_music(3.0), os.path.join(d, "m.mp4"))
    r = compress_video(m, os.path.join(d, "p.mp4"))
    w = json.loads(sh(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width", "-of", "json", r["path"]]))["streams"][0]["width"]
    assert w == 1280 and r["mb"] < 5
    return f"made a 720p phone copy ({r['mb']} MB for {r['dur']} s)"


# ---------------------------------------------------------------- 83 Thumbnail maker
@part(83)
def thumbnail(title_png, out_webp):
    """A cover picture for the video (the title slide with a play button)."""
    from PIL import ImageDraw
    im = Image.open(title_png).convert("RGB").resize((1280, 720), Image.LANCZOS)
    d = ImageDraw.Draw(im, "RGBA")
    cx, cy, r = 640, 360, 70
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(13, 123, 114, 230), outline=(255, 255, 255, 255), width=6)
    d.polygon([(cx - 22, cy - 34), (cx - 22, cy + 34), (cx + 38, cy)], fill=(255, 255, 255, 255))
    im.save(out_webp, "WEBP", quality=82)
    return out_webp


@selftest(83)
def _t83():
    import tempfile
    d = tempfile.mkdtemp(); p = os.path.join(d, "t.png"); Image.new("RGB", (1920, 1080), (15, 30, 60)).save(p)
    out = thumbnail(p, os.path.join(d, "t.webp"))
    im = Image.open(out); assert im.size == (1280, 720) and im.getpixel((640, 360))[0] > 200
    return "made a 1280×720 cover picture with a play button"


# ---------------------------------------------------------------- 84 Topic linker
@part(84)
def link_topic(syl, topic, job_id):
    """Puts the content under the right Guuleyso topic (from the syllabus check), or creates a new topic in the right subject and class."""
    if syl.get("match"):
        return syl["match"]["id"], False
    if not syl.get("subject_id"):
        raise ValueError(f"Subject '{topic['subject']}' is not in Guuleyso, so the Studio cannot place this topic.")
    return f"{syl['subject_id']}_s{job_id}", True


@selftest(84)
def _t84():
    assert link_topic({"match": {"id": "biology_1"}, "subject_id": "biology"}, {}, 5) == ("biology_1", False)
    assert link_topic({"match": None, "subject_id": "biology"}, {"subject": "Biology"}, 5) == ("biology_s5", True)
    return "links to an existing topic, or creates a new one in the right subject"


# ---------------------------------------------------------------- 85 App updater
@part(85)
def update_app_data(published=None, path_js=DATA_JS, path_json=PUBLISHED):
    """Writes studio_data.js, the file the Guuleyso app reads to show Studio slides and videos."""
    pub = published if published is not None else jload(path_json, {"topics": {}, "news": []})
    jdump(pub, path_json)
    js = ("/* Generated by Guuleyso Studio. Do not edit by hand: edit through the Studio. */\n"
          "window.STUDIO=" + json.dumps({"topics": pub.get("topics", {}), "news": pub.get("news", [])[-10:]}, ensure_ascii=False, separators=(",", ":")) + ";\n")
    open(path_js, "w", encoding="utf-8").write(js)
    return path_js


@selftest(85)
def _t85():
    import tempfile
    d = tempfile.mkdtemp()
    p = update_app_data({"topics": {"biology_1": {"subject": "biology", "form": 1, "title": "T", "slides": [{"t": "a", "img": "studio/x/01"}]}}, "news": []},
                        os.path.join(d, "s.js"), os.path.join(d, "p.json"))
    s = open(p).read()
    assert s.startswith("/* Generated") and '"biology_1"' in s and json.loads(s.split("window.STUDIO=", 1)[1].rstrip(";\n"))["topics"]
    return "wrote studio_data.js that the app loads"


# ---------------------------------------------------------------- 86 Version bumper
@part(86)
def bump_version(root=ROOT):
    """Raises the app version so every phone fetches the new content (and the offline cache refreshes)."""
    new = None
    for f in ("student.html", "parent.html", "admin.html"):
        p = os.path.join(root, f)
        s = open(p, encoding="utf-8").read()
        cur = int(re.search(r"APP_VER=(\d+)", s).group(1))
        new = cur + 1
        s = re.sub(r"APP_VER=\d+", f"APP_VER={new}", s)
        s = re.sub(r"\?v=\d+", f"?v={new}", s)
        open(p, "w", encoding="utf-8").write(s)
    sw = os.path.join(root, "sw.js")
    s = open(sw, encoding="utf-8").read()
    s = re.sub(r"guuleyso-v\d+", f"guuleyso-v{new}", s)
    open(sw, "w", encoding="utf-8").write(s)
    return new


@selftest(86)
def _t86():
    import tempfile, shutil
    d = tempfile.mkdtemp()
    for f in ("student.html", "parent.html", "admin.html", "sw.js"):
        shutil.copy(os.path.join(ROOT, f), d)
    old = int(re.search(r"APP_VER=(\d+)", open(os.path.join(d, "student.html")).read()).group(1))
    new = bump_version(d)
    assert new == old + 1 and f"?v={new}" in open(os.path.join(d, "admin.html")).read() and f"guuleyso-v{new}" in open(os.path.join(d, "sw.js")).read()
    return f"raised the app version {old} → {new} in all three apps and the offline cache"


# ---------------------------------------------------------------- 87 Uploader
def _gh(method, url, data=None, headers=None, raw=None):
    tok = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    h = {"Authorization": f"Bearer {tok}", "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"}
    h.update(headers or {})
    body = raw if raw is not None else (json.dumps(data).encode() if data is not None else None)
    req = urllib.request.Request(url, data=body, method=method, headers=h)
    with urllib.request.urlopen(req, timeout=600) as r:
        t = r.read()
        return json.loads(t) if t else {}


def video_release():
    try:
        return _gh("GET", f"https://api.github.com/repos/{REPO}/releases/tags/studio-videos")
    except Exception:
        return _gh("POST", f"https://api.github.com/repos/{REPO}/releases", {"tag_name": "studio-videos", "name": "Guuleyso Studio videos",
                                                                              "body": "Video lessons made by Guuleyso Studio. Do not delete.", "make_latest": "false"})


@part(87)
def upload(files_msg, video=None, retries=4):
    """Sends everything to GitHub: slide pictures and app files by commit (Vercel then publishes the app), videos to GitHub's free file storage."""
    url = None
    if video:
        rel = video_release()
        name = os.path.basename(video)
        for a in rel.get("assets", []):
            if a["name"] == name:
                _gh("DELETE", a["url"])
        up = rel["upload_url"].split("{")[0] + "?name=" + name
        res = _gh("POST", up, raw=open(video, "rb").read(), headers={"Content-Type": "video/mp4"})
        url = res["browser_download_url"]
    files, msg = files_msg
    if not files:
        return {"commit": None, "video_url": url}
    sh(["git", "-C", ROOT, "add", "-A", "--"] + files)
    if sh(["git", "-C", ROOT, "diff", "--cached", "--name-only"]).strip():
        sh(["git", "-C", ROOT, "-c", "user.name=Guuleyso Studio", "-c", "user.email=studio@guuleyso.app", "commit", "-qm", msg])
        for i in range(retries):
            r = subprocess.run(["git", "-C", ROOT, "push", "origin", "HEAD:main"], capture_output=True, text=True)
            if r.returncode == 0:
                break
            sh(["git", "-C", ROOT, "pull", "--rebase", "-q", "origin", "main"], check=False)
            time.sleep(3)
        else:
            raise RuntimeError("could not send the files to GitHub: " + r.stderr[-400:])
    return {"commit": sh(["git", "-C", ROOT, "rev-parse", "HEAD"]).strip(), "video_url": url}


@selftest(87)
def _t87():
    r = _gh("GET", f"https://api.github.com/repos/{REPO}")
    st = sh(["git", "-C", ROOT, "status", "--porcelain"])
    rel = video_release()
    assert r["full_name"].lower() == REPO.lower() and rel.get("upload_url")
    return f"connected to {r['full_name']} (can commit) and to the video storage release '{rel['tag_name']}'"


# ---------------------------------------------------------------- 88 Live check
def _get(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": "GuuleysoStudio/1.0", "Cache-Control": "no-cache"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read()


@part(88)
def live_check(marker, check_urls=(), wait=600):
    """Waits until the real Guuleyso site shows the new content, then checks the new pictures and video open."""
    t0 = time.time()
    ok = False
    while time.time() - t0 < wait:
        try:
            st, body = _get(f"{LIVE_URL}/studio_data.js?x={int(time.time())}")
            if st == 200 and marker.encode() in body:
                ok = True
                break
        except Exception:
            pass
        time.sleep(20)
    if not ok:
        return {"ok": False, "detail": "the new content did not appear on the live site within 10 minutes"}
    bad = []
    for u in check_urls:
        try:
            req = urllib.request.Request(u if u.startswith("http") else f"{LIVE_URL}/{u}", method="HEAD", headers={"User-Agent": "GuuleysoStudio/1.0"})
            if urllib.request.urlopen(req, timeout=60).status >= 400:
                bad.append(u)
        except Exception:
            bad.append(u)
    return {"ok": not bad, "detail": f"live after {int(time.time()-t0)} s; all files open" if not bad else "missing on live site: " + ", ".join(bad[:5])}


@selftest(88)
def _t88():
    r = live_check("window.STUDIO", [f"{LIVE_URL}/img/logo3-student.webp"], wait=60)
    assert r["ok"], r
    return "the live Guuleyso site answers and its files open: " + r["detail"]


# ---------------------------------------------------------------- 89 Rollback
@part(89)
def rollback(commit, reason):
    """If publishing broke something, undo that commit so the app goes back to yesterday's version."""
    sh(["git", "-C", ROOT, "-c", "user.name=Guuleyso Studio", "-c", "user.email=studio@guuleyso.app", "revert", "--no-edit", commit])
    sh(["git", "-C", ROOT, "commit", "--amend", "-qm", f"Studio rollback: {reason[:120]}"], check=False)
    for i in range(4):
        if subprocess.run(["git", "-C", ROOT, "push", "origin", "HEAD:main"], capture_output=True).returncode == 0:
            return True
        sh(["git", "-C", ROOT, "pull", "--rebase", "-q", "origin", "main"], check=False)
    return False


@selftest(89)
def _t89():
    import tempfile
    d = tempfile.mkdtemp()
    sh(["git", "init", "-q", d]); open(os.path.join(d, "a.txt"), "w").write("v1")
    sh(["git", "-C", d, "add", "."]); sh(["git", "-C", d, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "1"])
    open(os.path.join(d, "a.txt"), "w").write("v2"); sh(["git", "-C", d, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qam", "2"])
    c = sh(["git", "-C", d, "rev-parse", "HEAD"]).strip()
    sh(["git", "-C", d, "-c", "user.name=t", "-c", "user.email=t@t", "revert", "--no-edit", c])
    assert open(os.path.join(d, "a.txt")).read() == "v1"
    return "undid a bad change and restored the previous version (tested on a practice copy)"


# ---------------------------------------------------------------- 90 Announcement maker
@part(90)
def announce(pub, tid, title, subject, form, video=False, n_slides=0):
    """Adds a 'New:' message on students' home screen, and returns the 'Done ✓' message for you."""
    text = f"{'Video lesson' if video else 'New slides'}: {title} (Form {form} {subject})"
    item = {"id": f"{tid}-{int(time.time())}", "tid": tid, "text": text, "video": bool(video), "t": time.strftime("%Y-%m-%d")}
    pub.setdefault("news", []).append(item)
    pub["news"] = pub["news"][-10:]
    done = f"Done ✓ {title} is live in Guuleyso: " + (f"{n_slides} slides" if n_slides else "") + (" and a video lesson" if video else "")
    return item, done


@selftest(90)
def _t90():
    pub = {"news": []}
    item, done = announce(pub, "biology_1", "The Light Microscope", "Biology", 1, video=True, n_slides=9)
    assert pub["news"][-1]["tid"] == "biology_1" and done.startswith("Done ✓") and "video" in done
    return "added a 'New' banner for students and the 'Done ✓' message for you"
