"""Resources (meta/SPEC.md §17.12): resource files, their node hierarchy,
editions and locators, and the resolver for legacy source keys.

A resource file is `resources/<slug>.yml` (public) or, read only by a private
build, `private/resources/<slug>.yml` (SPEC §17.14). A resource's nodes form a tree;
each node has a stable id and, per edition, a locator (`at`). A legacy source
key such as `fit1058-cn-5.4-q3` resolves deterministically:

    prefix -> resource + fixed edition;  pattern -> locator "5.4" and question 3;
    locator -> the one node whose `at` has "5.4" for that edition.

Locators are matched exactly ("1" is never "1.1"). A key that matches no node
is an error, never a guess. Model code reads resources through `load()`; the
labels of source keys come from `Sources` (build/sources.py), built on this.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

import yaml

ID = re.compile(r"res-[a-z0-9]+(?:-[a-z0-9]+)*")
YEAR = re.compile(r"\d{4}(?:-\d{2})?")      # `year:` on a resource or node: 2024, or an academic year 2025-26
URL = re.compile(r"https://\S+")
PROBLEM_URL = re.compile(r"https?://\S+")   # some judges (POJ) serve only http
DIFFICULTIES = ("easy", "medium", "hard")   # an online problem's own rating (SPEC §17.12.7 item 6)
YOUTUBE = re.compile(r"[A-Za-z0-9_-]{11}")   # `video: {youtube: ...}`: the id of the recording (SPEC §17.12.7 item 7)
OCW_PAGE = re.compile(r"https://ocw\.mit\.edu/courses/[a-z0-9-]+/resources/(?P<slug>[a-z0-9_-]+)/")   # one lecture's page
OCW_NUMBER = re.compile(r"(?:lecture|recitation)-(?P<n>\d+[a-z]?)(?:-|$)")     # the number in that page's slug


@dataclass
class Node:
    id: str
    kind: str                         # chapter | section | exercises | ...
    title: str
    at: dict[str, str]                # edition id -> locator in that edition
    parent: str                       # parent node id, or the resource id
    children: list[str] = field(default_factory=list)
    extra: dict = field(default_factory=dict)          # other fields, e.g. relationships (covers: [...])


@dataclass
class LegacyKeys:
    prefix: str
    edition: str
    pattern: re.Pattern
    label: str
    problem_label: str


@dataclass
class Resolution:
    """What a legacy key means: resource, edition, node, locator, question."""
    resource: str
    edition: str
    node: str
    locator: str
    question: int | None


@dataclass
class Resource:
    id: str
    path: Path
    kind: str
    title: str
    status: str
    editions: list[str]
    legacy: LegacyKeys | None
    nodes: dict[str, Node]            # in file order
    roots: list[str]
    visibility: str = "public"
    problems: list[str] = field(default_factory=list)   # found while loading
    meta: dict = field(default_factory=dict)            # the other fields (courses, authors, url, ...)
    current_marks: list[str] = field(default_factory=list)   # editions marked current: true
    originals: dict[str, dict[str, str]] = field(default_factory=dict)   # edition -> {html, pdf} (SPEC §17.16.11)

    @property
    def slug(self) -> str:
        return self.id[len("res-"):]

    @property
    def current(self) -> str:
        """The current edition (the one marked current, else the first)."""
        return self._current

    def locator(self, node_id: str) -> str:
        """The node's locator in the current edition ('' if it has none there)."""
        n = self.nodes.get(node_id)
        return n.at.get(self.current, "") if n else ""

    def short(self, locator: str) -> str:
        """'FIT1058 CN 5.5': the legacy label when there is one, else title and locator."""
        if self.legacy:
            return self.legacy.label.format(section=locator)
        return f"{self.title} {locator}".strip()

    def label(self, eid: str) -> str:
        """How a resource or one of its nodes is named in links:
        'FIT1058 Course Notes' or 'FIT1058 CN 5.5 Quantifiers'."""
        if eid == self.id:
            return self.title
        n = self.nodes[eid]
        loc = self.locator(eid)
        return f"{self.short(loc)} {n.title}" if loc else n.title

    def node_at(self, edition: str, locator: str) -> Node | None:
        """The node at an exact locator in one edition."""
        return self._at.get((edition, locator))

    def year_of(self, node_id: str = "") -> str:
        """The year of a node (exercise filter, SPEC §17.15.7): its own `year:`,
        else the nearest ancestor's, else the resource's; "" when none is set."""
        n = self.nodes.get(node_id)
        while n is not None:
            if "year" in n.extra:
                return str(n.extra["year"])
            n = self.nodes.get(n.parent)
        return str(self.meta.get("year", "") or "")

    def resolve(self, key: str) -> Resolution | str:
        """A legacy key -> Resolution, or the reason it does not resolve."""
        lk = self.legacy
        if lk is None or not key.startswith(lk.prefix):
            return f"source key '{key}' is not a key of {self.id}"
        m = lk.pattern.match(key)
        if not m:
            return f"source key '{key}' does not have the form of {lk.prefix}… keys"
        loc = m.group("section")
        node = self.node_at(lk.edition, loc)
        if node is None:
            return f"source key '{key}': no node of {self.id} is at {loc} in edition {lk.edition}"
        q = m.groupdict().get("n")
        return Resolution(self.id, lk.edition, node.id, loc, int(q) if q else None)

    def key_label(self, key: str) -> str | None:
        r = self.resolve(key)
        if isinstance(r, str) or self.legacy is None:
            return None
        fmt = self.legacy.problem_label if r.question is not None else self.legacy.label
        return fmt.format(section=r.locator, n=r.question)

    def __post_init__(self):
        self._current = next((e for e in self.editions if e in self.current_marks), self.editions[0] if self.editions else "")
        self._at: dict[tuple[str, str], Node] = {}
        for n in self.nodes.values():
            for ed, loc in n.at.items():
                if (ed, loc) in self._at:
                    self.problems.append(f"{n.id}: locator {loc} of edition {ed} is also "
                                         f"{self._at[(ed, loc)].id}")
                else:
                    self._at[(ed, loc)] = n


def video_problems(item: dict, locators: list[str]) -> list[str]:
    """What is wrong with a node's recording: `video`, `starts` and `frames` (SPEC §17.12.7 item 7)."""
    out = []
    if "videos" in item:                       # unknown fields are kept silently, so the likely slip is named
        out.append("the field is 'video', not 'videos'")
    v = item.get("video")
    if "video" in item:
        if item.get("kind") == "problem":
            out.append("a problem node has no video")
        if not isinstance(v, dict) or not v or set(v) - {"page", "youtube"}:
            out.append("video must be a mapping with page, youtube or both")
            v = {}
        if "page" in v:
            page = str(v["page"])
            ocw = OCW_PAGE.fullmatch(page)
            if not URL.fullmatch(page):
                out.append("video.page must be an https URL")
            elif page.startswith("https://ocw.mit.edu/") and not ocw:
                out.append("video.page must be the page of one lecture (https://ocw.mit.edu/courses/.../resources/.../)")
            elif ocw:
                n = OCW_NUMBER.match(ocw["slug"])
                if n and n["n"] not in locators:   # the gallery mixes lectures with other sessions
                    out.append(f"video.page is number {n['n']}, but the node is at {', '.join(locators) or 'no locator'}")
        if "youtube" in v and not (isinstance(v["youtube"], str) and YOUTUBE.fullmatch(v["youtube"])):
            out.append("video.youtube must be a YouTube id (11 characters, quoted if YAML reads it as something else)")
    covers = {str(x) for x in item.get("covers") or []}
    seconds: dict[str, dict[str, int]] = {}
    for name in ("starts", "frames"):
        if name not in item:
            continue
        if not (isinstance(v, dict) and v.get("youtube")):
            out.append(f"{name} needs video.youtube: the seconds belong to that recording")
        if not isinstance(item[name], dict) or not item[name]:
            out.append(f"{name} must map covered ids to seconds")
            continue
        for eid, sec in item[name].items():
            if str(eid) not in covers:
                out.append(f"{name}: '{eid}' is not under covers")
            if not isinstance(sec, int) or isinstance(sec, bool) or sec < 0:
                out.append(f"{name}: '{eid}' must be a whole number of seconds")
            else:
                seconds.setdefault(name, {})[str(eid)] = sec
    for eid, sec in seconds.get("frames", {}).items():      # the board follows the talk, never the other way round
        start = seconds.get("starts", {}).get(eid)
        if start is None or sec < start:
            out.append(f"frames: '{eid}' must be at or after its second in starts")
    return out


def frame_name(node_id: str, second: int) -> str:
    """The picture of the blackboard at one second of a node's recording, in resources/frames/."""
    return f"{node_id}-{second}.jpg"


def parse(path: Path) -> Resource:
    d = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    problems: list[str] = []
    rid = str(d.get("id", ""))
    if not ID.fullmatch(rid):
        problems.append(f"id '{rid}' must be res-<lowercase words joined by hyphens>")
    elif rid != "res-" + path.stem:
        problems.append(f"id '{rid}' must match the file name (res-{path.stem})")
    editions = [str(e["id"]) for e in d.get("editions") or []]
    nodes: dict[str, Node] = {}
    roots: list[str] = []
    recordings: dict[str, str] = {}   # page or YouTube id -> the node that has it

    def walk(items, parent: str) -> list[str]:
        ids = []
        for item in items or []:
            nid = str(item.get("id", ""))
            if not ID.fullmatch(nid) or not nid.startswith(rid + "-"):
                problems.append(f"node id '{nid}' must start with '{rid}-' (lowercase words joined by hyphens)")
            if nid in nodes:
                problems.append(f"node id '{nid}' is used twice")
            at = {str(k): str(v) for k, v in (item.get("at") or {}).items()}
            for ed in at:
                if ed not in editions:
                    problems.append(f"{nid}: edition '{ed}' is not listed under editions")
            nodes[nid] = Node(nid, str(item.get("kind", "")), str(item.get("title", "")), at, parent,
                              extra={k: v for k, v in item.items() if k not in ("id", "kind", "title", "at", "nodes")})
            problems.extend(f"{nid}: {x}" for x in video_problems(item, list(at.values())))
            for x in item["video"].values() if isinstance(item.get("video"), dict) else ():
                if str(x) in recordings:
                    problems.append(f"{nid}: video {x} is also {recordings[str(x)]}")
                recordings.setdefault(str(x), nid)
            if "year" in item and not YEAR.fullmatch(str(item["year"])):
                problems.append(f"{nid}: year must be like 2024 or 2025-26")
            if item.get("kind") == "problem":     # online practice problem (SPEC §17.12.7 item 6)
                if not PROBLEM_URL.fullmatch(str(item.get("url", ""))):
                    problems.append(f"{nid}: a problem node needs a url (https://...)")
                if "difficulty" in item and str(item["difficulty"]) not in DIFFICULTIES:
                    problems.append(f"{nid}: difficulty must be one of {', '.join(DIFFICULTIES)}")
                if d.get("unrated"):           # a judge left unscored (CSES): grouped by its sections
                    if "difficulty" in item or "rating" in item or "cf_rating" in item:
                        problems.append(f"{nid}: an unrated resource has no difficulty or rating")
                    if parent not in nodes or nodes[parent].kind != "section":
                        problems.append(f"{nid}: a problem of an unrated resource sits under a section node")
                elif ("difficulty" not in item and "rating" not in item and "cf_rating" not in item
                      and not d.get("rating_from")):      # a rating_from judge may leave a problem unrated (POJ, 2026-11-30)
                    problems.append(f"{nid}: a problem node needs a difficulty or a rating")
                if "cf_rating" in item:        # Codeforces' official problem rating (owner decision, 2026-11-30)
                    c = item["cf_rating"]
                    if not isinstance(c, int) or isinstance(c, bool) or c % 100 or not 800 <= c <= 3500:
                        problems.append(f"{nid}: cf_rating must be a multiple of 100 from 800 to 3500")
                    if "difficulty" in item or "rating" in item:
                        problems.append(f"{nid}: cf_rating cannot be combined with difficulty or rating")
                if "rating" in item:
                    r = item["rating"]
                    if not isinstance(r, int) or isinstance(r, bool) or not 0 <= r <= 10:
                        problems.append(f"{nid}: rating must be a whole number from 0 to 10")
                    if not d.get("rating_from"):
                        problems.append(f"{nid}: a rating needs rating_from on the resource (who rated it)")
                if item.get("nodes"):
                    problems.append(f"{nid}: a problem node has no child nodes")
            elif "difficulty" in item or "rating" in item or "cf_rating" in item:
                problems.append(f"{nid}: difficulty and rating are only for problem nodes")
            nodes[nid].children = walk(item.get("nodes"), nid)
            ids.append(nid)
        return ids
    roots = walk(d.get("nodes"), rid)
    lists = {str(x.get("id", "")) for x in d.get("lists") or []}     # named problem lists (SPEC §17.12.7 item 6)
    for x in d.get("lists") or []:
        if not x.get("id") or not x.get("label"):
            problems.append("lists: each list needs an id and a label")
    for n in nodes.values():
        for lid in n.extra.get("lists") or []:
            if str(lid) not in lists:
                problems.append(f"{n.id}: list '{lid}' is not declared under lists")
    lk = None
    if d.get("legacy_keys"):
        k = d["legacy_keys"]
        lk = LegacyKeys(str(k["prefix"]), str(k["edition"]), re.compile(k["pattern"]),
                        str(k.get("label", "{section}")), str(k.get("problem_label", k.get("label", "{section}"))))
        if lk.edition not in editions:
            problems.append(f"legacy_keys: edition '{lk.edition}' is not listed under editions")
        if "section" not in lk.pattern.groupindex:
            problems.append("legacy_keys: pattern needs a (?P<section>...) group")
    for key in ("authors", "url"):
        if key in d and not d[key]:
            problems.append(f"'{key}' is empty; leave it out instead")
    for key in ("video", "videos", "starts", "frames"):
        if key in d:
            problems.append(f"'{key}' belongs on a node, not on the resource")
    known = {"id", "kind", "title", "status", "editions", "legacy_keys", "nodes"}
    if "year" in d and not YEAR.fullmatch(str(d["year"])):
        problems.append("year must be like 2024 or 2025-26")
    return Resource(rid, path, str(d.get("kind", "")), str(d.get("title", "")), str(d.get("status", "draft")),
                    editions, lk, nodes, roots, problems=problems,
                    meta={k: v for k, v in d.items() if k not in known},
                    current_marks=[str(e["id"]) for e in d.get("editions") or [] if e.get("current")],
                    originals={str(e["id"]): {k: str(e[k]) for k in ("html", "pdf") if e.get(k)}
                               for e in d.get("editions") or [] if e.get("html") or e.get("pdf")})


def load(root: Path, visibility: str = "public") -> dict[str, Resource]:
    """The resources in root/resources/*.yml: the public ones under the repository
    root, the private ones under private/ (SPEC §17.14.1). Visibility follows
    from the folder."""
    folder = root / "resources"
    out = {}
    for p in sorted(folder.glob("*.yml")) if folder.exists() else []:
        r = parse(p)
        r.visibility = visibility
        out[r.id or p.stem] = r
    return out
