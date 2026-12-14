"""Team J: App health and analytics (parts 91–100). Reads what students do in the app and checks the live app every day."""
import json, os, re, time, urllib.request
from .registry import part, selftest
from .util import LIVE_URL, ROOT, api

SAMPLE = {"active": 12, "newUsers": 2, "totals": {"topic": 40, "slide": 300, "qok": 70, "qbad": 30, "video": 9},
          "daily": [{"d": "2026-12-%02d" % i, "s": i % 6, "p": i % 2} for i in range(1, 31)],
          "topics": [{"r": "biology_12", "students": 7, "opens": 15}, {"r": "maths_3", "students": 2, "opens": 3}],
          "hard": [{"r": "bio2019q3", "tries": 10, "wrong_pct": 80}], "videos": [{"r": "biology_12 started", "n": 6}, {"r": "biology_12 finished", "n": 3}],
          "errors": [{"r": "TypeError: x is undefined @app.js:12", "n": 4}], "speed": {"1 under 2 s": 8, "3 5–10 s": 2}, "activeForm": {"2": 5, "4": 7}}


def analytics(days=7):
    return api("analytics", {"days": days})


# ---------------------------------------------------------------- 91 Visit counter
@part(91)
def visits_summary(a):
    """How much the app was used: topics opened, slides viewed, questions answered."""
    t = a.get("totals", {})
    return {"topics_opened": t.get("topic", 0), "slides_viewed": t.get("slide", 0), "questions": t.get("qok", 0) + t.get("qbad", 0),
            "text": f"{t.get('topic',0)} topics opened, {t.get('slide',0)} slides viewed, {t.get('qok',0)+t.get('qbad',0)} questions answered"}


@selftest(91)
def _t91():
    v = visits_summary(SAMPLE)
    assert v["questions"] == 100 and v["slides_viewed"] == 300
    return v["text"]


# ---------------------------------------------------------------- 92 Video watch tracker
@part(92)
def video_watch(a):
    """For each video: how many started it and how many watched to the end (the app records 25/50/75% and finished)."""
    out = {}
    for row in a.get("videos", []):
        m = re.match(r"^(\S+) (.+)$", row["r"])
        if m:
            out.setdefault(m.group(1), {})[m.group(2)] = row["n"]
    res = []
    for tid, d in out.items():
        s, f = d.get("started", 0), d.get("finished", 0)
        res.append({"topic": tid, "started": s, "finished": f, "finish_rate": round(100 * f / s) if s else 0})
    return sorted(res, key=lambda x: -x["started"])


@selftest(92)
def _t92():
    v = video_watch(SAMPLE)
    assert v == [{"topic": "biology_12", "started": 6, "finished": 3, "finish_rate": 50}]
    js = open(os.path.join(ROOT, "studio_app.js")).read()
    assert "gTrack('video'" in js and "finished" in js
    return "the app records video starts and finishes; biology_12: 6 started, 50% finished"


# ---------------------------------------------------------------- 93 Daily users counter
@part(93)
def daily_users(a):
    """Real students and parents per day (each counted once a day)."""
    d = a.get("daily", [])
    last = d[-1] if d else {"s": 0, "p": 0}
    week = d[-7:]
    return {"today": last["s"] + last["p"], "students_today": last["s"], "avg_7": round(sum(x["s"] + x["p"] for x in week) / max(1, len(week)), 1)}


@selftest(93)
def _t93():
    u = daily_users(SAMPLE)
    assert u["today"] == 0 and u["avg_7"] == 2.6, u
    return f"today {u['today']} users; 7-day average {u['avg_7']}"


# ---------------------------------------------------------------- 94 Popular topics ranking
@part(94)
def popular(a, titles=None):
    """Topics ranked by how many different students opened them."""
    titles = titles or {}
    return [{"topic": titles.get(t["r"], t["r"]), "students": t["students"], "opens": t["opens"]} for t in a.get("topics", [])[:10]]


@selftest(94)
def _t94():
    p = popular(SAMPLE, {"biology_12": "Respiration"})
    assert p[0]["topic"] == "Respiration" and p[0]["students"] == 7
    return "ranked Respiration first (7 students)"


# ---------------------------------------------------------------- 95 Question results tracker
@part(95)
def question_results(a):
    """Questions students get wrong most: where re-teaching is needed."""
    t = a.get("totals", {})
    tot = t.get("qok", 0) + t.get("qbad", 0)
    return {"correct_pct": round(100 * t.get("qok", 0) / tot) if tot else None, "hardest": a.get("hard", [])[:10]}


@selftest(95)
def _t95():
    r = question_results(SAMPLE)
    assert r["correct_pct"] == 70 and r["hardest"][0]["wrong_pct"] == 80
    return "70% answered correctly overall; hardest question 80% wrong"


# ---------------------------------------------------------------- 96 Speed tester
@part(96)
def speed_test(url=LIVE_URL + "/student"):
    """Opens the real app on a simulated slow 3G phone connection and measures how long the first screen takes."""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True)
        pg = ctx.new_page()
        cdp = ctx.new_cdp_session(pg)
        cdp.send("Network.enable")
        cdp.send("Network.emulateNetworkConditions", {"offline": False, "latency": 400, "downloadThroughput": 400 * 1024 / 8, "uploadThroughput": 400 * 1024 / 8})
        t0 = time.time()
        pg.goto(url, wait_until="domcontentloaded", timeout=180000)
        pg.wait_for_selector("#app .welcome, #app .lz, #app button", timeout=180000)
        first = time.time() - t0
        pg.wait_for_load_state("load", timeout=240000)
        full = time.time() - t0
        b.close()
    return {"first_screen_s": round(first, 1), "fully_loaded_s": round(full, 1), "network": "slow 3G (400 kbps, 400 ms)"}


@selftest(96)
def _t96():
    r = speed_test()
    assert r["first_screen_s"] < 120
    return f"on slow 3G the first screen appeared in {r['first_screen_s']} s (fully loaded {r['fully_loaded_s']} s)"


# ---------------------------------------------------------------- 97 Broken-link finder
@part(97)
def broken_links(limit=400):
    """Checks that the pictures, slides and videos the app points to really open on the live site."""
    refs = set()
    for f in ("studio_data.js", "bio.js", "subj.js"):
        p = os.path.join(ROOT, f)
        if os.path.exists(p):
            s = open(p, encoding="utf-8", errors="ignore").read()
            for m in re.finditer(r"img:'([a-z0-9_/.-]+)'|\"img\":\"([a-z0-9_/.-]+)\"", s):
                refs.add("img/" + (m.group(1) or m.group(2)) + "s.webp")
            for m in re.finditer(r"\"src\":\"(https://[^\"]+\.mp4)\"", s):
                refs.add(m.group(1))
    bad = []
    for r in sorted(refs)[:limit]:
        url = r if r.startswith("http") else f"{LIVE_URL}/{r}"
        try:
            req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "GuuleysoStudio/1.0"})
            if urllib.request.urlopen(req, timeout=40).status >= 400:
                bad.append(r)
        except Exception:
            bad.append(r)
    return {"checked": min(len(refs), limit), "broken": bad}


@selftest(97)
def _t97():
    r = broken_links(limit=40)
    assert r["checked"] > 0
    return f"checked {r['checked']} app files on the live site: {len(r['broken'])} broken"


# ---------------------------------------------------------------- 98 Error catcher
@part(98)
def errors_summary(a):
    """Errors that happened on students' phones (the app reports them automatically)."""
    errs = a.get("errors", [])
    return {"count": sum(e["n"] for e in errs), "top": errs[:5]}


@selftest(98)
def _t98():
    r = errors_summary(SAMPLE)
    js = open(os.path.join(ROOT, "stats.js")).read()
    assert r["count"] == 4 and "addEventListener('error'" in js
    return "phones report errors to the app; 4 errors summarised"


# ---------------------------------------------------------------- 99 Analytics dashboard
@part(99)
def dashboard(a, titles=None):
    """Everything above in one dashboard, shown in the Admin app (Analytics tab and Studio → Health)."""
    return {"users": daily_users(a), "visits": visits_summary(a), "popular": popular(a, titles), "videos": video_watch(a),
            "questions": question_results(a), "errors": errors_summary(a), "speed_from_phones": a.get("speed", {}), "forms": a.get("activeForm", {})}


@selftest(99)
def _t99():
    d = dashboard(SAMPLE)
    js = open(os.path.join(ROOT, "stats.js")).read()
    assert set(d) >= {"users", "visits", "popular", "videos", "questions", "errors"} and "Analytics" in js
    return "dashboard data built; Admin app has the Analytics tab"


# ---------------------------------------------------------------- 100 Weekly insight report
@part(100)
def insights(a, titles=None, missing_topics=None):
    """Plain-language advice from the numbers, e.g. 'Form 3 students struggle with Excretion: make extra practice'."""
    titles = titles or {}
    out = []
    u = daily_users(a)
    out.append(f"On average {u['avg_7']} students and parents used Guuleyso each day this week.")
    if a.get("topics"):
        t = a["topics"][0]
        out.append(f"Most popular topic: {titles.get(t['r'], t['r'])} ({t['students']} students). Consider a video lesson for it if it has none.")
    q = question_results(a)
    if q["correct_pct"] is not None:
        out.append(f"Students answered {q['correct_pct']}% of questions correctly.")
    for h in q["hardest"][:3]:
        out.append(f"Re-teach: question {h['r']} was answered wrongly {h['wrong_pct']}% of the time ({h['tries']} answers).")
    for v in video_watch(a)[:3]:
        if v["started"] >= 3 and v["finish_rate"] < 40:
            out.append(f"Only {v['finish_rate']}% finish the {titles.get(v['topic'], v['topic'])} video: it may be too long.")
    forms = a.get("activeForm", {})
    quiet = [f for f in ("1", "2", "3", "4") if not forms.get(f)]
    if quiet:
        out.append("No active students from Form " + ", ".join(quiet) + " this week: share the app with those classes.")
    if missing_topics:
        out.append(f"{len(missing_topics)} topics still have no slides: next up {', '.join(missing_topics[:3])}.")
    e = errors_summary(a)
    if e["count"]:
        out.append(f"{e['count']} errors happened on students' phones; the most common: {e['top'][0]['r'][:80]}.")
    return out


@selftest(100)
def _t100():
    ins = insights(SAMPLE, {"biology_12": "Respiration"}, ["Evolution", "Immunity"])
    txt = " ".join(ins)
    assert "Respiration" in txt and "Re-teach" in txt and "Form 1" in txt and "Evolution" in txt
    return ins[1][:120]
