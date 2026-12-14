"""Shared plumbing: paths, the connection to the Guuleyso database, logging, small helpers."""
import json, os, re, subprocess, time, hashlib, urllib.request, unicodedata

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))   # the Guuleyso repo
PKG = os.path.dirname(__file__)
ASSETS = os.path.join(PKG, "assets")
WORK = os.environ.get("STUDIO_WORK", "/tmp/studio")
FN_URL = "https://yafwykrigtilnfzjmpby.supabase.co/functions/v1/studio-worker"
LIVE_URL = "https://guuleyso.vercel.app"
DRY = os.environ.get("STUDIO_DRY") == "1"          # local tests: no database, no publishing


def sh(cmd, check=True, cwd=None, timeout=None):
    r = subprocess.run(cmd, shell=isinstance(cmd, str), capture_output=True, text=True, cwd=cwd, timeout=timeout)
    if check and r.returncode != 0:
        raise RuntimeError(f"command failed ({r.returncode}): {cmd if isinstance(cmd,str) else ' '.join(cmd)}\n{r.stderr[-1500:]}")
    return r.stdout


def slug(s, n=40):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return (s[:n].strip("-")) or "x"


def h(s, n=10):
    return hashlib.sha1(s.encode("utf-8")).hexdigest()[:n]


def jdump(obj, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
    os.replace(tmp, path)


def jload(path, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def norm_text(s):
    """Normalise text for word-for-word comparison (spacing and typographic quotes only)."""
    s = unicodedata.normalize("NFC", s or "")
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"').replace(" ", " ")
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()


# ---------------- connection to the database (through the GitHub-verified edge function) ----------------
_dry_store = {}


def _oidc():
    url, tok = os.environ.get("ACTIONS_ID_TOKEN_REQUEST_URL"), os.environ.get("ACTIONS_ID_TOKEN_REQUEST_TOKEN")
    if not url:
        raise RuntimeError("Not running inside the Guuleyso GitHub workflow (no identity token).")
    req = urllib.request.Request(url + "&audience=guuleyso-studio", headers={"Authorization": "bearer " + tok})
    return json.load(urllib.request.urlopen(req, timeout=30))["value"]


def api(action, args=None, retries=4):
    if DRY:
        _dry_store.setdefault(action, []).append(args)
        if action == "next":
            return {"none": True, "settings": default_settings()}
        if action == "claim":   # local stand-in for the shared picture queue
            taken = _dry_store.setdefault("_claims", set())
            for v in range(max(i["versions"] for i in args["items"])):
                for i in args["items"]:
                    if v < i["versions"] and (i["key"], v) not in taken:
                        taken.add((i["key"], v)); return {"key": i["key"], "v": v}
            return {"none": True}
        return {"ok": True}
    last = None
    for i in range(retries):
        try:
            body = json.dumps({"action": action, "args": args or {}}).encode()
            req = urllib.request.Request(FN_URL, data=body, method="POST",
                                         headers={"Content-Type": "application/json", "x-github-oidc": _oidc()})
            return json.load(urllib.request.urlopen(req, timeout=60))
        except Exception as e:  # network hiccup: wait and retry (part 5 also handles whole-job retries)
            last = e
            time.sleep(3 * (i + 1))
    raise RuntimeError(f"database unreachable: {last}")


def default_settings():
    return {"auto_publish": True, "voice": "bm_george", "voice_speed": 0.95, "language": "en",
            "video_min_sec": 30, "video_max_sec": 900, "versions_per_image": 3, "image_size": 768,
            "music": True, "music_volume": 0.08, "subtitles": True, "intro_outro": True,
            "max_video_mb": 40, "phone_width": 960, "night_hour": 22, "pronounce": {}, "glossary": {},
            "detail_pass": "title", "allow_noncommercial_voice": False}


class Log:
    """Part 9 helper: every message goes to the console, the job log file and (throttled) the database."""
    def __init__(self, job_id=None, path=None):
        self.job_id, self.path, self.last = job_id, path, 0

    def __call__(self, part, msg, level="info", stage=None, progress=None, force=False):
        line = f"[{time.strftime('%H:%M:%S')}] {part}: {msg}"
        print(line, flush=True)
        if self.path:
            os.makedirs(os.path.dirname(self.path), exist_ok=True)
            with open(self.path, "a", encoding="utf-8") as f:
                f.write(line + "\n")
        if self.job_id:
            u = {"msg": msg, "part": part, "level": level}
            if stage:
                u["stage"] = stage
            if progress is not None:
                u["progress"] = int(progress)
            if force or level != "debug" or time.time() - self.last > 20:
                try:
                    api("update", {"id_": self.job_id, "u": u})
                    self.last = time.time()
                except Exception as e:
                    print("log upload failed:", e)
