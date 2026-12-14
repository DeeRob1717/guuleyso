"""The register of all 100 parts of Guuleyso Studio.

Every part is a real Python function marked with @part(number). The feature check (selftest.py)
fails if any of the 100 numbers has no function or no self-test, so no part can be forgotten.
"""
import time, traceback

TEAMS = {
    "A": "Control centre", "B": "Notes and content", "C": "Picture making", "D": "Picture improving",
    "E": "Slide building", "F": "Voice", "G": "Video making", "H": "Quality gate",
    "I": "Publishing to Guuleyso", "J": "App health and analytics",
}

NAMES = {
    1: "Coordinator", 2: "Topic queue", 3: "Scheduler", 4: "Job tracker", 5: "Retry handler",
    6: "Settings file", 7: "Folder organiser", 8: "Backup maker", 9: "Log keeper", 10: "Daily report",
    11: "Notes reader", 12: "Topic splitter", 13: "Syllabus checker", 14: "Past-question finder", 15: "Key-words extractor",
    16: "Word-for-word guard", 17: "Image-description reader", 18: "Slide planner", 19: "Spelling checker", 20: "Somali glossary",
    21: "Prompt builder", 22: "Style keeper", 23: "Image generator", 24: "Multi-version maker", 25: "Best-picture picker",
    26: "Diagram drawer", 27: "Free image finder", 28: "Licence checker", 29: "Bad-image catcher", 30: "Picture library",
    31: "Enlarger", 32: "Detail adder", 33: "Sharpener", 34: "Colour balancer", 35: "Background remover",
    36: "Cropper", 37: "Label writer", 38: "Shadow and border styler", 39: "Face and hand fixer", 40: "Final picture check",
    41: "Template keeper", 42: "Title slide maker", 43: "Notes slide maker", 44: "Diagram slide maker", 45: "Table slide maker",
    46: "Past-question slide maker", 47: "Answer slide maker", 48: "Text-fit checker", 49: "Slide exporter", 50: "Slide preview sheet",
    51: "Narration writer", 52: "Pronunciation dictionary", 53: "English voice", 54: "Somali voice", 55: "Noise cleaner",
    56: "Volume leveller", 57: "Silence trimmer", 58: "Speed controller", 59: "Voice checker", 60: "Audio joiner",
    61: "Storyboard maker", 62: "Scene timer", 63: "Zoom and pan animator", 64: "Label pop-in animator", 65: "Arrow and highlight animator",
    66: "Transition maker", 67: "Intro and outro maker", 68: "Background music adder", 69: "Subtitle maker", 70: "Video assembler",
    71: "Notes match check", 72: "Question match check", 73: "Picture quality score", 74: "Slide readability check", 75: "Video playback check",
    76: "Sound-sync check", 77: "Video length check", 78: "File size check", 79: "Duplicate check", 80: "Review list",
    81: "Phone image maker", 82: "Video compressor", 83: "Thumbnail maker", 84: "Topic linker", 85: "App updater",
    86: "Version bumper", 87: "Uploader", 88: "Live check", 89: "Rollback", 90: "Announcement maker",
    91: "Visit counter", 92: "Video watch tracker", 93: "Daily users counter", 94: "Popular topics ranking", 95: "Question results tracker",
    96: "Speed tester", 97: "Broken-link finder", 98: "Error catcher", 99: "Analytics dashboard", 100: "Weekly insight report",
}

PARTS = {}   # number -> {"fn": function, "test": function or None, "name": str, "team": letter}


def team_of(n):
    return "ABCDEFGHIJ"[(n - 1) // 10]


def part(n):
    """Mark a function as part n of the 100."""
    def deco(fn):
        assert n in NAMES, n
        PARTS.setdefault(n, {"name": NAMES[n], "team": team_of(n), "test": None})
        PARTS[n]["fn"] = fn
        fn.part_no = n
        return fn
    return deco


def selftest(n):
    """Mark the self-test of part n. It must return a short text describing what it proved, or raise."""
    def deco(fn):
        PARTS.setdefault(n, {"name": NAMES[n], "team": team_of(n)})
        PARTS[n]["test"] = fn
        return fn
    return deco


def missing():
    return [n for n in range(1, 101) if n not in PARTS or not PARTS[n].get("fn") or not PARTS[n].get("test")]


def run_selftests(only=None, log=print):
    rows = []
    for n in range(1, 101):
        if only and n not in only:
            continue
        p = PARTS.get(n, {})
        row = {"n": n, "name": NAMES[n], "team": TEAMS[team_of(n)], "ok": False, "proof": "", "sec": 0}
        if not p.get("fn"):
            row["proof"] = "MISSING: no code for this part"
        elif not p.get("test"):
            row["proof"] = "MISSING: no self-test for this part"
        else:
            t = time.time()
            try:
                row["proof"] = str(p["test"]())[:400]
                row["ok"] = True
            except Exception as e:  # noqa
                row["proof"] = ("FAILED: " + "".join(traceback.format_exception_only(type(e), e)).strip())[:400]
            row["sec"] = round(time.time() - t, 1)
        log(f"{'✓' if row['ok'] else '✗'} {n:3d} {row['name']}: {row['proof'][:160]}")
        rows.append(row)
    return rows
