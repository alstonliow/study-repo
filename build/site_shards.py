#!/usr/bin/env python3
"""Render the website in parallel shards and merge them (CI speed-up).

Rendering every page in one `quarto render` takes most of the publish time, one
page after another. The generated site/ is split into units (a notes branch, a
course, the library, each top-level page), the units are spread over N shards
by estimated time (pages plus a start-up cost per unit), and each shard renders
its units with `quarto render <unit>` in its own copy of site/. Quarto knows
every page in each copy, so links are the same as in a full render; each shard
writes only its own pages and their entries in search.json and sitemap.xml.
`merge` joins the shards.

Pandoc sometimes crashes (exit code 139) on a page, twice in a row on one machine,
while another machine renders the same page. So a unit gets a second try, and
`rest` renders the shards that are still missing on the machine that merges them.

Most pushes change a few pages, so the CI first tries an incremental render.
The last published site is kept in a cache folder (CACHE/_site, with
CACHE/manifest.json: a hash of every page source and one of everything all pages
share). If the shared part is unchanged and at most LIMIT pages changed, only
those pages are rendered, in one `quarto render` (a profile that lists them), and
merged into the cached site. Otherwise the full sharded render runs, and `store`
puts its result in the cache. Every page is rendered from its own .qmd alone (the
sidebar and the page scripts are loaded in the browser; links are written as
.html), so an unchanged page needs no new render.

    python3 build/site_shards.py plan   [--site site] --of N
    python3 build/site_shards.py render [--site site] --shard I --of N
    python3 build/site_shards.py rest   [--site site] --of N SHARDS
    python3 build/site_shards.py merge  [--site site] --of N OUT SHARD_SITE...
    python3 build/site_shards.py incremental [--site site] --cache CACHE [--salt S]
    python3 build/site_shards.py store       [--site site] --cache CACHE [--salt S] SITE_DIR

`incremental` prints `mode=incremental` (CACHE/_site is then the new site) or
`mode=full`, and also writes it to $GITHUB_OUTPUT when that is set. `store` moves
SITE_DIR to CACHE/_site and writes the manifest. --salt is anything else the
output depends on (the Quarto version).

`plan` prints the units of each shard; `render` renders shard I (0-based) into
<site>/_site; `rest` renders every shard without a folder SHARDS/site-shard-I into
that folder (at most MOST_MISSING: more than that is no rare crash); `merge` joins the _site folders of every shard into OUT. Each
SHARD_SITE is that shard's _site folder, given in shard order. Pages are taken
from the shard that rendered them, so stubs Quarto writes for pages it did not
render (a redirecting index.html) never win.

Standard library only (the render jobs install nothing but Quarto). Reads only
the generated site/; never runs git. `make site` still renders in one go.
"""

from __future__ import annotations

import argparse
import filecmp
import hashlib
import json
import os
import platform
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"_site", ".quarto", "_assets"}     # never pages
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"


def pages(site: Path) -> list[str]:
    """Every page Quarto renders: the .qmd files of the generated site, relative."""
    out = []
    for p in site.rglob("*.qmd"):
        rel = p.relative_to(site)
        if rel.parts[0] not in SKIP:
            out.append(rel.as_posix())
    return sorted(out)


def folder_of(page: str) -> str:
    """The folder a page is rendered with: notes/<field>/<area>/<branch> (one
    branch, so no unit is much larger than a shard), else the first folder level
    (courses/<id>, library); "" for a top-level page."""
    parts = page.split("/")[:-1]
    return "/".join(parts[:4] if parts[:1] == ["notes"] else parts[:2])


def units(all_pages: list[str]) -> dict[str, str]:
    """Page -> its render unit. Units never overlap, because `quarto render <folder>`
    renders everything below it: a page whose folder holds another unit's folder
    (courses/cs70.qmd next to courses/cs70/) is a unit of its own, and so is a
    top-level page."""
    folders = {folder_of(p) for p in all_pages} - {""}
    nested = {f for f in folders if any(g.startswith(f + "/") for g in folders)}
    return {p: p if folder_of(p) in nested | {""} else folder_of(p) for p in all_pages}


STARTUP = 5   # one `quarto render` call costs about as much as this many pages


def plan(site: Path, n: int) -> list[list[str]]:
    """Units per shard: costliest first, each to the shard with the least work
    (its pages plus STARTUP per unit, since every unit is a separate call)."""
    size: dict[str, int] = {}
    for u in units(pages(site)).values():
        size[u] = size.get(u, 0) + 1
    shards: list[list[str]] = [[] for _ in range(n)]
    load = [0] * n
    for u in sorted(size, key=lambda u: (-size[u], u)):
        k = load.index(min(load))
        shards[k].append(u)
        load[k] += size[u] + STARTUP
    return [sorted(s) for s in shards]


def owner(site: Path, n: int) -> dict[str, int]:
    """Output page (.html) -> the shard that renders it."""
    shard_of = {u: k for k, s in enumerate(plan(site, n)) for u in s}
    return {p[:-4] + ".html": shard_of[u] for p, u in units(pages(site)).items()}


def processor() -> str:
    """The processor's name, for the log: to see whether the crashes of Pandoc go with one kind."""
    info = Path("/proc/cpuinfo")
    m = re.search(r"^model name\s*:\s*(.+)$", info.read_text(encoding="utf-8"), re.M) if info.exists() else None
    return m.group(1) if m else platform.machine()


def render(site: Path, shard: int, n: int) -> int:
    todo = plan(site, n)[shard]
    print(f"shard {shard + 1}/{n}: {len(todo)} unit(s) on {processor()}", flush=True)
    for u in todo:
        print(f"quarto render {u}", flush=True)
        r = subprocess.run(["quarto", "render", u], cwd=site)
        if r.returncode:   # once more: a rare crash of Pandoc (exit code 139) must not stop the publication
            print(f"quarto render {u} failed ({r.returncode}), second try", flush=True)
            r = subprocess.run(["quarto", "render", u], cwd=site)
        if r.returncode:
            print(f"error: quarto render {u} failed ({r.returncode})")
            return r.returncode
    return 0


MOST_MISSING = 2     # more shards than this without a result: a real error, not a rare crash


def rest(site: Path, n: int, shards: Path) -> int:
    """Render the shards whose own job failed, here, on another machine."""
    missing = [k for k in range(n) if not (shards / f"site-shard-{k}").is_dir()]
    if len(missing) > MOST_MISSING:
        print(f"error: {len(missing)} of {n} shards failed: {missing}")
        return 1
    for k in missing:
        new = site / "_site"
        if new.exists():
            shutil.rmtree(new)
        code = render(site, k, n)
        if code:
            return code
        shutil.move(new, shards / f"site-shard-{k}")
    print(f"{len(missing)} shard(s) rendered again")
    return 0


def merge_search(files: list[Path], own: dict[str, int]) -> list[dict]:
    """Join search.json files; an entry comes from the shard that owns its page."""
    seen: dict[str, dict] = {}
    for k, f in enumerate(files):
        if not f.exists():
            continue
        for e in json.loads(f.read_text(encoding="utf-8")):
            page = e["href"].split("#", 1)[0]
            if own.get(page, k) == k or e["objectID"] not in seen:
                seen[e["objectID"]] = e
    return sorted(seen.values(), key=lambda e: e["objectID"])


def merge_sitemap(files: list[Path]) -> str:
    """Join sitemap.xml files: one <url> per <loc>, sorted."""
    ET.register_namespace("", SITEMAP_NS)
    urls: dict[str, ET.Element] = {}
    for f in files:
        if f.exists():
            for u in ET.parse(f).getroot():
                loc = u.findtext(f"{{{SITEMAP_NS}}}loc") or ""
                urls.setdefault(loc, u)
    root = ET.Element(f"{{{SITEMAP_NS}}}urlset")
    root.extend(urls[k] for k in sorted(urls))
    ET.indent(root)
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding="unicode") + "\n"


LIMIT = 150          # more changed pages than this: the sharded full render is faster
PROFILE = "incremental"


def html_of(page: str) -> str:
    return page[:-4] + ".html"


def resources(site: Path) -> list[str]:
    """The `resources:` globs of _quarto.yml (files Quarto copies as they are)."""
    out, inside = [], False
    for line in (site / "_quarto.yml").read_text(encoding="utf-8").splitlines():
        if re.match(r"\s+resources:\s*$", line):
            inside = True
        elif inside and re.match(r"\s+- ", line):
            out.append(line.split("- ", 1)[1].strip().strip("'\""))
        elif inside and line.strip():
            inside = False
    return out


def shared_files(site: Path) -> list[Path]:
    """Files every page's HTML depends on: the project config, the navbar, the
    script loaders, what _quarto.yml uses from _assets (the .html sources of
    site/bundle/ are not in pages), and project and paper figures (pages refer to them)."""
    config = (site / "_quarto.yml").read_text(encoding="utf-8")
    files = [site / f for f in ("_quarto.yml", "_nav.yml", "_bundle-head.html", "_bundle-body.html")]
    for f in sorted((site / "_assets").rglob("*")):
        if f.is_file() and (f.suffix != ".html" or f"_assets/{f.relative_to(site / '_assets').as_posix()}" in config):
            files.append(f)
    for folder in ("projects", "papers"):
        if (site / folder).is_dir():
            files += sorted(f for f in (site / folder).rglob("*") if f.is_file() and f.suffix != ".qmd")
    return [f for f in files if f.exists()]


def fingerprint(site: Path, salt: str = "") -> dict:
    digest = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()
    shared = hashlib.sha256(salt.encode())
    for f in shared_files(site):
        shared.update(f.relative_to(site).as_posix().encode() + b"\0" + digest(f).encode())
    return {"shared": shared.hexdigest(), "pages": {p: digest(site / p) for p in pages(site)}}


def changes(site: Path, cache: Path, salt: str = "") -> tuple[list[str], list[str]] | None:
    """(pages to render, pages removed) since the cached site, or None when the
    full render is needed (no cache, shared files changed, too many pages)."""
    mf = cache / "manifest.json"
    if not mf.exists() or not (cache / "_site").is_dir():
        print("full render: no cached site", flush=True)
        return None
    old, new = json.loads(mf.read_text(encoding="utf-8")), fingerprint(site, salt)
    if old.get("shared") != new["shared"]:
        print("full render: files shared by every page changed (config, styles, Quarto version)", flush=True)
        return None
    todo = sorted(p for p, h in new["pages"].items()
                  if old["pages"].get(p) != h or not (cache / "_site" / html_of(p)).exists())
    if len(todo) > LIMIT:
        print(f"full render: {len(todo)} pages changed (more than {LIMIT})", flush=True)
        return None
    return todo, sorted(set(old["pages"]) - set(new["pages"]))


def run_quarto(site: Path, todo: list[str]) -> int:
    """Render only `todo`, in one call, through a profile that lists them (JSON is YAML)."""
    profile = site / f"_quarto-{PROFILE}.yml"
    profile.write_text(json.dumps({"project": {"render": todo}}, indent=1), encoding="utf-8")
    try:
        return subprocess.run(["quarto", "render", "--profile", PROFILE], cwd=site).returncode
    finally:
        profile.unlink()


def merge_incremental(site: Path, old: Path, new: Path, out: Path, todo: list[str], removed: list[str]) -> None:
    """OUT = the cached site OLD, with the pages of NEW that were rendered (todo),
    removed pages dropped, resources copied again, search.json and sitemap.xml joined."""
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(old, out)
    fresh = {html_of(p) for p in todo}
    gone = {html_of(p) for p in removed}
    every = {html_of(p) for p in pages(site)}
    for rel in gone:
        (out / rel).unlink(missing_ok=True)
    special = {"search.json", "sitemap.xml"}
    if new.is_dir():
        for f in sorted(new.rglob("*")):
            rel = f.relative_to(new).as_posix()
            if f.is_file() and rel not in special and (rel in fresh or rel not in every):
                (out / rel).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(f, out / rel)            # a rendered page, or a support file
    for pattern in resources(site):                  # the data files and scripts change every build
        for src in site.glob(pattern):
            if src.is_file():
                (out / src.relative_to(site)).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, out / src.relative_to(site))
    for d in {pattern.split("/", 1)[0] for pattern in resources(site) if "/" in pattern}:
        if (out / d).is_dir() and not (site / d).is_dir():
            shutil.rmtree(out / d)
        elif (out / d).is_dir():                         # drop files the generator no longer writes
            for f in (out / d).rglob("*"):
                if f.is_file() and not (site / f.relative_to(out)).exists():
                    f.unlink()
    skip = fresh | gone
    kept = [e for e in json.loads((old / "search.json").read_text(encoding="utf-8"))
            if e["href"].split("#", 1)[0] not in skip] if (old / "search.json").exists() else []
    added = [e for e in json.loads((new / "search.json").read_text(encoding="utf-8"))
             if e["href"].split("#", 1)[0] in fresh] if (new / "search.json").exists() else []
    search = sorted({e["objectID"]: e for e in kept + added}.values(), key=lambda e: e["objectID"])
    (out / "search.json").write_text(json.dumps(search, ensure_ascii=False), encoding="utf-8")
    sitemap = merge_sitemap([new / "sitemap.xml", old / "sitemap.xml"])
    for rel in gone:
        sitemap = re.sub(r"\s*<url>\s*<loc>[^<]*/" + re.escape(rel) + r"</loc>.*?</url>", "", sitemap, flags=re.S)
    (out / "sitemap.xml").write_text(sitemap, encoding="utf-8")


def store(site: Path, cache: Path, built: Path, salt: str = "") -> None:
    """Make BUILT the cached site and record the manifest of the sources it came from."""
    cache.mkdir(parents=True, exist_ok=True)
    if (cache / "_site").exists() and (cache / "_site").resolve() != built.resolve():
        shutil.rmtree(cache / "_site")
    if built.resolve() != (cache / "_site").resolve():
        shutil.move(str(built), str(cache / "_site"))
    (cache / "manifest.json").write_text(json.dumps(fingerprint(site, salt), indent=0), encoding="utf-8")


def incremental(site: Path, cache: Path, salt: str = "", quarto=run_quarto) -> str:
    """Render what changed into the cached site; returns "incremental" or "full"."""
    plan_ = changes(site, cache, salt)
    if plan_ is None:
        return "full"
    todo, removed = plan_
    print(f"incremental: {len(todo)} page(s) to render, {len(removed)} removed", flush=True)
    for p in todo[:40]:
        print(f"  {p}")
    new = site / "_site"
    if new.exists():
        shutil.rmtree(new)
    if todo and quarto(site, todo) and quarto(site, todo):   # two tries, as in render()
        print("full render: quarto failed twice on this machine", flush=True)   # the shards run on others
        shutil.rmtree(new, ignore_errors=True)
        return "full"
    tmp = cache / "_site.new"
    merge_incremental(site, cache / "_site", new, tmp, todo, removed)
    shutil.rmtree(cache / "_site")
    tmp.rename(cache / "_site")
    store(site, cache, cache / "_site", salt)
    return "incremental"


def merge(site: Path, n: int, out: Path, shard_sites: list[Path]) -> int:
    if len(shard_sites) != n:
        print(f"error: {n} shards expected, {len(shard_sites)} given")
        return 2
    own = owner(site, n)
    missing = [p for p, k in own.items() if not (shard_sites[k] / p).exists()]
    if missing:
        print(f"error: {len(missing)} page(s) not rendered, e.g. {missing[0]}")
        return 1
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    special = {"search.json", "sitemap.xml"}
    conflicts = 0
    for k, s in enumerate(shard_sites):
        for f in sorted(s.rglob("*")):
            if not f.is_file():
                continue
            rel = f.relative_to(s).as_posix()
            if rel in special:
                continue
            dest = out / rel
            if rel in own:
                if own[rel] != k:
                    continue   # a stub or a stale copy; the owner's page wins
            elif dest.exists():
                if not filecmp.cmp(f, dest, shallow=False):
                    conflicts += 1
                    print(f"warning: {rel} differs between shards; kept the first")
                continue
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(f, dest)
    search = merge_search([s / "search.json" for s in shard_sites], own)
    (out / "search.json").write_text(json.dumps(search, ensure_ascii=False), encoding="utf-8")
    (out / "sitemap.xml").write_text(merge_sitemap([s / "sitemap.xml" for s in shard_sites]), encoding="utf-8")
    print(f"merged {n} shards: {len(own)} pages, {len(search)} search entries, {conflicts} conflict(s)")
    return 0


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description="Render the website in shards and merge them.")
    ap.add_argument("command", choices=["plan", "render", "rest", "merge", "incremental", "store"])
    ap.add_argument("paths", nargs="*", type=Path,
                    help="rest: the folder of the shards; merge: OUT then each shard's _site, in order; "
                         "store: the built site")
    ap.add_argument("--site", type=Path, default=ROOT / "site", help="the generated site folder")
    ap.add_argument("--of", type=int, help="number of shards")
    ap.add_argument("--shard", type=int, help="render: shard index, 0-based")
    ap.add_argument("--cache", type=Path, help="incremental, store: the cache folder")
    ap.add_argument("--salt", default="", help="incremental, store: e.g. the Quarto version")
    a = ap.parse_intermixed_args(argv)   # paths may follow --of (the CI merge step)
    site = a.site.resolve()
    if a.command in ("incremental", "store"):
        if a.cache is None:
            ap.error(f"{a.command} needs --cache")
        if a.command == "store":
            if len(a.paths) != 1:
                ap.error("store needs the built site folder")
            store(site, a.cache.resolve(), a.paths[0].resolve(), a.salt)
            return 0
        mode = incremental(site, a.cache.resolve(), a.salt)
        print(f"mode={mode}")
        if os.environ.get("GITHUB_OUTPUT"):
            with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as fh:
                fh.write(f"mode={mode}\n")
        return 0
    if a.of is None or a.of < 1:
        ap.error("--of must be at least 1")
    if a.command == "plan":
        own = owner(site, a.of)
        for k, units in enumerate(plan(site, a.of)):
            count = sum(1 for v in own.values() if v == k)
            print(f"shard {k}: {count} pages: {' '.join(units)}")
        return 0
    if a.command == "render":
        if a.shard is None or not 0 <= a.shard < a.of:
            ap.error("render needs --shard between 0 and --of minus 1")
        return render(site, a.shard, a.of)
    if a.command == "rest":
        if len(a.paths) != 1:
            ap.error("rest needs the folder of the shards")
        return rest(site, a.of, a.paths[0])
    if len(a.paths) < 2:
        ap.error("merge needs OUT and the shard _site folders")
    return merge(site, a.of, a.paths[0], a.paths[1:])


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
