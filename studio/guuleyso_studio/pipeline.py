"""How the 100 parts work together. Three phases run on free GitHub computers:
  plan   – reads your notes, checks the syllabus, finds past questions, plans slides, lists the pictures to draw
  images – draws the pictures (split across several computers at once, so it is quick)
  build  – improves pictures, builds slides (and voice + video), runs every quality check, publishes or asks for your approval
"""
import glob, json, math, os, re, shutil, time
import numpy as np
from PIL import Image
from .util import WORK, ROOT, api, jload, jdump, h, norm_text, sh, LIVE_URL
from . import core, content, pictures, improve, slides as SL, voice as VO, video as VI, quality as QC, publish as PB, health as HL
from .registry import run_selftests, missing, PARTS, NAMES

GEN_W, GEN_H = 768, 832
PANELS = {"title": (960, 1080), "notes_left": (868, 840), "notes_right": (1000, 1080)}


def gh_output(**kv):
    p = os.environ.get("GITHUB_OUTPUT")
    for k, v in kv.items():
        print(f"OUTPUT {k}={v}")
        if p:
            with open(p, "a") as f:
                f.write(f"{k}={v}\n")


# =====================================================================================  PLAN
def phase_plan(**kw):
    r = api("next")
    if r.get("none") or "job" not in r:
        gh_output(has_job="false", shards="[]", mode="none", job_id="0")
        return
    job, settings = r["job"], core.load_settings(r.get("settings"))
    jid = job["id"]
    ensure_browser()
    base = core.job_dir(jid)
    log = core.logger(jid, base)
    jdump({"job": job, "settings": settings}, os.path.join(base, "job.json"))
    if job["status"] == "approved":
        log("Coordinator", "Approved by you: publishing now.", stage="Publishing", progress=90, force=True)
        gh_output(has_job="true", shards="[]", mode="publish", job_id=str(jid), kind=job["kind"], build_run=str((job.get("result") or {}).get("build_run", "")))
        return
    if job["kind"] == "check":
        log("Coordinator", "Feature check: testing all 100 parts.", stage="Testing all 100 parts", progress=5, force=True)
        gh_output(has_job="true", shards="[]", mode="check", job_id=str(jid), kind="check")
        return
    try:
        topics, tasks = plan_job(job, settings, base, log)
    except Exception as e:
        log("Coordinator", f"Could not read your notes: {e}", level="error", force=True)
        api("update", {"id_": jid, "u": {"status": "failed", "stage": "Could not read your notes", "error": str(e)[:900]}})
        gh_output(has_job="false", shards="[]", mode="none", job_id=str(jid))
        return
    n_versions = sum(len(t["seeds"]) for t in tasks)
    shards = max(1, min(12, math.ceil(n_versions / 3))) if tasks else 0
    for i, t in enumerate(sorted(tasks, key=lambda x: x["key"])):
        t["shard"] = i % shards if shards else 0
    jdump(tasks, os.path.join(base, "tasks.json"))
    msg = f"Planned {sum(len(t['plan']) for t in topics)} slides in {len(topics)} topic(s); {len(tasks)} pictures to draw ({n_versions} versions) on {shards} free computers at once."
    log("Slide planner", msg, stage="Drawing pictures" if tasks else "Building", progress=12, force=True)
    gh_output(has_job="true", shards=json.dumps(list(range(shards))), mode="build", job_id=str(jid), kind=job["kind"])


def ensure_browser():
    import subprocess, sys
    subprocess.run([sys.executable, "-m", "playwright", "install", "--with-deps", "chromium"], capture_output=True)


def plan_job(job, settings, base, log):
    opts = job.get("options") or {}
    text = content.read_notes(job.get("input", ""), opts.get("file_b64"), opts.get("file_name", ""))   # 11
    open(os.path.join(base, "input", "notes.txt"), "w", encoding="utf-8").write(text)
    data = content.app_data(refresh=True)
    if opts.get("use_existing"):
        return plan_existing(job, settings, base, log, text, data)
    topics = content.split_topics(text, job.get("subject") or "", job.get("form"), job.get("title") or "")   # 12
    if not topics or not any(t["slides"] for t in topics):
        raise ValueError("No slides found. Start each slide with '* Slide title' (see the example in the Studio).")
    out, tasks = [], []
    for ti, t in enumerate(topics):
        if job.get("topic_id") and len(topics) == 1:
            t["topic_id"] = job["topic_id"]
        syl = content.syllabus_check(t, data)                                     # 13
        log("Syllabus checker", syl["note"])
        tid = syl["match"]["id"] if syl.get("match") else None
        pq = content.find_past_questions(t, tid, data) if (tid and opts.get("past_questions", True)) else []   # 14
        if pq:
            log("Past-question finder", f"found {len(pq)} national exam questions for {t['title']}")
        kws = content.extract_keywords(t)                                         # 15
        gl = content.somali_glossary(t, settings)                                 # 20
        try:
            sp = content.spell_check(t)                                           # 19
        except Exception:
            sp = {}
        if sp:
            log("Spelling checker", "Please check these words (nothing was changed): " + ", ".join(f"{a} → {b}?" for a, b in list(sp.items())[:12]), level="warn")
        plan = content.plan_slides(t, pq, kws)                                    # 18
        for spec in plan:
            img = spec.get("image") or {}
            if spec["layout"] not in PANELS or img.get("kind") not in ("ai", "photo") or img.get("reuse"):
                continue
            key = f"t{ti}_s{spec['index']:02d}"
            desc = img["prompt"]
            if spec["layout"] == "title":
                desc = desc + " (wide, uncluttered cover picture)"
            lib = pictures.library("get", desc)                                    # 30
            if lib:
                spec["pic_lib"] = os.path.relpath(lib, ROOT); log("Picture library", f"reusing an approved picture for '{img['prompt'][:50]}'"); continue
            if img["kind"] == "photo":
                spec["pic_photo"] = desc; continue
            spec["pic_key"] = key
            tasks.append({"key": key, "desc": desc, "labels": img.get("labels", []), "prompt": pictures.build_prompt(desc, img.get("labels")),   # 17 21 22
                          "w": GEN_W, "h": GEN_H, "seeds": pictures.versions_plan(key + desc, settings["versions_per_image"])})                 # 24
        out.append({"topic": t, "syl": syl, "tid": tid, "plan": plan, "keywords": kws, "glossary": gl, "spelling": sp, "past": pq})
    jdump(out, os.path.join(base, "topics.json"))
    return out, tasks


def plan_existing(job, settings, base, log, text, data):
    """Video from slides already in Guuleyso (your Canva slides): your script lines are spoken over them."""
    tid = job.get("topic_id")
    if not tid:
        raise ValueError("Choose the topic whose slides the video should use.")
    sl = existing_slides(tid)
    if not sl:
        raise ValueError("This topic has no picture slides yet. Make slides first, or paste full notes instead.")
    script = content.split_topics(text, "", None, "")
    lines = [s for t in script for s in t["slides"]]
    meta = next((t for s in data["subjects"] for t in s["topics"] if t["id"] == tid), {"title": job.get("title") or tid, "form": job.get("form")})
    subj = next(s for s in data["subjects"] if any(t["id"] == tid for t in s["topics"]))
    plan = []
    for i, s in enumerate(sl):
        narr = lines[i]["narration"] + ([] if lines[i]["narration"] else lines[i]["notes"]) if i < len(lines) else []
        plan.append({"index": i, "layout": "image", "title": s["t"], "src": os.path.join(ROOT, "img", s["img"] + ".webp"), "notes": [], "narration": narr, "image": {"kind": "none"}})
    t = {"subject": subj["name"], "form": meta["form"], "title": meta["title"], "slides": [], "questions": []}
    log("Storyboard maker", f"video will use the {len(sl)} existing slides of '{meta['title']}' with your script ({len(lines)} script parts)")
    out = [{"topic": t, "syl": {"match": {"id": tid}, "subject_id": subj["id"], "note": "existing topic"}, "tid": tid, "plan": plan, "keywords": [], "glossary": {}, "spelling": {}, "past": [], "existing": True}]
    jdump(out, os.path.join(base, "topics.json"))
    return out, []


def existing_slides(tid):
    from playwright.sync_api import sync_playwright
    import http.server, socketserver, threading, functools

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(); pg = b.new_page()
            pg.route("**/*supabase.co/**", lambda r: r.fulfill(status=200, body='{"error":"offline"}'))
            pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/student.html")
            pg.wait_for_function("window.STUDIO_APPLIED===true", timeout=60000)
            res = pg.evaluate(f"(TOPICS['{tid}']?TOPICS['{tid}'].slides:[]).filter(s=>s.img).map(s=>({{t:s.t,img:s.img}}))")
            b.close()
    finally:
        srv.shutdown()
    return res


# =====================================================================================  IMAGES (one shard)
def phase_images(job_id, shard, **kw):
    base = core.job_dir(job_id)
    log = core.logger(int(job_id), base)
    tasks = jload(os.path.join(base, "tasks.json"), [])
    if not tasks:
        return

    def claim(items, fast, done):
        a = {"job_id_": int(job_id), "shard_": int(shard), "items": items, "fast_": bool(fast)}
        if done:
            a.update({"done_key": done[0], "done_v": int(done[1])})
        return api("claim", a)
    gen = core.retry(tries=2, wait=10, log=log, what="drawing")(pictures.generate_images)   # 5 + 23
    n = gen(tasks, os.path.join(base, "pictures"), log=lambda p, m, **k: log(p, m, level="debug"), claim=claim)
    log("Image generator", f"computer {int(shard)+1} finished: drew {n} picture versions")


# =====================================================================================  BUILD
def phase_build(job_id, mode="build", **kw):
    base = core.job_dir(job_id)   # 7: make sure every working folder exists on this computer
    J = jload(os.path.join(base, "job.json"))
    job, settings = J["job"], J["settings"]
    jid = job["id"]
    log = core.logger(jid, base)
    try:
        if mode == "check":
            return run_feature_check(jid, log)
        if mode == "publish":
            return do_publish(base, jid, settings, log)
        return build(base, job, settings, log)
    except Exception as e:
        import traceback
        log("Coordinator", "Stopped by an error: " + "".join(traceback.format_exception_only(type(e), e)).strip()[:600], level="error", force=True)
        traceback.print_exc()
        api("update", {"id_": jid, "u": {"status": "failed", "stage": "Stopped by an error", "error": str(e)[:900]}})
        raise


def improve_picture(base, spec, settings, log, flux_box):
    """C + D: choose the best version, improve it, crop it to its space and place labels."""
    key, img = spec["pic_key"], spec["image"]
    out = os.path.join(base, "improved", key + ".png")
    meta_p = out + ".json"
    if os.path.exists(meta_p):
        return jload(meta_p)
    cands = sorted(glob.glob(os.path.join(base, "pictures", key + "_v*.png")))
    meta = {"key": key, "problems": [], "score": None, "credit": ""}
    chosen = None
    if cands:
        best, rows = pictures.pick_best(cands, img["prompt"], img.get("labels"))                      # 25 + 29
        meta["score"] = rows[0]["score"]; meta["versions"] = rows
        if not rows[0]["problems"]:
            chosen = Image.open(best).convert("RGB")
        log("Best-picture picker", f"{key}: chose version {os.path.basename(best)} (score {rows[0]['score']}); problems in others: {sum(1 for r in rows if r['problems'])}")
    if chosen is None:
        try:
            r = pictures.find_free_image(re.sub(r"^(realistic|3d|labelled|labeled)\s+", "", img["prompt"], flags=re.I)[:90],   # 27 + 28
                                         os.path.join(base, "pictures", key + "_free.png"))
        except Exception as e:
            r = None
        if r:
            chosen = Image.open(r["path"]).convert("RGB"); meta["credit"] = r["credit"]; meta["problems"] = []
            log("Free image finder", f"{key}: used a free picture from Wikimedia Commons ({r['credit'][:60]})")
        elif cands:
            chosen = Image.open(best).convert("RGB"); meta["problems"] = rows[0]["problems"]
            log("Bad-image catcher", f"{key}: every version had problems ({', '.join(rows[0]['problems'])}); it goes to your review", level="warn")
    if chosen is None:
        meta["problems"] = ["no picture could be made"]; jdump(meta, meta_p); return meta
    # detail pass and face/hand fixing use the picture AI again (loaded once)
    want_detail = settings.get("detail_pass") == "all" or (settings.get("detail_pass") == "title" and spec["layout"] == "title")
    want_fix = bool(re.search(pictures.SCENE_WORDS + r"|\bhands?\b|\bface", img["prompt"].lower()))
    if (want_detail or want_fix) and not pictures._cpu_fast()[0]:
        log("Detail adder", f"{key}: skipped the extra AI pass because this free computer is a slow one (keeps the job quick)")
        want_detail = want_fix = False
    if want_detail or want_fix:
        fx = flux_box.setdefault("flux", None)
        if fx is None:
            from .models import Flux
            fx = Flux(); flux_box["flux"] = fx
            e = fx.encode([improve.DETAIL_PROMPT, improve.FIX_PROMPT["face"], improve.FIX_PROMPT["hand"]])
            flux_box["embs"] = {"detail": e[0], "face": e[1], "hand": e[2]}
        if want_detail:
            chosen = improve.add_detail(fx, flux_box["embs"]["detail"], chosen); log("Detail adder", f"{key}: added finer detail")   # 32
        if want_fix:
            chosen, nfix = improve.fix_faces_hands(chosen, fx, flux_box["embs"], log=log)                                            # 39
    big = improve.enlarge(chosen)                                                                                                     # 31
    big = improve.sharpen(big)                                                                                                        # 33
    big = improve.balance(big, target_mean=settings.get("deck_brightness", 150))                                                      # 34
    cut = bool(re.search(improve.CUTOUT_WORDS, img["prompt"], re.I))
    pw, ph = PANELS[spec["layout"]]
    big = improve.smart_crop(big, pw / ph)                                                                                            # 36
    if cut:
        big = improve.remove_background(big)                                                                                         # 35
    labels = improve.place_labels(big.convert("RGB"), img.get("labels")) if img.get("labels") else {"points": [], "key": []}       # 37
    if img.get("labels"):
        log("Label writer", f"{key}: pointed to {len(labels['points'])} of {len(img['labels'])} labels" + (f"; listed in a key box: {', '.join(labels['key'])}" if labels["key"] else ""))
    fin = improve.final_check(big)                                                                                                    # 40
    meta["problems"] = sorted(set(meta["problems"] + fin))
    big.save(out)
    if not meta["problems"]:
        pictures.library("put", img["prompt"] + (" (wide, uncluttered cover picture)" if spec["layout"] == "title" else ""), out)   # 30
    meta.update({"path": out, "labels": labels, "cutout": cut})
    jdump(meta, meta_p)
    return meta


def build(base, job, settings, log):
    jid = job["id"]
    tk = core.tracker(base)                                                                                                           # 4
    topics = jload(os.path.join(base, "topics.json"))
    is_video = job["kind"] == "video"
    sdir = os.path.join(base, "slides")
    SL.prepare_templates(sdir, settings.get("colours"))                                                                               # 41
    flux_box, pics_meta, rendered_all, checks, warnings = {}, [], [], [], []
    log("Coordinator", "Improving pictures", stage="Improving pictures", progress=40, force=True)
    for ti, T in enumerate(topics):
        for spec in T["plan"]:
            if spec.get("pic_key"):
                m = improve_picture(base, spec, settings, log, flux_box)
                pics_meta.append(m)
                if m.get("path"):
                    rel = f"p_{spec['pic_key']}.png"; shutil.copy(m["path"], os.path.join(sdir, rel))
                    spec["pic"] = {"src": rel, "labels": m["labels"], "credit": m.get("credit", ""), "cutout": m.get("cutout")}
            elif spec.get("pic_lib"):
                rel = f"lib_{spec['index']}.png"; Image.open(os.path.join(ROOT, spec["pic_lib"])).convert("RGB").save(os.path.join(sdir, rel))
                big = improve.smart_crop(Image.open(os.path.join(sdir, rel)), PANELS[spec["layout"]][0] / PANELS[spec["layout"]][1]); big.save(os.path.join(sdir, rel))
                labels = improve.place_labels(big, spec["image"].get("labels")) if spec["image"].get("labels") else {"points": [], "key": []}
                spec["pic"] = {"src": rel, "labels": labels}
            elif spec.get("pic_photo"):
                r = pictures.find_free_image(spec["pic_photo"], os.path.join(sdir, f"photo_{spec['index']}.png"))
                if r:
                    big = improve.smart_crop(Image.open(r["path"]).convert("RGB"), PANELS[spec["layout"]][0] / PANELS[spec["layout"]][1]); big.save(r["path"])
                    spec["pic"] = {"src": os.path.basename(r["path"]), "credit": r["credit"],
                                   "labels": improve.place_labels(big, spec["image"].get("labels")) if spec["image"].get("labels") else {"points": [], "key": []}}
        # reused pictures for continued slides
        for spec in T["plan"]:
            if spec.get("image", {}).get("reuse") and not spec.get("pic"):
                prev = next((p for p in T["plan"] if p.get("num") == spec.get("num") and p.get("pic")), None)
                if prev:
                    spec["pic"] = {**prev["pic"], "labels": {"points": [], "key": []}}
    flux_box.clear()
    # ------------------------------------------------ slides
    log("Coordinator", "Building slides", stage="Building slides", progress=55, force=True)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); page = b.new_page(viewport={"width": 1920, "height": 1080})
        for ti, T in enumerate(topics):
            t = T["topic"]
            ctx = {"dir": sdir, "form": t.get("form"), "subject": t.get("subject"), "keywords": [k["term"] for k in T["keywords"]], "glossary": T["glossary"]}
            T["rendered"] = []
            for spec in T["plan"]:
                png = os.path.join(sdir, f"t{ti}_{spec['index']:02d}.png")
                if spec["layout"] == "image":
                    Image.open(spec["src"]).convert("RGB").resize((1920, 1080), Image.LANCZOS).save(png)
                    info = {"text": spec["title"], "overflow": [], "min_font": 99, "low_contrast": []}
                else:
                    info = SL.render_slide(page, spec, ctx, png)                                                                   # 42–49
                T["rendered"].append({"spec": spec, "png": png, "info": info})
            log("Slide exporter", f"{t['title']}: {len(T['plan'])} slides rendered in full HD")
            sheet = SL.preview_sheet([r["png"] for r in T["rendered"]], os.path.join(base, "publish", f"t{ti}_sheet.jpg"))           # 50
            rendered_all += T["rendered"]
            if is_video:
                T["video"] = make_video(base, ti, T, ctx, page, settings, log)
        b.close()
    # ------------------------------------------------ quality gate
    log("Coordinator", "Running quality checks", stage="Checking quality", progress=85, force=True)
    data_q = (content.app_data() or {}).get("questions", {})
    real = [r for r in rendered_all if r["spec"]["layout"] != "image"]
    checks += [QC.notes_match(real), QC.questions_match(real, data_q), QC.picture_quality(pics_meta), QC.readability_check(real)]     # 71–74
    files = []
    for ti, T in enumerate(topics):
        if T.get("video"):
            v = T["video"]
            checks += [QC.playback_check(v["master"]), QC.sync_check(v["master"], v["scenes"], v["times"], v["intro"]), QC.length_check(v["master"], settings)]   # 75–77
            if v.get("voice_problems"):
                checks.append({"n": 59, "name": "Voice check", "ok": False, "detail": "; ".join(v["voice_problems"][:4])})
            c = PB.compress_video(v["master"], os.path.join(base, "publish", f"t{ti}_video.mp4"), settings["max_video_mb"])            # 82
            v["phone"] = c; files.append(c["path"])
    for r in rendered_all:
        base_out = r["png"][:-4]
        PB.phone_images(r["png"], base_out)                                                                                         # 81 (made now so sizes can be checked)
        files += [base_out + ".webp", base_out + "s.webp"]
    checks.append(QC.size_check(files, settings["max_video_mb"]))                                                                     # 78
    chash = h(job["kind"] + norm_text(job.get("input", "")) + json.dumps(job.get("options") or {}, sort_keys=True), 16)
    published = PB.jload(PB.PUBLISHED, {}) or {}
    nonimg = [r for r in rendered_all if r["spec"]["layout"] != "image"]
    checks.append(QC.duplicate_check([r["png"] for r in nonimg], chash, published.get("hashes", {}), [r["info"]["text"] for r in nonimg]))   # 79
    for c in checks:
        log("Quality gate", f"{'✓' if c['ok'] else '✗'} {c['name']}: {c['detail']}", level="info" if c["ok"] else "warn")
    if (job.get("options") or {}).get("hold"):
        settings = {**settings, "auto_publish": False}
    decision, why = QC.decide(checks, settings, [T["spelling"] for T in topics if T["spelling"]])                                    # 80
    # save the publish package (so an approval later can publish without rebuilding)
    pkg = {"job_id": jid, "kind": job["kind"], "hash": chash, "input": job.get("input", ""), "topics": []}
    for ti, T in enumerate(topics):
        t = T["topic"]
        pkg["topics"].append({"ti": ti, "title": t["title"], "subject": t["subject"], "form": t.get("form"), "syl": T["syl"],
                              "slides": [{"t": r["spec"]["title"] if r["spec"]["layout"] != "question" else (r["spec"]["question"].get("ref") or "Past exam question"),
                                          "png": os.path.relpath(r["png"], base)} for r in T["rendered"]],
                              "existing": T.get("existing", False),
                              "video": ({k: (os.path.relpath(v, base) if isinstance(v, str) and v.startswith(base) else v) for k, v in T["video"].items() if k in ("vtt", "poster", "dur")} |
                                        {"file": os.path.relpath(T["video"]["phone"]["path"], base)}) if T.get("video") else None})
    jdump(pkg, os.path.join(base, "publish", "package.json"))
    prev = upload_previews(base, jid)
    api("update", {"id_": jid, "u": {"checks": checks, "result": {"previews": prev, "decision": why}}})
    if decision == "publish":
        return do_publish(base, jid, settings, log)
    log("Review list", why, stage="Waiting for your approval", force=True)
    api("update", {"id_": jid, "u": {"status": "review", "stage": "Waiting for your approval", "progress": 95, "result": {"build_run": os.environ.get("GITHUB_RUN_ID", "")}}})
    gh_output(keep_build="true")


def upload_previews(base, jid):
    """Preview pictures go to the public 'studio-previews' storage so the Studio can show them."""
    out = []
    try:
        rel = PB._gh("GET", f"https://api.github.com/repos/{PB.REPO}/releases/tags/studio-previews")
    except Exception:
        rel = PB._gh("POST", f"https://api.github.com/repos/{PB.REPO}/releases", {"tag_name": "studio-previews", "name": "Guuleyso Studio previews",
                                                                                  "body": "Preview sheets of Studio jobs.", "prerelease": True, "make_latest": "false"})
    for f in sorted(glob.glob(os.path.join(base, "publish", "t*_sheet.jpg"))):
        name = f"job{jid}-{os.path.basename(f)}"
        for a in rel.get("assets", []):
            if a["name"] == name:
                PB._gh("DELETE", a["url"])
        res = PB._gh("POST", rel["upload_url"].split("{")[0] + "?name=" + name, raw=open(f, "rb").read(), headers={"Content-Type": "image/jpeg"})
        out.append(res["browser_download_url"])
    return out


# ------------------------------------------------------------------------------------- video
def make_video(base, ti, T, ctx, page, settings, log):
    t = T["topic"]
    vdir = os.path.join(base, "video"); os.makedirs(vdir, exist_ok=True)
    plan = T["plan"]
    log("Coordinator", "Recording the voice", stage="Recording the voice", progress=62, force=True)
    sent_by_slide, pieces, cues_meta, voice_problems = {}, [], [], []
    lang_so = settings.get("language") == "so"
    for spec in plan:
        sents = VO.narration_for(spec) if spec["layout"] != "image" else [{"text": x, "bullet": None} for x in spec.get("narration", [])]   # 51
        sent_by_slide[spec["index"]] = sents
        for k, s in enumerate(sents):
            say = VO.speakable(s["text"], settings.get("pronounce"))                                                               # 52
            if not say:
                continue

            def speak(speed):
                return VO.tts_somali(say, settings) if lang_so else VO.tts_english(say, settings["voice"], speed)                 # 53 / 54
            a = speak(settings["voice_speed"])
            a = VO.trim_silence(a, max_pause=0.5)                                                                                  # 57
            a, wpm = VO.control_speed(a, len(re.findall(r"\w+", say)))                                                             # 58
            probs, wer = VO.check_voice(a, say, listen=not lang_so)                                                                # 59
            if probs:
                a = VO.trim_silence(speak(settings["voice_speed"] * 0.95))
                probs, wer = VO.check_voice(a, say, listen=not lang_so)
                if probs:
                    voice_problems.append(f"slide {spec['index']+1}: {', '.join(probs)}")
            pieces.append((spec["index"], k, a))
    track, times = VO.join_audio(pieces)                                                                                            # 60
    track = VO.level(VO.clean_noise(track) if settings.get("clean_voice") else track)                                               # 55 56
    log("Voice", f"{len(pieces)} sentences recorded ({len(track)/VO.SR/60:.1f} min of speech)")
    # storyboard + timing
    sb = VI.storyboard(plan, sent_by_slide)                                                                                         # 61
    intro_s, outro_s = 3.5, 4.0
    scenes = VI.scene_times(sb, times, intro=intro_s)                                                                               # 62
    total = scenes[-1]["t0"] + scenes[-1]["dur"] + outro_s if scenes else intro_s + outro_s
    # state pictures (what is visible at each moment)
    log("Coordinator", "Animating the slides", stage="Animating the video", progress=70, force=True)
    intro_spec, outro_spec = VI.intro_outro_specs(t["title"], t.get("form"), t.get("subject"))                                     # 67
    cards = {}
    for nm, sp in (("intro", intro_spec), ("outro", outro_spec)):
        p = os.path.join(vdir, f"{nm}.png"); SL.render_slide(page, {**sp, "index": -1, "notes": []}, ctx, p); cards[nm] = Image.open(p).convert("RGB")
    timeline = []   # [(t_start, scene_index, image)]
    for sc, s_sb, spec in zip(scenes, sb, plan):
        evs = VI.state_events(sc, s_sb)                                                                                            # 64 65
        state = {"labels": 0 if s_sb["labels"] else None, "bullet": None, "reveal": 0 if s_sb["bullets"] else None, "answer": False}
        if spec["layout"] == "image":
            timeline.append((sc["t0"], sc["index"], Image.open(spec["src"]).convert("RGB").resize((1920, 1080), Image.LANCZOS))); continue

        def snap(st):
            p = os.path.join(vdir, f"st_{ti}_{spec['index']}_{len(timeline)}.png")
            SL.render_slide(page, spec, ctx, p, reveal=st["reveal"] if st["reveal"] is not None else None, now=st["bullet"],
                            reveal_labels=st["labels"] if st["labels"] is not None else None, show_answer=st["answer"] or spec["layout"] != "question")
            return Image.open(p).convert("RGB")
        timeline.append((sc["t0"], sc["index"], snap(state)))
        for e in evs:
            if "labels" in e:
                state["labels"] = e["labels"]
            if "bullet" in e:
                state["bullet"] = e["bullet"]; state["reveal"] = max(state["reveal"] or 0, e["bullet"] + 1)
            if e.get("answer"):
                state["answer"] = True
            timeline.append((e["t"], sc["index"], snap(dict(state))))
        if state["reveal"] is not None and state["reveal"] < s_sb["bullets"]:      # show any remaining bullets before leaving the slide
            state["reveal"] = s_sb["bullets"]; state["bullet"] = None
            timeline.append((sc["t0"] + sc["dur"] - 1.2, sc["index"], snap(dict(state))))
    timeline.sort(key=lambda x: x[0])
    starts = {sc["index"]: sc for sc in scenes}
    focus = {}
    for spec in plan:
        pts = ((spec.get("pic") or {}).get("labels") or {}).get("points", [])
        focus[spec["index"]] = (0.5, 0.5)   # centred, so no text near the edges is ever cut off
    tl_times = [x[0] for x in timeline]
    import bisect
    cache = {}

    def frame(tt):
        if tt < intro_s:
            return VI.crossfade(cards["intro"], timeline[0][2], (tt - (intro_s - 0.6)) / 0.6) if tt > intro_s - 0.6 and timeline else cards["intro"]
        end = total - outro_s
        if tt >= end:
            last = VI.zoom_frame(timeline[-1][2], 1.0, focus=focus.get(timeline[-1][1], (0.5, 0.5))) if timeline else cards["outro"]
            return VI.crossfade(last, cards["outro"], (tt - end) / 0.7)
        i = max(0, bisect.bisect_right(tl_times, tt) - 1)
        t0, si, im = timeline[i]
        sc = starts[si]
        p = (tt - sc["t0"]) / max(0.1, sc["dur"])
        cur = VI.zoom_frame(im, p, focus=focus.get(si, (0.5, 0.5)))                                                              # 63
        if i > 0 and tt - t0 < 0.45:                                                                                              # 66
            pt0, psi, pim = timeline[i - 1]
            psc = starts[psi]
            pp = (tt - psc["t0"]) / max(0.1, psc["dur"]) if psi == si else 1.0
            prev = VI.zoom_frame(pim, min(pp, 1.0), focus=focus.get(psi, (0.5, 0.5)))
            return VI.crossfade(prev, cur, (tt - t0) / (0.45 if psi != si else 0.3))
        return cur
    music = VI.make_music(total) if settings.get("music", True) else np.zeros(int(total * VO.SR), dtype=np.float32)                 # 68
    voice_full = np.concatenate([np.zeros(int(intro_s * VO.SR), dtype=np.float32), track])
    audio = VI.mix(voice_full, music, settings.get("music_volume", 0.08))
    cues = []
    for tm in times:
        s = sent_by_slide[tm["slide"]][tm["sent"]]
        cues.append({"start": tm["start"] + intro_s, "end": tm["end"] + intro_s, "text": re.sub(r"<[^>]+>", " ", s["text"])})
    vtt = VI.subtitles(cues, os.path.join(base, "publish", f"t{ti}_subs.vtt"))                                                     # 69
    log("Coordinator", f"Assembling the video ({total/60:.1f} min)", stage="Assembling the video", progress=78, force=True)
    master = VI.assemble(frame, total, audio, os.path.join(vdir, f"t{ti}_master.mp4"))                                               # 70
    poster = PB.thumbnail(T["rendered"][0]["png"], os.path.join(base, "publish", f"t{ti}_poster.webp"))                              # 83
    return {"master": master, "scenes": [{"index": s["index"], "t0": s["t0"], "dur": s["dur"]} for s in scenes], "times": times, "intro": intro_s,
            "vtt": vtt, "poster": poster, "dur": round(total, 1), "voice_problems": voice_problems}


# =====================================================================================  PUBLISH
def do_publish(base, jid, settings, log):
    pkg = jload(os.path.join(base, "publish", "package.json"))
    if not pkg:
        raise RuntimeError("The built files for this job were not found (they are kept for 90 days). Please press Retry to rebuild.")
    log("Coordinator", "Publishing to Guuleyso", stage="Publishing", progress=92, force=True)
    pub = PB.jload(PB.PUBLISHED, {"topics": {}, "news": [], "hashes": {}}) or {"topics": {}, "news": [], "hashes": {}}
    pub.setdefault("topics", {}); pub.setdefault("news", []); pub.setdefault("hashes", {})
    add_files, checks_urls, done_msgs, video_url = [], [], [], None
    for T in pkg["topics"]:
        tid, new = PB.link_topic(T["syl"], {"subject": T["subject"]}, jid)                                                          # 84
        entry = pub["topics"].get(tid, {"subject": T["syl"]["subject_id"], "form": T["form"], "title": T["title"]})
        entry.update({"subject": T["syl"]["subject_id"], "form": T["form"], "title": entry.get("title") or T["title"], "job": jid, "updated": time.strftime("%Y-%m-%d")})
        if not T.get("existing"):
            dest = os.path.join(ROOT, "img", "studio", tid)
            if os.path.isdir(dest):
                shutil.rmtree(dest)
            os.makedirs(dest)
            sl = []
            for k, s in enumerate(T["slides"]):
                png = os.path.join(base, s["png"])
                pv = PB.phone_images(png, os.path.join(dest, f"{k+1:02d}"))                                                         # 81
                sl.append({"t": s["t"], "img": f"studio/{tid}/{k+1:02d}", "pv": pv})
            entry["slides"] = sl
            add_files.append(os.path.relpath(dest, ROOT))
            checks_urls.append(f"img/studio/{tid}/01s.webp")
        n_slides = len(T["slides"]) if not T.get("existing") else 0
        if T.get("video"):
            v = T["video"]
            name = f"{tid}-job{jid}.mp4"
            vid_src = os.path.join(base, "publish", name); shutil.copy(os.path.join(base, v["file"]), vid_src)
            vdest = os.path.join(ROOT, "img", "studio", tid); os.makedirs(vdest, exist_ok=True)
            shutil.copy(os.path.join(base, v["vtt"]), os.path.join(vdest, "subs.vtt"))
            shutil.copy(os.path.join(base, v["poster"]), os.path.join(vdest, "poster.webp"))
            up = PB.upload(([], "Studio: video file"), video=vid_src)                                                               # 87 (video storage)
            video_url = up["video_url"]
            entry["video"] = {"src": video_url, "vtt": f"img/studio/{tid}/subs.vtt", "poster": f"img/studio/{tid}/poster.webp", "dur": v.get("dur")}
            add_files.append(os.path.relpath(vdest, ROOT)); checks_urls += [f"img/studio/{tid}/poster.webp", video_url]
        pub["topics"][tid] = entry
        item, done = PB.announce(pub, tid, entry["title"], T["subject"], T["form"], video=bool(T.get("video")), n_slides=n_slides)   # 90
        done_msgs.append(done)
    pub["hashes"][pkg["hash"]] = jid
    os.makedirs(os.path.join(ROOT, "studio", "inputs"), exist_ok=True)
    inp = os.path.join(ROOT, "studio", "inputs", f"job-{jid}.txt")
    open(inp, "w", encoding="utf-8").write(pkg.get("input", ""))
    PB.update_app_data(pub)                                                                                                         # 85
    ver = PB.bump_version()                                                                                                         # 86
    marker = f'"job":{jid},'
    up = PB.upload((add_files + ["studio_data.js", "studio/published.json", os.path.relpath(inp, ROOT), "img/studio/library",
                                 "student.html", "parent.html", "admin.html", "sw.js"], f"Studio job {jid}: " + "; ".join(done_msgs)[:200]))   # 87
    log("Uploader", f"sent to GitHub (app version {ver}); waiting for the live site", stage="Checking the live app", progress=96, force=True)
    lc = PB.live_check(marker, checks_urls)                                                                                         # 88
    if not lc["ok"]:
        PB.rollback(up["commit"], lc["detail"])                                                                                     # 89
        raise RuntimeError("Live check failed, so the change was undone: " + lc["detail"])
    msg = " · ".join(done_msgs)
    log("Announcement maker", msg, stage="Done ✓", progress=100, force=True)
    api("update", {"id_": jid, "u": {"status": "published", "stage": "Done ✓", "progress": 100, "result": {"done": msg, "version": ver, "video": video_url}}})
    return msg


# =====================================================================================  FEATURE CHECK
def run_feature_check(jid, log):
    from . import content, pictures, improve, slides, voice, video, quality, publish, health   # noqa: register all parts
    miss = missing()
    rows = run_selftests(log=lambda m: print(m, flush=True))
    ok = sum(r["ok"] for r in rows)
    api("report", {"kind_": "features", "b": {"t": time.strftime("%Y-%m-%d %H:%M"), "passed": ok, "total": 100, "missing": miss, "rows": rows}})
    msg = f"Feature check: {ok}/100 parts working" + ("" if ok == 100 else " (see the list for the ones that failed)")
    log("Coordinator", msg, stage=msg, progress=100, force=True)
    api("update", {"id_": jid, "u": {"status": "published" if ok == 100 else "failed", "stage": msg, "progress": 100, "result": {"done": msg, "passed": ok}}})
    return ok


# =====================================================================================  DAILY
def phase_daily(kind="daily", **kw):
    ensure_browser()
    a = HL.analytics(7 if kind == "daily" else 30)
    data = content.app_data(refresh=True)
    titles = {t["id"]: t["title"] for s in data["subjects"] for t in s["topics"]}
    pub = PB.jload(PB.PUBLISHED, {}) or {}
    todo = core.topics_to_do(data, pub)                                                                                            # 2
    health = {}
    try:
        health["speed"] = HL.speed_test()                                                                                          # 96
    except Exception as e:
        health["speed"] = {"error": str(e)[:200]}
    try:
        health["links"] = HL.broken_links()                                                                                        # 97
    except Exception as e:
        health["links"] = {"error": str(e)[:200], "broken": []}
    ins = HL.insights(a, titles, [f"{t['title']} (F{t['form']} {t['subject']})" for t in todo if "slides" in t["needs"]])              # 100
    today = time.strftime("%Y-%m-%d")
    pubs = [f"{v['title']}" for v in pub.get("topics", {}).values() if v.get("updated") == today]
    rep = core.daily_report(a, ("Published today: " + ", ".join(pubs)) if pubs else "Nothing new published today", health, ins, todo)   # 10
    rep["todo"] = todo[:200]
    rep["schedule"] = core.schedule_info()                                                                                          # 3
    api("report", {"kind_": kind, "b": rep})
    try:
        rep["backup"] = core.backup()                                                                                              # 8
    except Exception as e:
        print("backup failed:", e)
    print(json.dumps(rep, indent=1, ensure_ascii=False)[:3000])
    return rep
