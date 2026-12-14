"""Team B: Notes and content (parts 11–20). Your words are never changed: these parts only read, sort and check."""
import base64, io, json, os, re, subprocess, threading, http.server, functools, socketserver
from .registry import part, selftest
from .util import ROOT, norm_text, jload, jdump, WORK

# ---------------------------------------------------------------- 11 Notes reader
NORMALISE = [  # common ways people write slides, turned into the Studio format (only markers change, never your words)
    (re.compile(r"^\s*(?:slide|scene)\s*\d+\s*[:.\-–]\s*(.+)$", re.I), "* {0}"),
    (re.compile(r"^\s*(?:image|picture|pic|photo)\s*(?:description)?\s*[:\-–]\s*(.+)$", re.I), "IMAGE {0}"),
    (re.compile(r"^\s*(?:topic)\s*[:\-–]\s*(.+)$", re.I), "# {0}"),
    (re.compile(r"^\s*(?:subject)\s*[:\-–]\s*(.+)$", re.I), "@ {0}"),
    (re.compile(r"^\s*(?:narration|voice|script|say)\s*[:\-–]\s*(.+)$", re.I), "> {0}"),
    (re.compile(r"^\s*(?:question)\s*[:\-–]\s*(.+)$", re.I), "? {0}"),
    (re.compile(r"^\s*(?:answer|model answer)\s*[:\-–]\s*(.+)$", re.I), "! {0}"),
    (re.compile(r"^\s*[•●▪◦‣∙·]\s*(.+)$"), "- {0}"),
    (re.compile(r"^\s*\*\s+(?=\S)(?!.*\|\s*IMAGE)(.+)$"), None),   # keep '* Title' as is
]


@part(11)
def read_notes(text=None, file_b64=None, file_name=""):
    """Read pasted notes, or a Word (.docx), PDF or text file, into plain lines in the Studio format."""
    if file_b64:
        raw = base64.b64decode(file_b64)
        ext = os.path.splitext(file_name.lower())[1]
        if ext == ".docx":
            import docx  # python-docx
            d = docx.Document(io.BytesIO(raw))
            lines = []
            for p in d.paragraphs:
                t = p.text
                style = (p.style.name or "").lower() if p.style else ""
                if "list" in style and t and not t.lstrip().startswith(("-", "*", "#", "@", "?", "!", ">", "~", "|", "=")):
                    t = "- " + t
                lines.append(t)
            for tb in d.tables:
                for r in tb.rows:
                    lines.append("| " + " | ".join(c.text.strip() for c in r.cells) + " |")
            text = "\n".join(lines)
        elif ext == ".pdf":
            import pdfplumber
            with pdfplumber.open(io.BytesIO(raw)) as pdf:
                text = "\n".join((pg.extract_text() or "") for pg in pdf.pages)
        else:
            text = raw.decode("utf-8", "replace")
    text = (text or "").replace("\r\n", "\n").replace("\r", "\n")
    out = []
    for line in text.split("\n"):
        s = line.rstrip()
        for rx, fmt in NORMALISE:
            m = rx.match(s)
            if m and fmt:
                s = fmt.format(m.group(1).strip())
                break
        out.append(s)
    # "IMAGE ..." lines join the slide title above them: "* Title | IMAGE: ..."
    res = []
    for s in out:
        if s.startswith("IMAGE ") and res and res[-1].startswith("* ") and "| IMAGE" not in res[-1]:
            res[-1] = res[-1] + " | IMAGE: " + s[6:].strip()
        else:
            res.append(s)
    return "\n".join(res)


@selftest(11)
def _t11():
    t = read_notes("Subject: Biology\nTopic: 1 | The Microscope\nSlide 1: Parts\nImage: a microscope; labels: stage, eyepiece\n• Eyepiece: lens you look through")
    assert "@ Biology" in t and "# 1 | The Microscope" in t and "* Parts | IMAGE: a microscope; labels: stage, eyepiece" in t and "- Eyepiece: lens you look through" in t, t
    import docx
    d = docx.Document(); d.add_paragraph("* Slide A | IMAGE: x"); d.add_paragraph("Point one", style="List Bullet")
    b = io.BytesIO(); d.save(b)
    t2 = read_notes(file_b64=base64.b64encode(b.getvalue()).decode(), file_name="n.docx")
    assert "- Point one" in t2, t2
    return "reads pasted notes and Word files; converts 'Slide 1:', 'Image:', bullets into the Studio format"


# ---------------------------------------------------------------- 12 Topic splitter
@part(12)
def split_topics(text, default_subject="", default_form=None, default_title=""):
    """Split notes into topics ('# Form | Title') and slides ('* Title | IMAGE: ...')."""
    topics, subject, cur, sl = [], default_subject, None, None

    def new_topic(form, title):
        return {"subject": subject, "form": form, "title": title, "subtitle": "", "topic_id": None,
                "slides": [], "questions": [], "glossary": {}, "keywords": []}

    for raw in text.split("\n"):
        line = raw.strip()
        if not line:
            continue
        if line.startswith("@ "):
            subject = line[2:].strip()
            if cur:
                cur["subject"] = cur["subject"] or subject
            continue
        if line.startswith("# "):
            body = line[2:].strip()
            m = re.match(r"^(\d)\s*\|\s*(.+)$", body)
            form, title = (int(m.group(1)), m.group(2).strip()) if m else (default_form, body)
            cur = new_topic(form, title); topics.append(cur); sl = None
            continue
        if cur is None:
            cur = new_topic(default_form, default_title or "Untitled topic"); topics.append(cur)
        if line.upper().startswith("TOPIC_ID:"):
            cur["topic_id"] = line.split(":", 1)[1].strip(); continue
        if line.startswith("= "):
            cur["subtitle"] = line[2:].strip(); continue
        if line.startswith("* "):
            title, image = line[2:], ""
            if "|" in title:
                title, image = title.split("|", 1)
            sl = {"title": title.strip(), "image_raw": image.strip(), "notes": [], "table": [], "narration": [], "kind": "notes"}
            cur["slides"].append(sl); continue
        if line.startswith("? "):
            body = line[2:]
            ref, q = (body.split("|", 1) if "|" in body else ("", body))
            cur["questions"].append({"ref": ref.strip(), "q": q.strip(), "answer": "", "source": "you"}); continue
        if line.startswith("! ") and cur["questions"]:
            cur["questions"][-1]["answer"] = (cur["questions"][-1]["answer"] + " " + line[2:].strip()).strip(); continue
        if line.startswith("~ "):
            if "=" in line:
                k, v = line[2:].split("=", 1)
                cur["glossary"][k.strip()] = v.strip()
            continue
        if line.startswith("> "):
            if sl is None:
                sl = {"title": cur["title"], "image_raw": "", "notes": [], "table": [], "narration": [], "kind": "notes"}
                cur["slides"].append(sl)
            sl["narration"].append(line[2:].strip()); continue
        if line.startswith("|") and sl is not None:
            cells = [c.strip() for c in line.strip("|").split("|")]
            if not all(re.fullmatch(r":?-{2,}:?", c) for c in cells if c):
                sl["table"].append(cells)
            continue
        if line.startswith("- ") and sl is not None:
            sl["notes"].append(line[2:].strip()); continue
        if sl is not None:  # a plain line continues the slide notes, kept exactly
            sl["notes"].append(line)
    for t in topics:
        t["subject"] = t["subject"] or default_subject
    return topics


@selftest(12)
def _t12():
    t = split_topics("@ Biology\n# 1 | A\n* S1 | IMAGE: x\n- n1\n# 2 | B\n* S2\n- n2\n| a | b |\n|---|---|\n| c | d |\n? 2019 P2 Q5 | Define a gene.\n! A section of DNA.")
    assert len(t) == 2 and t[1]["form"] == 2 and t[1]["slides"][0]["table"] == [["a", "b"], ["c", "d"]] and t[1]["questions"][0]["answer"] == "A section of DNA.", t
    return "splits notes into topics, slides, tables, questions and answers"


# ---------------------------------------------------------------- helpers: read the live Guuleyso app's topics and question bank
_APP_CACHE = os.path.join(WORK, "app_data.json")


def app_data(refresh=False):
    """Open the Guuleyso student app (from this repo) in a real browser and read SUBJECTS, TOPICS and the question bank."""
    if not refresh and os.path.exists(_APP_CACHE):
        return jload(_APP_CACHE)
    from playwright.sync_api import sync_playwright
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=ROOT)
    srv = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page()
            pg.route("**/*supabase.co/**", lambda r: r.fulfill(status=200, body='{"error":"offline"}'))
            pg.goto(f"http://127.0.0.1:{port}/student.html")
            pg.wait_for_function("typeof SUBJECTS!=='undefined' && SUBJECTS.every(s=>s.topics&&s.topics.length)", timeout=60000)
            pg.wait_for_timeout(2500)
            data = pg.evaluate("""()=>({subjects:SUBJECTS.map(s=>({id:s.id,name:s.name,topics:(s.topics||[]).map((t,i)=>({id:t.id||(s.id+'_'+i),form:t.form,title:t.title,ready:!!TOPICS[t.id||(s.id+'_'+i)]}))})),
              questions:Object.fromEntries(Object.entries(Q).map(([k,q])=>[k,{ref:q.ref||'',real:!!q.real,q:String(q.q),o:(q.o||[]).map(String),a:q.a,why:String(q.why||''),topic:q.topic||'',d:(q.d&&window.PD&&PD[q.d])?String(PD[q.d]):''}]))})""")
            b.close()
    finally:
        srv.shutdown()
    jdump(data, _APP_CACHE)
    return data


# ---------------------------------------------------------------- 13 Syllabus checker
def _words(s):
    return set(w for w in re.findall(r"[a-z]{3,}", s.lower()) if w not in {"the", "and", "for", "with", "how", "their", "its", "from", "into"})


@part(13)
def syllabus_check(topic, data=None):
    """Find which Guuleyso topic this is (same subject and form), or report that it is a new topic."""
    data = data or app_data()
    sname = topic["subject"].lower()
    subj = next((s for s in data["subjects"] if s["id"] == sname or s["name"].lower() == sname or s["id"].startswith(sname[:4])), None)
    if not subj:
        return {"subject_id": None, "match": None, "note": f"Subject '{topic['subject']}' is not in Guuleyso yet"}
    if topic.get("topic_id"):
        m = next((t for t in subj["topics"] if t["id"] == topic["topic_id"]), None)
        if m:
            return {"subject_id": subj["id"], "match": m, "score": 1.0, "note": "You chose the topic"}
    want, best, score = _words(topic["title"]), None, 0.0
    for t in subj["topics"]:
        if topic.get("form") and t["form"] != topic["form"]:
            continue
        w = _words(t["title"])
        s = len(want & w) / max(1, len(want | w))
        if norm_text(t["title"]).lower() == norm_text(topic["title"]).lower():
            s = 1.0
        if s > score:
            best, score = t, s
    if best and score >= 0.34:
        return {"subject_id": subj["id"], "match": best, "score": round(score, 2), "note": f"Matches Guuleyso topic '{best['title']}'"}
    return {"subject_id": subj["id"], "match": None, "score": round(score, 2),
            "note": f"New topic: not in the Guuleyso {subj['name']} Form {topic.get('form')} list yet; it will be added"}


@selftest(13)
def _t13():
    data = {"subjects": [{"id": "biology", "name": "Biology", "topics": [{"id": "biology_12", "form": 2, "title": "Respiration", "ready": True},
                                                                            {"id": "biology_1", "form": 1, "title": "The Light Microscope", "ready": False}]}], "questions": {}}
    a = syllabus_check({"subject": "Biology", "form": 1, "title": "The light microscope", "topic_id": None}, data)
    b = syllabus_check({"subject": "Biology", "form": 4, "title": "Evolution", "topic_id": None}, data)
    assert a["match"]["id"] == "biology_1" and b["match"] is None, (a, b)
    return "matches 'The light microscope' to biology_1; reports 'Evolution' as a new topic"


# ---------------------------------------------------------------- 14 Past-question finder
@part(14)
def find_past_questions(topic, topic_id, data=None, limit=40):
    """Collect the national exam questions already in Guuleyso for this topic, word for word."""
    data = data or app_data()
    out = []
    for qid, q in data["questions"].items():
        if topic_id and q.get("topic") == topic_id and q.get("real"):
            ans = q["o"][q["a"]] if isinstance(q.get("a"), int) and q["a"] < len(q["o"]) else ""
            out.append({"id": qid, "ref": q["ref"], "q": q["q"], "options": q["o"], "answer": ans, "why": q["why"], "source": "national exam", "diagram": q.get("d", "")})
    out.sort(key=lambda x: x["ref"])
    return out[:limit]


@selftest(14)
def _t14():
    data = {"subjects": [], "questions": {"b1": {"ref": "2019 Q3", "real": True, "q": "Which organelle releases energy?", "o": ["Nucleus", "Mitochondrion"], "a": 1, "why": "Respiration.", "topic": "biology_2"},
                                           "b2": {"ref": "", "real": False, "q": "practice", "o": ["a"], "a": 0, "why": "", "topic": "biology_2"}}}
    r = find_past_questions({}, "biology_2", data)
    assert len(r) == 1 and r[0]["answer"] == "Mitochondrion" and r[0]["q"] == "Which organelle releases energy?"
    return "finds real national exam questions for the topic, exact wording, with the correct answer"


# ---------------------------------------------------------------- 15 Key-words extractor
@part(15)
def extract_keywords(topic, max_n=16):
    """Exam words come from your notes: the words before a colon ('Diaphragm: controls light') and words in (brackets)."""
    seen, out = set(), []
    for sl in topic["slides"]:
        for n in sl["notes"]:
            for m in re.finditer(r"(?:^|[.;]\s+)([A-Z][\w\- ()’']{2,40}?):\s+([^.;]+)", n):
                term = re.sub(r"\s*\(.*?\)\s*", " ", m.group(1)).strip()
                if 2 < len(term) < 40 and term.lower() not in seen:
                    seen.add(term.lower()); out.append({"term": term, "meaning": m.group(2).strip(), "slide": sl["title"]})
    return out[:max_n]


@selftest(15)
def _t15():
    k = extract_keywords({"slides": [{"title": "Parts", "notes": ["Stage: flat platform that holds the slide. Stage clips: keep the slide in position."]}]})
    assert [x["term"] for x in k] == ["Stage", "Stage clips"], k
    return "found exam words 'Stage' and 'Stage clips' with their meanings"


# ---------------------------------------------------------------- 16 Word-for-word guard
@part(16)
def word_guard(expected_lines, rendered_text):
    """Every line of your notes must appear in the slide exactly (spacing aside). Returns the lines that are missing or changed."""
    got = norm_text(rendered_text)
    return [l for l in expected_lines if norm_text(l) and norm_text(l) not in got]


@selftest(16)
def _t16():
    assert word_guard(["Cells are small."], "Title Cells are  small. more") == []
    assert word_guard(["Cells are small."], "Cells are tiny.") == ["Cells are small."]
    return "accepts exact text and catches a changed word"


# ---------------------------------------------------------------- 17 Image-description reader
@part(17)
def read_image_description(raw):
    """'IMAGE: realistic microscope; labels: eyepiece, stage' → description + labels + picture type."""
    raw = (raw or "").strip()
    if not raw:
        return {"kind": "none", "prompt": "", "labels": [], "raw": ""}
    body = re.sub(r"^IMAGE\s*:\s*", "", raw, flags=re.I).strip()
    labels = []
    m = re.search(r";?\s*labels?\s*:\s*(.+)$", body, re.I)
    if m:
        labels = [x.strip() for x in re.split(r",(?![^()]*\))", m.group(1)) if x.strip()]
        body = body[:m.start()].strip().rstrip(";").strip()
    kind = "ai"
    low = body.lower()
    if low.startswith("photo:") or low.startswith("real photo"):
        kind = "photo"; body = re.sub(r"^(photo:|real photo( of)?)\s*", "", body, flags=re.I)
    elif low.startswith(("chalkboard", "diagram:", "flowchart", "flow chart", "timeline", "worked example", "table")):
        kind = "diagram"
    elif low.startswith("none"):
        kind = "none"
    return {"kind": kind, "prompt": body, "labels": labels, "raw": raw}


@selftest(17)
def _t17():
    d = read_image_description("IMAGE: realistic labelled compound light microscope; labels: eyepiece lens, stage clips (2), base")
    assert d["prompt"] == "realistic labelled compound light microscope" and d["labels"] == ["eyepiece lens", "stage clips (2)", "base"] and d["kind"] == "ai", d
    assert read_image_description("IMAGE: chalkboard worked example: ×10 × ×40 = ×400")["kind"] == "diagram"
    return "separates picture description, labels and picture type exactly as written"


# ---------------------------------------------------------------- 18 Slide planner
MAX_LINES = 5
MAX_CHARS = 520


@part(18)
def plan_slides(topic, past_questions=None, keywords=None):
    """Decide each slide's layout. Long notes continue on a second slide; nothing is cut or reworded."""
    first_img = read_image_description(topic["slides"][0]["image_raw"]) if topic["slides"] else {"kind": "none", "prompt": "", "labels": []}
    plan = [{"layout": "title", "title": topic["title"], "subtitle": topic.get("subtitle", ""),
             "image": {**first_img, "labels": []},
             "notes": [], "narration": [], "num": None}]
    num = 0
    for i, sl in enumerate(topic["slides"]):
        img = read_image_description(sl["image_raw"])
        num += 1
        chunks, cur, size = [], [], 0
        for n in sl["notes"]:
            if cur and (len(cur) >= MAX_LINES or size + len(n) > MAX_CHARS):
                chunks.append(cur); cur, size = [], 0
            cur.append(n); size += len(n)
        chunks.append(cur)
        for k, ch in enumerate(chunks):
            layout = "table" if sl["table"] and k == len(chunks) - 1 else ("notes_left" if num % 2 else "notes_right")
            if img["kind"] == "diagram":
                layout = "diagram"
            plan.append({"layout": layout, "title": sl["title"] + (" (continued)" if k else ""), "num": num, "image": img if k == 0 else {**img, "reuse": True},
                         "notes": ch, "table": sl["table"] if layout == "table" else [], "narration": sl["narration"] if k == 0 else []})
    for q in (past_questions or []) + topic.get("questions", []):
        plan.append({"layout": "question", "title": "Past national exam question", "question": q, "image": {"kind": "none", "prompt": "", "labels": []}, "notes": [], "narration": []})
    if keywords:
        plan.append({"layout": "keywords", "title": "Key exam words", "keywords": keywords, "image": {"kind": "none", "prompt": "", "labels": []}, "notes": [], "narration": []})
    for i, p in enumerate(plan):
        p["index"] = i
    return plan


@selftest(18)
def _t18():
    t = {"title": "T", "subtitle": "", "questions": [], "slides": [{"title": "A", "image_raw": "IMAGE: x", "notes": [f"line {i}" for i in range(8)], "table": [], "narration": []}]}
    p = plan_slides(t)
    assert [x["layout"] for x in p] == ["title", "notes_left", "notes_left"] and p[2]["title"] == "A (continued)" and sum(len(x["notes"]) for x in p) == 8
    return "plans title + notes slides; 8 long notes split over 2 slides with every line kept"


# ---------------------------------------------------------------- 19 Spelling checker
SCIENCE_OK = set("""mitochondria mitochondrion chloroplast chloroplasts cytoplasm nucleolus organelle organelles ribosome ribosomes golgi
eukaryotic prokaryotic photosynthesis glucose haemoglobin oxyhaemoglobin phagocyte phagocytes lymphocyte lymphocytes cellulose tonoplast
somaliland somali hargeisa berbera sorghum acacia frankincense camel camels iodine methylene micrometres µm diaphragm condenser eyepiece
nosepiece epidermis stomata xylem phloem transpiration osmosis diffusion enzyme enzymes substrate denatured mrs gren""".split())


BRIT = [("tre", "ter"), ("our", "or"), ("ise", "ize"), ("ised", "ized"), ("ising", "izing"), ("isation", "ization"), ("yse", "yze"),
        ("ae", "e"), ("oe", "e"), ("ogue", "og"), ("lled", "led"), ("lling", "ling"), ("mme", "m"), ("ence", "ense")]


def _british_ok(w, sp):
    """British spellings (centre, colour, organise, haemoglobin) are correct in Somaliland schools."""
    for a, b in BRIT:
        if a in w and not sp.unknown([w.replace(a, b)]):
            return True
    return False


@part(19)
def spell_check(topic):
    """Flags words that may be misspelt. It never changes them: you decide."""
    from spellchecker import SpellChecker
    sp = SpellChecker(distance=1)
    sp.word_frequency.load_words(SCIENCE_OK)
    flagged = {}
    for sl in topic["slides"]:
        for line in [sl["title"]] + sl["notes"]:
            for w in re.findall(r"[A-Za-z][a-z]{3,}", line):
                lw = w.lower()
                if lw in SCIENCE_OK or w[0].isupper() and line.find(w) > 0:
                    continue
                if sp.unknown([lw]) and not _british_ok(lw, sp):
                    c = sp.correction(lw)
                    if c and c != lw:
                        flagged[w] = c
    return flagged


@selftest(19)
def _t19():
    f = spell_check({"slides": [{"title": "Cells", "notes": ["The nucleus controlls the cell. Mitochondria release energy."]}]})
    assert "controlls" in f and "Mitochondria" not in f, f
    g = spell_check({"slides": [{"title": "x", "notes": ["the centre of the colour organisation"]}]})
    assert g == {}, g
    return "flagged 'controlls' (suggests 'controls'); accepts science words and British spellings (centre, colour)"


# ---------------------------------------------------------------- 20 Somali glossary
@part(20)
def somali_glossary(topic, settings):
    """Somali meanings for key terms, ONLY from your glossary lines ('~ term = meaning') or your saved glossary. Nothing is machine-translated."""
    g = dict(settings.get("glossary") or {})
    g.update(topic.get("glossary") or {})
    text = " ".join(" ".join([s["title"]] + s["notes"]) for s in topic["slides"]).lower()
    return {k: v for k, v in g.items() if k.lower() in text}


@selftest(20)
def _t20():
    g = somali_glossary({"glossary": {"cell": "unug"}, "slides": [{"title": "The cell", "notes": ["A cell has a nucleus"]}]}, {"glossary": {"nucleus": "xudun", "liver": "beer"}})
    assert g == {"nucleus": "xudun", "cell": "unug"}, g
    return "uses only your own Somali meanings, and only for terms on the slides"
