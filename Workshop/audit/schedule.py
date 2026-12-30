"""Prioritize individual findings while retaining the complete mapping in textures.jsonl."""
import csv
from collections import defaultdict

from manifest import read, TESTS


def schedule(output):
    rows = defaultdict(list)
    for entry in read(output, "textures"):
        rows[entry["group"]].append(entry)
    plan = []
    for case in read(output, "cases"):
        members = rows[case["group"]]
        sample = next(r for r in members if r["id"] == case["sample"])
        tests = set(case["tests"])
        flags = set(sample["flags"])
        if sample["errors"] or any(f.startswith("dropped-") for f in flags):
            priority = 0
        elif "region-empty" in flags or {"tinted", "added-color"} <= flags or "composition" in tests:
            priority = 1
        elif "unresolved" in tests and not sample["blocks"] and not sample["owners"]:
            priority = 3
        else:
            priority = 2
        surface = "world"
        if tests & {"connected", "custom-block", "entity", "equipment", "particle", "tint"} or sample["blocks"]:
            surface = "world"
        elif "gui" in tests:
            surface = "screen"
        elif "composition" in tests:
            surface = "reload"
        elif "unresolved" in tests:
            surface = "trace"
        elif "item-layer" in flags:
            surface = "inventory"
        plan.append((priority, surface, sample["id"], case["group"], len(members), case["block"] or "",
                     case["model"] or "", " ".join(sorted(flags)), " ".join(case["tests"]),
                     " ".join(TESTS[t] for t in case["tests"])))
    with (output / "checks.csv").open("w", newline="", encoding="utf8") as stream:
        writer = csv.writer(stream)
        writer.writerow(("priority", "surface", "texture", "group", "members", "block", "model", "flags",
                         "checks", "steps"))
        writer.writerows(sorted(plan))
    # Seed the first session with one case per namespace and behaviour, favouring known placement IDs.
    selected = {}
    for row in sorted(plan, key=lambda r: (r[0], not r[5], -r[4], r[2])):
        if row[1] == "trace":
            continue
        for check in row[8].split():
            if check not in {"geometry", "unresolved", "metadata"}:
                selected.setdefault((row[2].split(":")[0], check), row)
    with (output / "first-pass.csv").open("w", newline="", encoding="utf8") as stream:
        writer = csv.writer(stream)
        writer.writerow(("priority", "surface", "texture", "group", "members", "block", "model", "flags",
                         "checks", "steps"))
        writer.writerows(sorted(set(selected.values())))
