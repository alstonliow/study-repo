#!/usr/bin/env python3
"""Download public course materials for Berkeley Stat 153 and MIT 18.642.

By default, files are saved under raw/math/statistics/BERKELEY_STAT153 and raw/math/finance/MIT_18642.
Videos are skipped; the MIT course ZIP contains the offline course site and
static resources.
"""

from __future__ import annotations

import argparse
import html.parser
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path


BERKELEY_ROOT = "https://stat153.berkeley.edu/fall-2025/"
MIT_ZIP = (
    "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-"
    "applications-in-finance-fall-2024/18.642-fall-2024.zip"
)
USER_AGENT = "study-repo-course-downloader/1.0 (personal study use)"
ASSET_SUFFIXES = {
    ".pdf",
    ".ipynb",
    ".rmd",
    ".qmd",
    ".r",
    ".py",
    ".csv",
    ".tsv",
    ".zip",
    ".xlsx",
    ".xls",
    ".png",
    ".jpg",
    ".jpeg",
    ".svg",
}
SKIP_SUFFIXES = {".mp4", ".mov", ".mp3", ".m4a", ".wav"}


class LinkParser(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.links: list[tuple[str, str]] = []
        self.current_href: str | None = None
        self.current_text: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "a":
            self.current_href = next((v for k, v in attrs if k == "href" and v), None)
            self.current_text = []
        elif tag in {"link", "source"}:
            for key, value in attrs:
                if key in {"href", "src"} and value:
                    self.links.append((value, ""))

    def handle_data(self, data: str) -> None:
        if self.current_href is not None:
            self.current_text.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "a" and self.current_href is not None:
            self.links.append((self.current_href, " ".join(self.current_text)))
            self.current_href = None
            self.current_text = []


def request(url: str, timeout: int) -> urllib.request.urlopen:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    return urllib.request.urlopen(req, timeout=timeout)


def safe_name(url: str) -> str:
    path = urllib.parse.urlsplit(url).path
    name = Path(urllib.parse.unquote(path)).name or "download"
    name = re.sub(r"[^A-Za-z0-9._-]+", "_", name)
    return name[:180]


def local_path_for(url: str, root: Path) -> Path:
    parsed = urllib.parse.urlsplit(url)
    path_parts = [
        re.sub(r"[^A-Za-z0-9._-]+", "_", urllib.parse.unquote(part))
        for part in parsed.path.split("/")
        if part
    ]
    if not path_parts:
        path_parts = ["index.html"]
    if parsed.query:
        stem = Path(path_parts[-1]).stem
        suffix = Path(path_parts[-1]).suffix
        path_parts[-1] = f"{stem}-{abs(hash(parsed.query)):x}{suffix}"
    return root.joinpath(*path_parts)


def fetch_bytes(url: str, timeout: int) -> tuple[bytes, str]:
    with request(url, timeout) as response:
        return response.read(), response.headers.get_content_type()


def save_file(url: str, target: Path, timeout: int) -> int:
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists() and target.stat().st_size:
        return target.stat().st_size
    data, _ = fetch_bytes(url, timeout)
    if not data:
        raise ValueError("empty response")
    target.write_bytes(data)
    return len(data)


def prohibited_material(url: str, label: str) -> bool:
    text = f"{url} {label}".lower()
    return bool(re.search(r"\b(slides?|exams?|quizzes|quiz|answer[-_ ]?keys?)\b", text))


def download_berkeley(destination: Path, timeout: int, max_pages: int) -> tuple[int, int]:
    base = BERKELEY_ROOT
    root = destination / "BERKELEY_STAT153"
    queue = [base]
    seen: set[str] = set()
    downloaded = 0
    failed = 0

    while queue and len(seen) < max_pages:
        page_url = queue.pop(0)
        page_url, _ = urllib.parse.urldefrag(page_url)
        if page_url in seen:
            continue
        seen.add(page_url)
        try:
            body, content_type = fetch_bytes(page_url, timeout)
            if "html" not in content_type:
                continue
            parser = LinkParser()
            parser.feed(body.decode("utf-8", errors="replace"))
        except (OSError, urllib.error.URLError, ValueError) as exc:
            print(f"[skip] {page_url}: {exc}", file=sys.stderr)
            failed += 1
            continue

        for href, label in parser.links:
            url = urllib.parse.urljoin(page_url, href)
            url, _ = urllib.parse.urldefrag(url)
            parsed = urllib.parse.urlsplit(url)
            if parsed.scheme not in {"http", "https"}:
                continue
            if prohibited_material(url, label):
                print(f"[skip] prohibited course material: {label.strip() or url}")
                continue
            suffix = Path(parsed.path.lower()).suffix
            if suffix in SKIP_SUFFIXES:
                continue
            if suffix in ASSET_SUFFIXES:
                target = local_path_for(url, root)
                try:
                    size = save_file(url, target, timeout)
                    print(f"[ok]   {target.relative_to(destination)} ({size:,} bytes)")
                    downloaded += 1
                except (OSError, urllib.error.URLError, ValueError) as exc:
                    print(f"[skip] {url}: {exc}", file=sys.stderr)
                    failed += 1
                time.sleep(0.1)
            elif url.startswith(base) and suffix in {"", ".html"} and url not in seen:
                queue.append(url)

    if queue:
        print(f"[info] stopped Berkeley page crawl at {max_pages} pages")
    return downloaded, failed


def download_mit(destination: Path, timeout: int) -> tuple[int, int]:
    target_dir = destination / "MIT_18642"
    target = target_dir / "18.642-fall-2024.zip"
    try:
        size = save_file(MIT_ZIP, target, timeout)
        print(f"[ok]   {target.relative_to(destination)} ({size:,} bytes)")
        with zipfile.ZipFile(target) as archive:
            bad_member = archive.testzip()
            if bad_member:
                raise zipfile.BadZipFile(f"corrupt member: {bad_member}")
        archive_dir = target_dir / "extracted"
        archive_dir.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(target) as archive:
            archive.extractall(archive_dir)
        print(f"[ok]   extracted to {archive_dir}")
        return 1, 0
    except (OSError, urllib.error.URLError, zipfile.BadZipFile, ValueError) as exc:
        print(f"[error] MIT 18.642: {exc}", file=sys.stderr)
        return 0, 1


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "raw",
        help="root destination (default: raw; creates BERKELEY_STAT153/ and MIT_18642/)",
    )
    parser.add_argument("--timeout", type=int, default=60, help="per-request timeout in seconds")
    parser.add_argument(
        "--max-berkeley-pages",
        type=int,
        default=80,
        help="maximum number of same-course Berkeley pages to inspect",
    )
    args = parser.parse_args()
    destination = args.output_dir.expanduser().resolve()
    destination.mkdir(parents=True, exist_ok=True)

    counts = [download_berkeley(destination, args.timeout, args.max_berkeley_pages),
              download_mit(destination, args.timeout)]
    downloaded = sum(item[0] for item in counts)
    failed = sum(item[1] for item in counts)
    print(f"\nDone: {downloaded} downloads, {failed} failed/skipped; destination: {destination}")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
