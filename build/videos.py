"""Recordings of lectures (`video:` on resource nodes, meta/SPEC.md §17.12.7 item 7).

    python3 build/videos.py add mit-6006-lectures GALLERY_URL            # what would be added
    python3 build/videos.py add mit-6006-lectures GALLERY_URL --write    # add it
    python3 build/videos.py check [mit-6006-lectures ...]                # are the recordings still there?

    python3 build/videos.py captions mit-6006-lectures DIR               # what to read, per lecture
    python3 build/videos.py look mit-6006-lectures DIR 3:2667 4:300      # pictures to choose from
    python3 build/videos.py cover mit-6006-lectures TABLE [--write]      # the reviewed table -> covers, starts, frames
    python3 build/videos.py frames mit-6006-lectures [--take DIR]        # the pictures into resources/frames/
    python3 build/videos.py gaps mit-6006-lectures                       # notes that cite a lecture that does not cover them

`add` reads the video gallery of an MIT OpenCourseWare course and matches its lectures
(or recitations) to the nodes of a resource by number: the number in the card's title and
the number in the address of its page must both be the node's locator. It prints our title
beside the gallery's for review, and what is left over on both sides. It inserts lines and
rewrites nothing else, so comments and layout of the resource file stay. A recording that
is already there is replaced only with --replace, and never while the node has `starts`,
because those seconds belong to the old one.

`check` asks OCW whether each page still exists and still shows the same video, and
YouTube whether the video is still public.

`captions` writes one text file per lecture into DIR: the notes that may be taught there
(they cite the lecture, or the course outline has them in that chapter), then what is said,
with seconds. DIR must be outside the repository: captions are read, never kept. From them
a table is written, one tab-separated line per pair (lecture number, note or block id,
second it starts, second of the picture or -; # starts a comment), which the owner reviews.
`look` takes single pictures from MIT's own video file (linked on the lecture's page,
CC BY-NC-SA) for choosing the last column: the board is filled minutes after the talk starts.

The commands need the network, so none is part of `make check` or CI; `look` and `frames`
need ffmpeg. The repository keeps addresses, ids, seconds and the chosen pictures, no text.
"""

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from html import unescape
from pathlib import Path
from urllib.parse import quote, urljoin

import yaml

import model
import relations
import resources

OCW = "https://ocw.mit.edu/"
CARD = re.compile(r'<a class="video-link" href="(?P<href>[^"]+)">(?P<body>.*?)</a>', re.S)    # one card: link, picture, title
TITLE = re.compile(r'<h5 class="video-title">(?P<t>.*?)</h5>', re.S)
PICTURE = re.compile(r"youtube\.com/vi/(?P<id>[A-Za-z0-9_-]{11})/")
EMBED = re.compile(r"youtube\.com/embed/(?P<id>[A-Za-z0-9_-]{11})")
VTT = re.compile(r'src="(?P<href>/courses/[^"]+\.vtt)"')                                      # captions
MP4 = re.compile(r'href="(?P<href>https?://(?:www\.)?archive\.org/download/[^"]+\.mp4)"')      # MIT's video file
CUE = re.compile(r"(?:(\d+):)?(\d\d):(\d\d)\.\d+ --> .*\n((?:.+\n?)*)")
WORKERS = 6
ORDER = ("at", "video", "covers", "starts", "frames")       # the fields of a lecture node, in the order they are written


@dataclass
class Card:
    page: str
    title: str
    youtube: str
    word: str = ""          # lecture | recitation, "" for quiz reviews, problem sessions, ...
    number: str = ""


def fetch(url: str) -> str:
    """A page as text. A broken connection is tried again twice; an answer like 404 is an answer."""
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (study-notes link tool)"})
    for wait in (2, 5, None):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError:
            raise
        except OSError:                     # URLError and time-outs
            if wait is None:
                raise
            time.sleep(wait)
    raise AssertionError


def cards(page: str) -> list[Card]:
    """The videos of a gallery page. A card has a number only if its title and its address agree on it."""
    out = []
    for m in CARD.finditer(page):
        t, pic = TITLE.search(m["body"]), PICTURE.search(m["body"])
        if not t or not pic:
            continue
        c = Card(urljoin(OCW, m["href"]), " ".join(unescape(t["t"]).split()), pic["id"])
        named = re.match(r"(lecture|recitation)\s+(\d+[a-z]?)\b", c.title, re.I)
        slug = re.search(r"/resources/(lecture|recitation)-(\d+[a-z]?)-", c.page)
        if named and slug and (named[1].lower(), named[2].lower()) == (slug[1], slug[2]):
            c.word, c.number = slug[1], slug[2]
        out.append(c)
    return out


def field(node: yaml.MappingNode, name: str) -> tuple[yaml.Node, yaml.Node] | None:
    return next(((k, v) for k, v in node.value if k.value == name), None)


def last_line(node: yaml.Node) -> int:
    """The line a value ends on; the end mark of a block mapping or list is already past the comments after it."""
    if isinstance(node, yaml.MappingNode) and not node.flow_style and node.value:
        return last_line(node.value[-1][1])
    if isinstance(node, yaml.SequenceNode) and not node.flow_style and node.value:
        return last_line(node.value[-1])
    return node.end_mark.line


def insert(text: str, found: dict[str, dict[str, object]]) -> str:
    """The resource file with these fields set on these nodes: in place of the old ones, else after the
    fields that come before them in ORDER. Every other line stays as it is."""
    lines = text.split("\n")
    edits: list[tuple[int, int, int, list[str]]] = []       # first line, one past the last, running number, the new lines

    def walk(node: yaml.Node | None) -> None:
        if isinstance(node, yaml.SequenceNode):
            for x in node.value:
                walk(x)
        if not isinstance(node, yaml.MappingNode):
            return
        nid, at, kids = (field(node, k) for k in ("id", "at", "nodes"))
        if nid and nid[1].value in found:
            if node.flow_style or not at:
                raise SystemExit(f"{nid[1].value}: written on one line or without `at`; edit it by hand")
            pad, after = " " * at[0].start_mark.column, 0
            for name in ORDER:
                old, value = field(node, name), found[nid[1].value].get(name)
                if old:
                    after = last_line(old[1]) + 1
                if value is not None:
                    new = [pad + x for x in yaml.safe_dump({name: value}, width=1000, sort_keys=False).strip().split("\n")]
                    edits.append((old[0].start_mark.line if old else after, after, len(edits), new))
        if kids:
            walk(kids[1])
    walk(yaml.compose(text))
    for first, end, _, new in sorted(edits, reverse=True):
        lines[first:end] = new
    return "\n".join(lines)


def without(x, fields: set[str]):
    if isinstance(x, dict):
        return {k: without(v, fields) for k, v in x.items() if k not in fields}
    return [without(v, fields) for v in x] if isinstance(x, list) else x


def save(path: Path, found: dict[str, dict[str, object]], write: bool) -> None:
    """Set the fields and write the file, unless anything else in it would change."""
    text = path.read_text(encoding="utf-8")
    new = insert(text, found) if found else text
    fields = {f for fs in found.values() for f in fs}
    if without(yaml.safe_load(new), fields) != without(yaml.safe_load(text), fields):
        raise SystemExit(f"the edit would change more than {', '.join(sorted(fields))}; nothing written")
    if write and new != text:
        path.write_text(new, encoding="utf-8")


def file_of(slug: str) -> Path:
    return model.ROOT / "resources" / f"{slug.removeprefix('res-')}.yml"


def add(slug: str, gallery: str, write: bool, replace: bool) -> int:
    path = file_of(slug)
    res = resources.parse(path)
    page = fetch(gallery)
    every = cards(page)
    if not every:
        raise SystemExit("no video cards on that page (is it the address of a video gallery?)")
    word = "recitation" if any(n.kind == "recitation" for n in res.nodes.values()) or "recitation" in path.stem else "lecture"
    by_number: dict[str, Card] = {}
    for c in every:
        if c.word == word:
            if c.number in by_number:
                raise SystemExit(f"two videos are {word} {c.number}: {c.page} and {by_number[c.number].page}")
            by_number[c.number] = c
    found: dict[str, dict[str, object]] = {}
    kept, refused = 0, 0
    for n in res.nodes.values():
        hit = by_number.pop(res.locator(n.id), None)
        if not hit:
            if not n.children:
                print(f"  no video   {res.locator(n.id):>4}  {n.title}")
            continue
        old = n.extra.get("video")
        if old == {"page": hit.page, "youtube": hit.youtube}:
            kept += 1
            continue
        if old and (not replace or n.extra.get("starts")):
            refused += 1
            print(f"  DIFFERENT  {hit.number:>4}  {n.title}: has {old}, the gallery {hit.page} {hit.youtube}"
                  + ("; clear its `starts` first" if n.extra.get("starts") else "; use --replace"))
            continue
        found[n.id] = {"video": {"page": hit.page, "youtube": hit.youtube}}
        print(f"  {'replace' if old else 'add':<9}  {hit.number:>4}  {n.title}  |  {hit.title}")
    for c in every:
        if c.word != word or c.number in by_number:
            print(f"  not ours         {c.title}")
    print(f"{path.name}: {len(found)} to add, {kept} already there, {refused} different" + ("" if write else " (dry run; --write to write)"))
    save(path, found, write)
    return 1 if refused else 0


def problems_of(nid: str, video: dict) -> list[str]:
    """What is wrong with one recording today."""
    out = []
    page, yid = str(video.get("page") or ""), str(video.get("youtube") or "")
    for what, url in (("page", page),
                      ("YouTube", "https://www.youtube.com/oembed?format=json&url=" + quote(f"https://www.youtube.com/watch?v={yid}", safe="") if yid else "")):
        if not url:
            continue
        for attempt in (1, 2):
            try:
                body = fetch(url)
                if what == "page" and yid and page.startswith(OCW) and yid not in {m["id"] for m in EMBED.finditer(body)}:
                    out.append(f"{nid}: {page} no longer shows {yid}")
                break
            except urllib.error.HTTPError as e:
                out.append(f"{nid}: {what} answers {e.code} ({page if what == 'page' else yid})")
                break
            except OSError as e:
                if attempt == 2:
                    out.append(f"{nid}: {what} not reached ({e})")
    return out


def check(slugs: list[str]) -> int:
    paths = [file_of(s) for s in slugs] or sorted((model.ROOT / "resources").glob("*.yml"))
    todo = [(n.id, n.extra["video"]) for p in paths for n in resources.parse(p).nodes.values() if n.extra.get("video")]
    with ThreadPoolExecutor(WORKERS) as pool:
        bad = [x for xs in pool.map(lambda t: problems_of(*t), todo) for x in xs]
    print("\n".join(bad + [f"{len(todo)} recordings checked, {len(bad)} problem(s)"]))
    return 1 if bad else 0


# ---------- which notes a lecture teaches, from when, and the picture ----------

def candidates(repo: model.Repo, res: resources.Resource) -> dict[str, list[str]]:
    """Node -> the notes it may teach: they cite it, or the course outline has them in the chapter of that
    number (only when the course's own source keys are this resource's)."""
    graph = relations.Graph(repo)
    out: dict[str, list[str]] = {}
    for n in res.nodes.values():
        ids = [l.holder for l in graph.cited_by.get(n.id, []) if l.holder in repo.notes]
        for c in repo.courses:
            if c.id in (res.meta.get("courses") or []) and res.legacy and res.legacy.prefix.rstrip("-") == c.source_prefix.rstrip("-"):
                ids += [i for ch in c.chapters if str(ch["num"]) == res.locator(n.id) for p in ch["points"] for ref in p.covers
                        if (i := ref if ref in repo.notes else repo.owner.get(ref, "")) in repo.notes]
        out[n.id] = list(dict.fromkeys(ids))
    return out


def spoken(vtt: str, step: int = 15) -> list[str]:
    """Captions as lines of about `step` seconds: "[2487 41:27] text"."""
    out: list[tuple[int, list[str]]] = []
    for m in CUE.finditer(vtt.replace("\r", "")):
        sec = int(m[1] or 0) * 3600 + int(m[2]) * 60 + int(m[3])
        if not out or sec >= out[-1][0] + step:
            out.append((sec, []))
        out[-1][1].append(" ".join(m[4].split()))
    return [f"[{s} {s // 60}:{s % 60:02d}] {' '.join(ws)}" for s, ws in out]


def captions(slug: str, folder: Path) -> int:
    if folder.resolve().is_relative_to(model.ROOT):
        raise SystemExit("captions are not kept in the repository; give a folder outside it")
    repo, res = model.load(), resources.parse(file_of(slug))
    may = candidates(repo, res)
    folder.mkdir(parents=True, exist_ok=True)

    def one(n: resources.Node) -> str:
        out = folder / f"{res.locator(n.id)}.txt"
        if out.exists():
            return f"{res.locator(n.id)}: already there"
        page = fetch(str(n.extra["video"]["page"]))
        m = VTT.search(page)
        if not m:
            return f"{res.locator(n.id)}: no captions on its page"
        head = [f"# {res.short(res.locator(n.id))}: {n.title}", "", "Notes it may teach (id: title; blocks):"]
        for i in may[n.id]:
            note = repo.notes[i]
            head.append(f"- {i}: {note.title}; " + ", ".join(f"{b} ({name})" if name else b for b, name in note.blocks.items()))
        text = "\n".join([*head, "", *spoken(fetch(urljoin(OCW, m["href"])))]) + "\n"
        out.write_text(text, encoding="utf-8")
        return f"{res.locator(n.id)}: {len(may[n.id])} notes, {len(text)} characters"
    todo = [n for n in res.nodes.values() if (n.extra.get("video") or {}).get("page", "").startswith(OCW)]
    with ThreadPoolExecutor(WORKERS) as pool:
        for line in pool.map(one, todo):
            print(line, flush=True)
    return 0


def grab(node: resources.Node, second: int, out: Path) -> str:
    """One picture of a node's recording, from MIT's video file on archive.org (only the parts it needs are read)."""
    m = MP4.search(fetch(str(node.extra["video"]["page"])))
    if not m:
        return f"{out.name}: no video file on the lecture's page"
    try:
        r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-rw_timeout", "30000000", "-ss", str(second), "-i", m["href"].replace("http://", "https://"),
                            "-frames:v", "1", "-vf", "scale='min(640,iw)':-2", "-q:v", "4", str(out)], capture_output=True, text=True, timeout=240)
    except subprocess.TimeoutExpired:
        return f"{out.name}: no answer in four minutes; try again"
    return f"{out.name}: " + ("ok" if r.returncode == 0 and out.exists() else r.stderr.strip()[-200:] or "no picture")


def look(slug: str, folder: Path, wanted: list[str]) -> int:
    res = resources.parse(file_of(slug))
    by_number = {res.locator(n.id): n for n in res.nodes.values()}
    folder.mkdir(parents=True, exist_ok=True)
    jobs = [(by_number[number], int(sec)) for number, sec in (w.split(":") for w in wanted)]
    with ThreadPoolExecutor(WORKERS) as pool:
        for line in pool.map(lambda j: grab(j[0], j[1], folder / resources.frame_name(j[0].id, j[1])), jobs):
            print(line, flush=True)
    return 0


def frames(slug: str, take: Path | None) -> int:
    """The pictures the resource names and resources/frames/ does not have yet; from `take` when `look` left them there."""
    res = resources.parse(file_of(slug))
    folder = model.ROOT / "resources" / "frames"
    folder.mkdir(exist_ok=True)
    jobs = []
    for n in res.nodes.values():
        for sec in dict.fromkeys((n.extra.get("frames") or {}).values()):
            name = resources.frame_name(n.id, sec)
            if (folder / name).exists():
                continue
            if take and (take / name).exists():
                shutil.copy2(take / name, folder / name)
                print(f"{name}: taken from {take}")
            else:
                jobs.append((n, sec))
    with ThreadPoolExecutor(WORKERS) as pool:
        for line in pool.map(lambda j: grab(j[0], j[1], folder / resources.frame_name(j[0].id, j[1])), jobs):
            print(line, flush=True)
    return 0


def cover(slug: str, table: Path, write: bool) -> int:
    """Write the reviewed table into the resource file. What a node already covers stays."""
    repo, path = model.load(), file_of(slug)
    res = resources.parse(path)
    by_number = {res.locator(n.id): n for n in res.nodes.values()}
    found: dict[str, dict[str, object]] = {}
    pairs = 0
    for k, line in enumerate(table.read_text(encoding="utf-8").split("\n"), 1):
        if not line.split("#")[0].strip():
            continue
        number, eid, start, frame = [x.strip() for x in line.split("#")[0].split("\t")][:4]
        if number not in by_number:
            raise SystemExit(f"line {k}: no lecture {number}")
        if eid not in repo.notes and eid not in repo.owner:
            raise SystemExit(f"line {k}: no note or block {eid}")
        n = by_number[number]
        f = found.setdefault(n.id, {"covers": [str(x) for x in n.extra.get("covers") or []], "starts": dict(n.extra.get("starts") or {}),
                                    "frames": dict(n.extra.get("frames") or {})})
        assert isinstance(f["covers"], list) and isinstance(f["starts"], dict) and isinstance(f["frames"], dict)
        if eid not in f["covers"]:
            f["covers"].append(eid)
        f["starts"][eid] = int(start)
        if frame != "-":
            f["frames"][eid] = int(frame)
        pairs += 1
    save(path, {nid: {k: v for k, v in f.items() if v} for nid, f in found.items()}, write)
    print(f"{path.name}: {pairs} pairs on {len(found)} lectures" + ("" if write else " (dry run; --write to write)"))
    return 0


def gaps(slug: str) -> int:
    """Notes that cite a recorded lecture (or stand in its chapter) but are not covered by it, to look over."""
    repo, res = model.load(), resources.parse(file_of(slug))
    n_gaps = 0
    for nid, ids in candidates(repo, res).items():
        n = res.nodes[nid]
        taught = {x if x in repo.notes else repo.owner.get(x) for x in map(str, n.extra.get("covers") or [])}
        for i in ids:
            if n.extra.get("video") and i not in taught:
                n_gaps += 1
                print(f"{res.short(res.locator(nid))} {n.title}: {i}")
    print(f"{n_gaps} pairs without a video link")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Recordings of lectures (SPEC §17.12.7 item 7).")
    sub = ap.add_subparsers(dest="command", required=True)
    p = sub.add_parser("add", help="add the videos of an OCW gallery to a resource")
    p.add_argument("resource")
    p.add_argument("gallery")
    p.add_argument("--write", action="store_true")
    p.add_argument("--replace", action="store_true", help="replace recordings that differ")
    p = sub.add_parser("check", help="ask OCW and YouTube whether the recordings are still there")
    p.add_argument("resources", nargs="*")
    p = sub.add_parser("captions", help="what is said in each lecture, with the notes it may teach")
    p.add_argument("resource")
    p.add_argument("folder", type=Path)
    p = sub.add_parser("look", help="pictures to choose from")
    p.add_argument("resource")
    p.add_argument("folder", type=Path)
    p.add_argument("at", nargs="+", metavar="LECTURE:SECOND")
    p = sub.add_parser("cover", help="write the reviewed table into the resource")
    p.add_argument("resource")
    p.add_argument("table", type=Path)
    p.add_argument("--write", action="store_true")
    p = sub.add_parser("frames", help="fetch the pictures the resource names")
    p.add_argument("resource")
    p.add_argument("--take", type=Path, help="a folder `look` wrote to")
    p = sub.add_parser("gaps", help="notes that cite a lecture that does not cover them")
    p.add_argument("resource")
    a = ap.parse_args()
    return {"add": lambda: add(a.resource, a.gallery, a.write, a.replace), "check": lambda: check(a.resources),
            "captions": lambda: captions(a.resource, a.folder), "look": lambda: look(a.resource, a.folder, a.at),
            "cover": lambda: cover(a.resource, a.table, a.write), "frames": lambda: frames(a.resource, a.take),
            "gaps": lambda: gaps(a.resource)}[a.command]()


if __name__ == "__main__":
    sys.exit(main())
