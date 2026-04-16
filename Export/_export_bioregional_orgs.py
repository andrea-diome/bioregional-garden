#!/usr/bin/env python3
"""One-off export: Bioregional org markdown -> CSV. Run from repo root or any cwd."""

from __future__ import annotations

import csv
import re
import sys
from pathlib import Path

import yaml

WORKSPACE = Path(__file__).resolve().parents[2]
EDITING_STATUS = (
    WORKSPACE
    / "Bioregional Observatory"
    / "1 Data Standards"
    / "Bioregional Organizations – Editing Status.md"
)
ORG_ROOT = WORKSPACE / "Bioregional Observatory" / "4 Bioregional Organizations"
OUT_CSV = (
    WORKSPACE
    / "Bioregional Observatory"
    / "Export"
    / "bioregional_organizations_export.csv"
)

CANONICAL = [
    "title",
    "source_file",
    "id",
    "type",
    "category",
    "website",
    "description",
    "place",
    "location_lat",
    "location_lng",
    "bioregional_context",
    "activities",
    "patterns",
    "network_affiliation",
    "links",
]

STANDARD_YAML_KEYS = {
    "status",
    "location",
    "network-affiliation",
    "id",
    "type",
    "category",
    "website",
    "description",
    "place",
    "bioregional_context",
    "activities",
    "patterns",
    "links",
}


def parse_case_study_orgs(status_path: Path) -> set[str]:
    text = status_path.read_text(encoding="utf-8")
    start = text.index("### With Case Studies")
    end = text.index("### No Case Studies", start)
    section = text[start:end]
    orgs: set[str] = set()
    for line in section.splitlines():
        line = line.strip()
        if not line.startswith("|"):
            continue
        parts = [p.strip() for p in line.split("|")]
        if len(parts) < 3:
            continue
        cell = parts[1]
        m = re.search(r"\[\[([^\]]+)\]\]", cell)
        if not m:
            continue
        inner = m.group(1).strip()
        base = inner.split("/")[-1].strip()
        orgs.add(base)
    return orgs


def split_frontmatter(raw: str) -> tuple[str | None, str]:
    if not raw.startswith("---"):
        return None, raw
    lines = raw.split("\n")
    if not lines[0].strip() == "---":
        return None, raw
    end = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end = i
            break
    if end is None:
        return None, raw
    fm = "\n".join(lines[1:end])
    body = "\n".join(lines[end + 1 :])
    return fm, body


def h2_index(lines: list[str], name: str) -> int | None:
    """First line index where stripped H2 equals ## {name} (optional trailing #)."""
    prefix = "## " + name
    for i, line in enumerate(lines):
        s = line.strip().rstrip("#").strip()
        if s == prefix:
            return i
    return None


def extract_background_vision(body: str) -> tuple[str, str]:
    lines = body.split("\n")
    bg_i = h2_index(lines, "Background")
    act_i = h2_index(lines, "Activities")
    vl_i = h2_index(lines, "Vision and Legacy")
    src_i = h2_index(lines, "Sources")

    if bg_i is None:
        bg_text = ""
    else:
        if act_i is not None and act_i > bg_i:
            end = act_i
        else:
            cands = [x for x in (vl_i, src_i, len(lines)) if x is not None and x > bg_i]
            end = min(cands) if cands else len(lines)
        bg_text = "\n".join(lines[bg_i:end]).rstrip()

    if vl_i is None:
        vl_text = ""
    else:
        if src_i is not None and src_i > vl_i:
            end = src_i
        else:
            end = len(lines)
        vl_text = "\n".join(lines[vl_i:end]).rstrip()

    return bg_text, vl_text


def serialize_cell(v) -> str:
    if v is None:
        return ""
    if isinstance(v, list):
        return "|".join(serialize_cell(x) for x in v)
    if isinstance(v, dict):
        return yaml.safe_dump(v, allow_unicode=True, default_flow_style=True).strip()
    if isinstance(v, bool):
        return "true" if v else "false"
    return str(v)


def parse_location(loc) -> tuple[str, str]:
    if loc is None:
        return "", ""
    if isinstance(loc, list) and len(loc) >= 2:
        return str(loc[0]), str(loc[1])
    return "", ""


def row_from_org(
    path: Path,
    case_study_orgs: set[str],
    rel_source: str,
) -> tuple[dict[str, str], set[str]]:
    raw = path.read_text(encoding="utf-8")
    fm_s, body = split_frontmatter(raw)
    base = path.stem

    row: dict[str, str] = {c: "" for c in CANONICAL}
    row["title"] = base
    row["source_file"] = rel_source

    extras: set[str] = set()
    if fm_s is None:
        row["background_section"] = ""
        row["vision_legacy_section"] = ""
        return row, extras

    data = yaml.safe_load(fm_s)
    if not isinstance(data, dict):
        data = {}

    lat, lng = parse_location(data.get("location"))
    row["location_lat"] = lat
    row["location_lng"] = lng

    for key, val in data.items():
        if key == "status":
            continue
        if key == "location":
            continue
        if key == "network-affiliation":
            row["network_affiliation"] = serialize_cell(val)
            continue
        if key in ("activities", "patterns", "links"):
            row[key] = serialize_cell(val)
            continue
        if key in STANDARD_YAML_KEYS:
            row[key] = serialize_cell(val)
        else:
            extras.add(key)
            row[key] = serialize_cell(val)

    if base in case_study_orgs:
        bg, vl = extract_background_vision(body)
        row["background_section"] = bg
        row["vision_legacy_section"] = vl
    else:
        row["background_section"] = ""
        row["vision_legacy_section"] = ""

    return row, extras


def main() -> None:
    case_orgs = parse_case_study_orgs(EDITING_STATUS)
    rows: list[dict[str, str]] = []
    all_extras: set[str] = set()

    for path in sorted(ORG_ROOT.rglob("*.md")):
        if "Drafts" in path.parts:
            continue
        rel = str(path.relative_to(WORKSPACE))
        r, ex = row_from_org(path, case_orgs, rel)
        rows.append(r)
        all_extras |= ex

    extras_sorted = sorted(all_extras)
    header = CANONICAL + extras_sorted + ["background_section", "vision_legacy_section"]

    OUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(
            f,
            fieldnames=header,
            extrasaction="ignore",
            quoting=csv.QUOTE_MINIMAL,
        )
        w.writeheader()
        for r in rows:
            w.writerow({h: r.get(h, "") for h in header})

    print(f"Wrote {len(rows)} rows to {OUT_CSV}", file=sys.stderr)


if __name__ == "__main__":
    main()
