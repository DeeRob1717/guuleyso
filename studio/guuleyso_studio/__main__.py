"""python -m guuleyso_studio <plan|images|build|daily|weekly|selftest> [options]"""
import argparse, json, sys
from . import registry, core, content, pictures, improve, slides, voice, video, quality, publish, health, pipeline  # noqa: registers all 100 parts

ap = argparse.ArgumentParser()
ap.add_argument("phase")
ap.add_argument("--job")
ap.add_argument("--shard", default="0")
ap.add_argument("--mode", default="build")
ap.add_argument("--only", default="")
a = ap.parse_args()
if a.phase == "plan":
    core.coordinate("plan")
elif a.phase == "images":
    core.coordinate("images", job_id=a.job, shard=a.shard)
elif a.phase == "build":
    core.coordinate("build", job_id=a.job, mode=a.mode)
elif a.phase in ("daily", "weekly"):
    core.coordinate("daily", kind=a.phase)
elif a.phase == "selftest":
    only = [int(x) for x in a.only.split(",") if x] or None
    rows = registry.run_selftests(only=only)
    print(f"PASSED {sum(r['ok'] for r in rows)}/{len(rows)}; missing parts: {registry.missing()}")
    json.dump(rows, open("selftest.json", "w"), indent=1)
    sys.exit(0 if all(r["ok"] for r in rows) else 1)
