"""Team A: Control centre (parts 1–10)."""
import functools, json, os, shutil, subprocess, time
from .registry import part, selftest
from .util import WORK, ROOT, api, jload, jdump, default_settings, Log, sh


# ---------------------------------------------------------------- 6 Settings file
LIMITS = {"voice_speed": (0.7, 1.3), "video_min_sec": (10, 3600), "video_max_sec": (30, 3600), "versions_per_image": (1, 4),
          "image_size": (512, 1024), "music_volume": (0.0, 0.3), "max_video_mb": (5, 200), "phone_width": (640, 1280), "night_hour": (0, 23)}
VOICES = {"bm_george", "bm_lewis", "bf_emma", "bf_isabella", "af_heart", "am_michael", "af_bella", "am_adam"}


@part(6)
def load_settings(server=None):
    """One place for every setting (voice, video length, picture versions, auto-publish…). Values are checked and kept within safe limits."""
    s = default_settings()
    s.update({k: v for k, v in (server or {}).items() if v is not None and v != ""})
    for k, (lo, hi) in LIMITS.items():
        try:
            s[k] = type(default_settings()[k])(min(max(float(s[k]), lo), hi)) if k in default_settings() else s[k]
        except Exception:
            s[k] = default_settings()[k]
    if s.get("voice") not in VOICES:
        s["voice"] = "bm_george"
    if not isinstance(s.get("pronounce"), dict):
        s["pronounce"] = {}
    if not isinstance(s.get("glossary"), dict):
        s["glossary"] = {}
    return s


@selftest(6)
def _t6():
    s = load_settings({"voice_speed": 5, "versions_per_image": 0, "voice": "nonsense", "auto_publish": False})
    assert s["voice_speed"] == 1.3 and s["versions_per_image"] == 1 and s["voice"] == "bm_george" and s["auto_publish"] is False
    return "keeps settings within safe limits (speed 5 → 1.3, versions 0 → 1, unknown voice → default)"


# ---------------------------------------------------------------- 7 Folder organiser
SUB = ["input", "pictures", "improved", "slides", "voice", "video", "publish", "logs"]


@part(7)
def job_dir(job_id, clean_days=3):
    """Every job gets tidy folders (input, pictures, slides, voice, video…); folders older than 3 days are removed."""
    os.makedirs(WORK, exist_ok=True)
    for d in os.listdir(WORK):
        p = os.path.join(WORK, d)
        if d.startswith("job-") and os.path.isdir(p) and time.time() - os.path.getmtime(p) > clean_days * 86400:
            shutil.rmtree(p, ignore_errors=True)
    base = os.path.join(WORK, f"job-{job_id}")
    for s in SUB:
        os.makedirs(os.path.join(base, s), exist_ok=True)
    return base


@selftest(7)
def _t7():
    b = job_dir("selftest")
    assert all(os.path.isdir(os.path.join(b, s)) for s in SUB)
    shutil.rmtree(b)
    return "created input / pictures / improved / slides / voice / video / publish / logs folders"


# ---------------------------------------------------------------- 4 Job tracker
class Tracker:
    """Remembers which steps of a job are finished, so a restarted job continues where it stopped."""
    def __init__(self, base):
        self.path = os.path.join(base, "state.json")
        self.state = jload(self.path, {"done": {}, "t": time.time()})

    def done(self, step):
        return step in self.state["done"]

    def mark(self, step, value=True):
        self.state["done"][step] = value
        jdump(self.state, self.path)

    def get(self, step):
        return self.state["done"].get(step)


@part(4)
def tracker(base):
    return Tracker(base)


@selftest(4)
def _t4():
    import tempfile
    d = tempfile.mkdtemp()
    t = tracker(d); t.mark("pictures", {"n": 3})
    t2 = tracker(d)
    assert t2.done("pictures") and t2.get("pictures") == {"n": 3} and not t2.done("video")
    return "remembers finished steps across restarts"


# ---------------------------------------------------------------- 5 Retry handler
@part(5)
def retry(tries=3, wait=5, log=None, what="step"):
    """Tries a failing step again (with a growing pause) before giving up; whole jobs are also restarted up to 3 times by the queue."""
    def deco(fn):
        @functools.wraps(fn)
        def inner(*a, **k):
            last = None
            for i in range(tries):
                try:
                    return fn(*a, **k)
                except Exception as e:  # noqa
                    last = e
                    if log:
                        log("Retry handler", f"{what} failed (try {i+1}/{tries}): {str(e)[:200]}", level="warn")
                    time.sleep(wait * (i + 1))
            raise last
        return inner
    return deco


@selftest(5)
def _t5():
    calls = {"n": 0}

    @retry(tries=3, wait=0)
    def flaky():
        calls["n"] += 1
        if calls["n"] < 3:
            raise IOError("network")
        return "ok"
    assert flaky() == "ok" and calls["n"] == 3
    return "a step that failed twice succeeded on the third try"


# ---------------------------------------------------------------- 9 Log keeper
@part(9)
def logger(job_id, base):
    """Writes everything that happens to the job log (shown live in the Studio) and to a log file."""
    return Log(job_id, os.path.join(base, "logs", "job.log"))


@selftest(9)
def _t9():
    import tempfile
    d = tempfile.mkdtemp()
    lg = logger(None, d); lg("Coordinator", "hello log")
    assert "hello log" in open(os.path.join(d, "logs", "job.log")).read()
    return "log lines are written with time and part name"


# ---------------------------------------------------------------- 2 Topic queue
@part(2)
def topics_to_do(data, published):
    """Which Guuleyso topics still need slides or videos (the Studio shows this list)."""
    out = []
    pub = (published or {}).get("topics", {})
    for s in data["subjects"]:
        for t in s["topics"]:
            has_s = t["ready"] or bool(pub.get(t["id"], {}).get("slides"))
            has_v = bool(pub.get(t["id"], {}).get("video"))
            if not has_s or not has_v:
                out.append({"subject": s["name"], "form": t["form"], "id": t["id"], "title": t["title"], "needs": [x for x, h in (("slides", has_s), ("video", has_v)) if not h]})
    return out


@selftest(2)
def _t2():
    data = {"subjects": [{"name": "Biology", "id": "biology", "topics": [{"id": "biology_0", "form": 1, "title": "Intro", "ready": False}, {"id": "biology_2", "form": 1, "title": "Cell", "ready": True}]}]}
    q = topics_to_do(data, {"topics": {"biology_2": {"slides": [1], "video": {"src": "x"}}}})
    assert [x["id"] for x in q] == ["biology_0"] and q[0]["needs"] == ["slides", "video"]
    return "lists topics still needing slides and/or videos"


# ---------------------------------------------------------------- 3 Scheduler
@part(3)
def schedule_info(now=None, settings=None):
    """The free computer checks for jobs every 10 minutes, all day. 'Tonight' jobs wait for the night hour. The daily report runs at 20:00 Somaliland time."""
    import datetime as dt
    now = now or dt.datetime.utcnow()
    local = now + dt.timedelta(hours=3)
    nh = (settings or {}).get("night_hour", 22)
    night = local.hour >= nh or local.hour < 6
    return {"check_every_min": 10, "local_time": local.strftime("%H:%M"), "night_jobs_run_now": night, "daily_report_local": "20:00",
            "cron": {"worker": "*/10 * * * *", "daily": "0 17 * * *", "weekly": "0 6 * * 1"}}


@selftest(3)
def _t3():
    import datetime as dt
    a = schedule_info(dt.datetime(2026, 1, 5, 20, 0), {"night_hour": 22})   # 23:00 local
    b = schedule_info(dt.datetime(2026, 1, 5, 9, 0), {"night_hour": 22})    # 12:00 local
    assert a["night_jobs_run_now"] and not b["night_jobs_run_now"]
    wf = open(os.path.join(ROOT, ".github", "workflows", "studio-worker.yml")).read()
    assert "*/10 * * * *" in wf
    return "jobs checked every 10 minutes; night jobs wait until the night hour; daily report at 20:00"


# ---------------------------------------------------------------- 8 Backup maker
@part(8)
def backup(extra_files=None, branch="studio-backups"):
    """Copies the Studio's published list, picture library index and your notes to a separate backup branch on GitHub."""
    import tempfile
    d = os.path.join(tempfile.mkdtemp(), "bk")
    has = subprocess.run(["git", "-C", ROOT, "fetch", "-q", "--depth", "1", "origin", branch], capture_output=True).returncode == 0
    if has:
        sh(["git", "-C", ROOT, "worktree", "add", "-q", "-f", "--detach", d, "FETCH_HEAD"])
    else:
        sh(["git", "-C", ROOT, "worktree", "add", "-q", "-f", "--orphan", "-b", branch + "-tmp", d])
    try:
        day = time.strftime("%Y-%m-%d")
        os.makedirs(os.path.join(d, day), exist_ok=True)
        files = [os.path.join(ROOT, "studio", "published.json"), os.path.join(ROOT, "studio_data.js"), os.path.join(ROOT, "img", "studio", "library", "index.json")]
        inp = os.path.join(ROOT, "studio", "inputs")
        files += [os.path.join(inp, f) for f in (os.listdir(inp) if os.path.isdir(inp) else [])]
        files += extra_files or []
        n = 0
        for f in files:
            if os.path.exists(f):
                shutil.copy(f, os.path.join(d, day, os.path.basename(f))); n += 1
        sh(["git", "-C", d, "add", "-A"])
        if sh(["git", "-C", d, "status", "--porcelain"]).strip():
            sh(["git", "-C", d, "-c", "user.name=Guuleyso Studio", "-c", "user.email=studio@guuleyso.app", "commit", "-qm", f"backup {day}"])
            sh(["git", "-C", d, "push", "-q", "origin", f"HEAD:refs/heads/{branch}"])
        return {"files": n, "branch": branch, "day": day}
    finally:
        subprocess.run(["git", "-C", ROOT, "worktree", "remove", "--force", d], capture_output=True)
        subprocess.run(["git", "-C", ROOT, "branch", "-D", branch + "-tmp"], capture_output=True)


@selftest(8)
def _t8():
    import tempfile
    tmp = tempfile.mkdtemp()
    p = os.path.join(tmp, "selftest-backup.txt"); open(p, "w").write("backup check " + time.strftime("%Y-%m-%d %H:%M"))
    r = backup([p])
    assert r["files"] >= 1
    return f"backed up {r['files']} files to the '{r['branch']}' branch ({r['day']})"


# ---------------------------------------------------------------- 10 Daily report
@part(10)
def daily_report(a, jobs_note="", health=None, insight_lines=None, todo=None):
    """A short report every evening: students today, most used topics, hardest questions, what the Studio published, app health and advice."""
    from .health import dashboard
    d = dashboard(a)
    lines = [f"Users today: {d['users']['today']} (7-day average {d['users']['avg_7']})", d["visits"]["text"]]
    if d["popular"]:
        lines.append("Top topics: " + ", ".join(f"{p['topic']} ({p['students']})" for p in d["popular"][:3]))
    if d["questions"]["correct_pct"] is not None:
        lines.append(f"Questions correct: {d['questions']['correct_pct']}%")
    if jobs_note:
        lines.append(jobs_note)
    if health:
        lines.append(f"App speed on slow 3G: first screen {health.get('speed',{}).get('first_screen_s','?')} s; broken files: {len(health.get('links',{}).get('broken',[]))}")
    if todo is not None:
        lines.append(f"Topics still without slides or video: {len(todo)}")
    return {"title": "Guuleyso daily report " + time.strftime("%d %b %Y"), "lines": lines, "insights": insight_lines or [], "dashboard": d, "health": health or {}}


@selftest(10)
def _t10():
    from .health import SAMPLE
    r = daily_report(SAMPLE, "Published today: The Light Microscope (slides)", {"speed": {"first_screen_s": 4.2}, "links": {"broken": []}}, ["Re-teach Q3"], [1, 2])
    assert r["lines"][0].startswith("Users today") and any("Light Microscope" in l for l in r["lines"]) and r["insights"] == ["Re-teach Q3"]
    return "builds the evening report: users, topics, questions, what was published, app health and advice"


# ---------------------------------------------------------------- 1 Coordinator
@part(1)
def coordinate(phase, **kw):
    """Runs the other parts in the right order for each phase: plan → pictures (on several computers at once) → build, check and publish."""
    from . import pipeline
    return {"plan": pipeline.phase_plan, "images": pipeline.phase_images, "build": pipeline.phase_build, "daily": pipeline.phase_daily}[phase](**kw)


@selftest(1)
def _t1():
    from . import pipeline
    for f in ("phase_plan", "phase_images", "phase_build", "phase_daily"):
        assert callable(getattr(pipeline, f))
    return "knows all phases: plan, pictures, build/check/publish, daily report"
