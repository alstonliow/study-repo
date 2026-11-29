#!/usr/bin/env python3
"""Give downloaded Berkeley Stat 153 and MIT 18.642 PDFs readable names."""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1] / "raw"
BERKELEY = ROOT / "BERKELEY_STAT153" / "fall-2025" / "build"
MIT = ROOT / "MIT_18642" / "extracted" / "static_resources"
NUMBER_WORDS = {
    "one": 1,
    "two": 2,
    "three": 3,
    "four": 4,
    "five": 5,
    "six": 6,
    "seven": 7,
    "eight": 8,
    "nine": 9,
    "ten": 10,
    "eleven": 11,
    "twelve": 12,
    "thirteen": 13,
    "fourteen": 14,
    "fifteen": 15,
    "sixteen": 16,
    "seventeen": 17,
    "eighteen": 18,
    "nineteen": 19,
    "twenty": 20,
    "twentyone": 21,
    "twentytwo": 22,
    "twentythree": 23,
    "twentyfour": 24,
    "twentyfive": 25,
    "twentysix": 26,
}


def pdf_creation_time(path: Path) -> datetime:
    info = subprocess.run(
        ["pdfinfo", str(path)], check=True, capture_output=True, text=True
    ).stdout
    match = re.search(r"^CreationDate:\s*(.+)$", info, re.MULTILINE)
    if not match:
        raise ValueError(f"missing PDF creation date: {path}")
    value = " ".join(match.group(1).split())
    value = re.sub(r"\s+[+-]\d{2}(?::?\d{2})?$", "", value)
    return datetime.strptime(value, "%a %b %d %H:%M:%S %Y")


def berkeley_renames() -> dict[Path, Path]:
    mapping: dict[Path, Path] = {}
    if not BERKELEY.exists():
        return mapping

    handwritten = sorted(
        BERKELEY.glob("HandwrittenNotesLect-*.pdf"), key=pdf_creation_time
    )
    for lecture, source in enumerate(handwritten, start=2):
        mapping[source] = BERKELEY / f"handwritten-notes-lecture-{lecture:02}.pdf"

    words = sorted(NUMBER_WORDS, key=len, reverse=True)
    for source in BERKELEY.glob("Lecture*.pdf"):
        if not re.search(r"-[0-9a-f]{20,}\.pdf$", source.name, re.IGNORECASE):
            continue
        number = next(
            (
                NUMBER_WORDS[word]
                for word in words
                if source.name.lower().startswith("lecture" + word)
            ),
            None,
        )
        if number is not None:
            mapping[source] = BERKELEY / f"lecture-{number:02}.pdf"

    for source in BERKELEY.glob("syllabus-*.pdf"):
        mapping[source] = BERKELEY / "syllabus.pdf"
    for source in BERKELEY.glob("lab1_*_solution-*.pdf"):
        mapping[source] = BERKELEY / "lab-01-solution.pdf"
    return mapping


def transcript_title(path: Path) -> str | None:
    result = subprocess.run(
        ["pdftotext", "-f", "1", "-l", "1", str(path), "-"],
        check=True,
        capture_output=True,
        text=True,
    )
    first_line = next((line.strip() for line in result.stdout.splitlines() if line.strip()), "")
    if "21M.383" in first_line or "21M383" in first_line:
        return "21m383-lecture-28-transcript.pdf"
    match = re.search(r"18\.642 Lecture (\d+)(?: Part (\d+))?", first_line)
    if not match:
        return None
    lecture = int(match.group(1))
    part = match.group(2)
    suffix = f"-part-{int(part)}" if part else ""
    return f"lecture-{lecture:02}{suffix}-transcript.pdf"


def mit_renames() -> dict[Path, Path]:
    mapping: dict[Path, Path] = {}
    if not MIT.exists():
        return mapping
    for source in MIT.glob("*_transcript.pdf"):
        title = transcript_title(source)
        if title:
            mapping[source] = MIT / title
    return mapping


def apply_renames(mapping: dict[Path, Path], dry_run: bool) -> int:
    planned = {source: target for source, target in mapping.items() if source != target}
    targets = list(planned.values())
    if len(targets) != len(set(targets)):
        raise ValueError("two source files map to the same destination")
    collisions = [target for source, target in planned.items() if target.exists() and target not in planned]
    if collisions:
        raise FileExistsError("destination already exists: " + ", ".join(map(str, collisions)))

    for source, target in sorted(planned.items(), key=lambda item: str(item[0])):
        print(f"{source.relative_to(ROOT)} -> {target.relative_to(ROOT)}")
        if not dry_run:
            source.rename(target)
    return len(planned)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="show the rename plan only")
    args = parser.parse_args()
    try:
        count = apply_renames(berkeley_renames() | mit_renames(), args.dry_run)
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    action = "Would rename" if args.dry_run else "Renamed"
    print(f"{action} {count} PDF files")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
