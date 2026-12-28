"""Recordings of lectures (`video:` on resource nodes, meta/SPEC.md §17.12.7 item 7).

    python3 build/videos.py add mit-6006-lectures GALLERY_URL            # what would be added
    python3 build/videos.py add mit-6006-lectures GALLERY_URL --write    # add it
    python3 build/videos.py check [mit-6006-lectures ...]                # are the recordings still there?

`add` reads the video gallery of an MIT OpenCourseWare course and matches its lectures
(or recitations) to the nodes of a resource by number: the number in the card's title and
the number in the address of its page must both be the node's locator. It prints our title
beside the gallery's for review, and what is left over on both sides. It inserts lines and
rewrites nothing else, so comments and layout of the resource file stay. A recording that
is already there is replaced only with --replace, and never while the node has `starts`,
because those seconds belong to the old one.

`check` asks OCW whether each page still exists and still shows the same video, and
YouTube whether the video is still public. It needs the network, so it is not part of
`make check` or CI. Only addresses and ids are read and stored, never any text.
"""

from __future__ import annotations

import argparse
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from html import unescape
from pathlib import Path
from urllib.parse import quote, urljoin

import yaml

import model
import resources

OCW = "https://ocw.mit.edu/"
CARD = re.compile(r'<a class="video-link" href="(?P<href>[^"]+)">(?P<body>.*?)</a>', re.S)    # one card: link, picture, title
TITLE = re.compile(r'<h5 class="video-title">(?P<t>.*?)</h5>', re.S)
PICTURE = re.compile(r"youtube\.com/vi/(?P<id>[A-Za-z0-9_-]{11})/")
EMBED = re.compile(r"youtube\.com/embed/(?P<id>[A-Za-z0-9_-]{11})")
WORKERS = 6


@dataclass
class Card:
    page: str
    title: str
    youtube: str
    word: str = ""          # lecture | recitation, "" for quiz reviews, problem sessions, ...
    number: str = ""


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (study-notes link tool)"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read().decode("utf-8", "replace")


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
    """The line a value ends on; a block mapping's own end mark is already past the comments after it."""
    if isinstance(node, yaml.MappingNode) and not node.flow_style and node.value:
        return last_line(node.value[-1][1])
    return node.end_mark.line


def insert(text: str, found: dict[str, Card]) -> str:
    """The resource file with `video:` set on these nodes: after `at`, in place of an old one."""
    lines = text.split("\n")
    edits: list[tuple[int, int, list[str]]] = []       # first line, one past the last, the new lines

    def walk(node: yaml.Node | None) -> None:
        if isinstance(node, yaml.SequenceNode):
            for x in node.value:
                walk(x)
        if not isinstance(node, yaml.MappingNode):
            return
        nid, at, old, kids = (field(node, k) for k in ("id", "at", "video", "nodes"))
        if nid and nid[1].value in found:
            if node.flow_style or not at:
                raise SystemExit(f"{nid[1].value}: written on one line or without `at`; add its video by hand")
            c, pad = found[nid[1].value], " " * at[0].start_mark.column
            new = [pad + "video:"] + [f"{pad}  {x}" for x in
                                      yaml.safe_dump({"page": c.page, "youtube": c.youtube}, width=1000).strip().split("\n")]
            first = old[0].start_mark.line if old else last_line(at[1]) + 1
            edits.append((first, last_line(old[1]) + 1 if old else first, new))
        if kids:
            walk(kids[1])
    walk(yaml.compose(text))
    for first, end, new in sorted(edits, reverse=True):
        lines[first:end] = new
    return "\n".join(lines)


def without_video(x):
    if isinstance(x, dict):
        return {k: without_video(v) for k, v in x.items() if k != "video"}
    return [without_video(v) for v in x] if isinstance(x, list) else x


def add(slug: str, gallery: str, write: bool, replace: bool) -> int:
    path = model.ROOT / "resources" / f"{slug.removeprefix('res-')}.yml"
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
    found: dict[str, Card] = {}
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
        found[n.id] = hit
        print(f"  {'replace' if old else 'add':<9}  {hit.number:>4}  {n.title}  |  {hit.title}")
    for c in every:
        if c.word != word or c.number in by_number:
            print(f"  not ours         {c.title}")
    text = path.read_text(encoding="utf-8")
    new = insert(text, found) if found else text
    if without_video(yaml.safe_load(new)) != without_video(yaml.safe_load(text)):
        raise SystemExit("the edit would change more than `video`; nothing written")
    print(f"{path.name}: {len(found)} to add, {kept} already there, {refused} different" + ("" if write else " (dry run; --write to write)"))
    if write and found:
        path.write_text(new, encoding="utf-8")
    return 1 if refused else 0


def look(nid: str, video: dict) -> list[str]:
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
    paths = [model.ROOT / "resources" / f"{s.removeprefix('res-')}.yml" for s in slugs] or sorted((model.ROOT / "resources").glob("*.yml"))
    todo = [(n.id, n.extra["video"]) for p in paths for n in resources.parse(p).nodes.values() if n.extra.get("video")]
    with ThreadPoolExecutor(WORKERS) as pool:
        bad = [x for xs in pool.map(lambda t: look(*t), todo) for x in xs]
    print("\n".join(bad + [f"{len(todo)} recordings checked, {len(bad)} problem(s)"]))
    return 1 if bad else 0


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
    a = ap.parse_args()
    return add(a.resource, a.gallery, a.write, a.replace) if a.command == "add" else check(a.resources)


if __name__ == "__main__":
    sys.exit(main())
