"""Tests for the build scripts, run on a small fixture repository (tests/fixture).

    make test                                   # run all tests
    python3 tests/test_build.py --update        # accept new site output as expected

The site test compares the generated pages with tests/expected/. When a change to
the output is intended, run with --update and review the diff of tests/expected/
before committing it. Nothing here touches notes/ or meta/ of the real repository.
"""

from __future__ import annotations

import contextlib
import filecmp
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest

os.environ["STUDY_SHOW_PROJECTS"] = "1"      # tests cover the projects feature, which the real site hides for now
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

HERE = Path(__file__).resolve().parent
BUILD = HERE.parent / "build"
FIXTURE = HERE / "fixture"
EXPECTED = HERE / "expected"
PY = sys.executable


def run(script: str, root: Path, *args: str, site: Path | None = None,
        private: bool = False) -> subprocess.CompletedProcess:
    env = dict(os.environ, STUDY_ROOT=str(root))
    env.pop("STUDY_PRIVATE", None)
    if private:
        env["STUDY_PRIVATE"] = "1"
    if site:
        env["STUDY_SITE"] = str(site)
    return subprocess.run([PY, str(BUILD / script), *args], env=env, capture_output=True, text=True)


def generate(root: Path, private: bool = False) -> Path:
    site = root / "site"
    site.mkdir(exist_ok=True)
    r = run("make_site.py", root, site=site, private=private)
    if r.returncode:
        raise AssertionError(r.stdout + r.stderr)
    return site


GENERATED = ["notes", "parts", "courses", "library", "library.qmd", "projects", "projects.qmd", "papers", "papers.qmd", "index.qmd",
             "_nav.yml", "search", "sidebar.json", "site-data.json", "graph.json", "blocks.json", "bundle", "_bundle-head.html", "_bundle-body.html"]


def copy_generated(site: Path, dest: Path) -> None:
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    for name in GENERATED:
        src = site / name
        if src.is_dir():
            shutil.copytree(src, dest / name)
        elif src.exists():
            shutil.copy2(src, dest / name)


def diff_dirs(a: Path, b: Path) -> list[str]:
    out = []
    cmp = filecmp.dircmp(a, b)
    out += [f"only in expected: {x}" for x in cmp.left_only]
    out += [f"only in output: {x}" for x in cmp.right_only]
    for f in cmp.common_files:
        if (a / f).read_bytes() != (b / f).read_bytes():
            out.append(f"differs: {f}")
    for d in cmp.common_dirs:
        out += [f"{d}/{x}" for x in diff_dirs(a / d, b / d)]
    return out


class Repo(unittest.TestCase):
    """Each test works on a fresh copy of the fixture."""

    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="study-test-"))
        self.root = self.tmp / "repo"
        shutil.copytree(FIXTURE, self.root)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def edit(self, rel: str, old: str, new: str) -> None:
        p = self.root / rel
        text = p.read_text(encoding="utf-8")
        self.assertIn(old, text, f"fixture changed? '{old}' not in {rel}")
        p.write_text(text.replace(old, new, 1), encoding="utf-8")

    def check(self) -> subprocess.CompletedProcess:
        return run("check.py", self.root)


class TestSite(Repo):
    def test_reference_in_a_proof_title(self):
        self.edit("notes/t/alpha/first/note.md", "::: {.proof}\n1. Trivial.",
                  '::: {.proof name="Proof of @thm-widget"}\n1. Trivial, by @def-widget.')
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text(encoding="utf-8")
        head = next(ln for ln in page.splitlines() if ln.startswith("::: {.proof name="))
        self.assertRegex(head, r'^::: \{\.proof name="Proof of \[(?:[^"\\]|\\")*\]\(#thm-widget\)"\}$')
        self.assertIn('data-note=\\"', head)                 # quotes escaped in the attribute
        self.assertRegex(page, r'by \[[^\n]*data-note="')     # and left alone in the text

    def test_output_matches_expected(self):
        out = self.tmp / "out"
        copy_generated(generate(self.root), out)
        problems = diff_dirs(EXPECTED, out) if EXPECTED.exists() else ["tests/expected/ is missing"]
        self.assertEqual(problems, [], "generated site differs from tests/expected/ "
                                       "(run: python3 tests/test_build.py --update, then review)")

    def test_search_index(self):
        out = generate(self.root) / "search"
        m = json.loads((out / "manifest.json").read_text())
        ids = [s["id"] for s in m["sources"]]
        self.assertEqual(ids, ["notes", "blocks", "branches", "pages", "courses", "papers", "problems", "practice", "text"])
        fx = m["facets"]
        core = ["kind", "course", "part", "origin", "status", "judge", "list"]
        self.assertEqual(list(fx)[:len(core)], core)
        rel = list(fx)[len(core):]                       # relation facets: each type, its inverse, @-references
        self.assertEqual(rel[:4], ["requires", "required-by", "uses", "used-by"])
        self.assertEqual(rel[-2:], ["references", "referenced-by"])
        self.assertTrue(all(fx[f] == {"file": "search/entities.json"} for f in rel))
        ents = json.loads((out / "entities.json").read_text())["values"]
        self.assertEqual([e[0] for e in ents], list(range(len(ents))))
        seen = set()
        for name, f in fx.items():                        # names are normalised: lower case, letters, digits, dots
            for vid, label, names in f.get("values", []) + (ents if name == "kind" else []):
                self.assertTrue(names and all(re.fullmatch(r"[a-z0-9.]+", x) for x in names), (name, vid))
        for s in m["sources"]:
            if s["format"] != "table":
                continue
            d = json.loads((out.parent / s["file"]).read_text())
            cols = d["cols"]
            if "r" in cols:                                   # relations point to listed entities
                i = cols.index("r")
                for r in d["rows"]:
                    for f, xs in (r[i] if len(r) > i and r[i] else {}).items():
                        self.assertIn(f, rel)
                        self.assertTrue(all(0 <= x < len(ents) for x in xs))
                        seen |= {(f, ents[x][1]) for x in xs}
            for facet, col in s.get("facets", {}).items():   # every facet value is listed in the manifest
                if facet in rel:
                    self.assertEqual(col, "r." + facet)
                    continue
                ids = {v[0] for v in fx[facet]["values"]}
                if col.startswith("="):
                    self.assertIn(col[1:], ids)
                    continue
                for r in d["rows"]:
                    v = r[cols.index(col)] if len(r) > cols.index(col) else None
                    if v is not None and col in d["values"]:
                        v = d["values"][col][v]
                    for x in (v if isinstance(v, list) else [] if v is None else [v]):
                        self.assertIn(x, ids, (s["id"], facet))
            self.assertTrue({"t", "h"} <= set(cols) | set(s.get("templates", {})))
            for c, vals in d["values"].items():
                i = cols.index(c)
                self.assertTrue(all(r[i] is None or r[i] < len(vals) for r in d["rows"] if len(r) > i))
            if s["id"] == "notes":
                self.assertIn("notes/t/alpha/first.html", [r[cols.index("h")] for r in d["rows"]])
            if s["id"] == "blocks":                       # label as on the page: 'Word number', then '(Name)'
                self.assertEqual(s["templates"]["t"], "{l} ({m})")
                for r in d["rows"]:
                    self.assertRegex(r[cols.index("l")], r"^\w+( [\d.]+)?$")
                    self.assertTrue(r[cols.index("h")].startswith("#" + r[cols.index("k")] + "-"))
                    self.assertIn(r[cols.index("k")], m["colours"] | {"rmk": 0, "clm": 0, "fig": 0})
            if s["id"] == "problems":                     # every exercise of a note, with its solution state
                self.assertTrue(s["lazy"] and s["after"])
                rows = {r[cols.index("h")]: r + [None] * (len(cols) - len(r)) for r in d["rows"]}
                self.assertIn("#prob-first-01", rows)
                self.assertEqual(rows["#prob-first-withheld"][cols.index("s")], "w")
                self.assertRegex(rows["#prob-first-01"][cols.index("l")], r"^Exercise [\d.]+$")
                self.assertEqual(d["values"]["o"][rows["#prob-first-01"][cols.index("o")]], "self")
                self.assertEqual(s["facets"]["status"], "s")
                self.assertEqual(fx["status"]["empty"], "n")
        self.assertIn(("requires", "1.1 First note"), seen)              # second requires first
        self.assertIn(("required-by", "1.2 Second note"), seen)
        self.assertNotIn("prob-alpha-review-01", {x for _, x in seen})   # labelled as the pages do

    def test_plain_statement(self):
        sys.path.insert(0, str(BUILD))
        from search_index import plain
        self.assertEqual(plain("Show **that** $a_1 * b_2$ holds (@thm-x).\n\n```python\nx = 1\n```\n"),
                         "Show that $a_1 * b_2$ holds Theorem.")
        self.assertEqual(plain("Pay \\$5 and \\$10 for $x$."), "Pay \\$5 and \\$10 for $x$.")
        self.assertEqual(plain("::: {.callout-note}\nSee [the notes](x.html) and $$\nx^2\n$$\n:::"), "See the notes and $x^2$")
        cut = plain("word " * 10 + "$a + b + c$ tail", limit=60)
        self.assertTrue(cut.endswith(" …") and cut.count("$") % 2 == 0)

    def test_note_graph(self):
        d = json.loads((generate(self.root) / "graph.json").read_text())
        self.assertEqual(set(d), {"types", "notes", "req", "rel"})
        self.assertNotIn("requires", [t[0] for t in d["types"]])
        self.assertIn("t/alpha/first", d["notes"])
        n = len(d["notes"])
        for a, b in d["req"]:
            self.assertTrue(a < n and b < n and a != b)
        for a, b, t in d["rel"]:
            self.assertTrue(a < n and b < n and a != b and t < len(d["types"]))

    def test_scope_wrapping(self):
        site = generate(self.root)
        second = (site / "notes/t/alpha/second.qmd").read_text()
        self.assertIn('.scope-block data-courses="" data-kind="rmk"', second)
        third = (site / "notes/t/beta/third.qmd").read_text()
        self.assertIn('data-courses="" data-kind="prp"', third)      # only def-third is covered
        data = json.loads((site / "site-data.json").read_text())
        self.assertEqual(data["pages"]["notes/t/beta/third.html"], ["demo"])


class TestCoding(Repo):
    def test_page_has_editor_data_and_badge(self):
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('data-item="prob-first-code" data-level="" data-kind="code" data-packages=""', page)
        self.assertIn('data-item="prob-first-01" data-level="medium" data-kind="written"', page)
        self.assertIn("[Code]{.code-badge}", page)
        self.assertIn("::: {.coding-starter}", page)
        self.assertIn("::: {.coding-tests}", page)
        self.assertIn('[[DEMO 1.10 Basics exercises]{.src-key data-src="res-demo-basics-exercises"}]{.problem-source}', page)   # a node id as source
        self.assertIn("{.sol-none .sol-withheld}", page)

    def test_pdf_prints_starter_not_tests(self):
        r = run("make_pdf.py", self.root, "--markdown-only", "--name", "t")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        md = (self.root / "out/pdf/t.qmd").read_text()
        self.assertIn('def double(x):\n    """Return 2 * x."""\n    ...', md)
        self.assertNotIn("def test_zero", md)
        self.assertIn("return 2 * x", md[md.index("# Solutions"):])


class TestTokens(unittest.TestCase):
    """build/tokens.py rewrites only the marked regions, and --check sees stale files."""

    FILES = ["site/_assets/tokens.json", "site/_assets/theme-light.scss", "site/_assets/theme-dark.scss",
             "site/_assets/styles.css", "site/_assets/print.html", "build/figures.tex"]

    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="study-tokens-"))
        for rel in self.FILES:
            (self.tmp / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(HERE.parent / rel, self.tmp / rel)
        (self.tmp / "anim/src/lib").mkdir(parents=True)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def tokens(self, *args: str) -> subprocess.CompletedProcess:
        env = {**os.environ, "STUDY_ROOT": str(self.tmp)}
        return subprocess.run([PY, str(BUILD / "tokens.py"), *args],
                              env=env, capture_output=True, text=True)

    def test_regions_follow_the_tokens(self):
        self.assertEqual(self.tokens().returncode, 0)
        self.assertEqual(self.tokens("--check").returncode, 0)
        before = (self.tmp / "site/_assets/styles.css").read_text(encoding="utf-8")
        src = self.tmp / "site/_assets/tokens.json"
        src.write_text(src.read_text(encoding="utf-8").replace('"defc":   "blue.fg"', '"defc":   "#123456"'), encoding="utf-8")
        stale = self.tokens("--check")
        self.assertEqual(stale.returncode, 1)
        self.assertIn("styles.css", stale.stdout)
        self.tokens()
        after = (self.tmp / "site/_assets/styles.css").read_text(encoding="utf-8")
        self.assertIn("--defc: #123456;", after)
        outside = lambda text: re.sub(r"/\* tokens:(\w+) \*/.*?/\* /tokens:\1 \*/", "", text, flags=re.S)
        self.assertEqual(outside(before), outside(after))
        self.assertIn("#123456", (self.tmp / "anim/src/lib/tokens.gen.ts").read_text(encoding="utf-8"))


class TestAnimations(Repo):
    """Animation blocks, scenes and pseudocode export (meta/SPEC.md §18)."""
    NOTE = "notes/t/alpha/first/note.md"
    ALGO = ("```{=latex}\n\\begin{algorithm}\n\\caption{Find $x_{\\min}$}\n\\begin{algorithmic}\n"
            "\\STATE $m\\gets x_1$\n\\RETURN $m$\n\\end{algorithmic}\n\\end{algorithm}\n```\n")

    def add(self, text: str) -> None:
        p = self.root / self.NOTE
        p.write_text(p.read_text(encoding="utf-8") + "\n" + text, encoding="utf-8")

    def scene(self, fid: str) -> None:
        d = self.root / "anim" / "scenes"
        d.mkdir(parents=True, exist_ok=True)
        (d / f"{fid}.tsx").write_text("// scene\n", encoding="utf-8")

    def block(self, extra: str = "") -> str:
        return f"::: {{#fig-first-1 .animation{extra}}}\nThe run on a small list.\n:::\n"

    def test_block_with_scene_is_clean_and_exported(self):
        self.add(self.ALGO + "\n" + self.block())
        self.scene("fig-first-1")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("animations: 1/1 algorithms", r.stdout)
        r = run("anim_data.py", self.root)
        self.assertEqual(r.returncode, 0, r.stderr)
        data = json.loads((self.root / "anim/gen/fig-first-1.json").read_text(encoding="utf-8"))
        self.assertEqual(data["note"], "t/alpha/first")
        self.assertEqual(data["caption"], "The run on a small list.")
        self.assertEqual(data["algorithm"]["caption"], "Find $x_{\\min}$")
        self.assertTrue(data["algorithm"]["source"].startswith("\\begin{algorithm}"))

    def test_scene_stamp_goes_stale_when_the_algorithm_changes(self):
        self.add(self.ALGO + "\n" + self.block())
        self.scene("fig-first-1")
        algo = self.root / "anim/scenes/fig-first-1.algo.ts"
        algo.write_text("// scene algorithm\n", encoding="utf-8")
        r = self.check()
        self.assertIn("fig-first-1.algo.ts: no `// note-source:` stamp", r.stdout)
        r = run("anim_data.py", self.root, "--stamp")
        self.assertIn("stamped 1 scene(s)", r.stdout)
        self.assertTrue(algo.read_text(encoding="utf-8").startswith("// note-source: "))
        self.assertNotIn("note-source", self.check().stdout)
        note = self.root / "notes/t/alpha/first/note.md"
        note.write_text(note.read_text(encoding="utf-8").replace("Find", "Seek"), encoding="utf-8")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("the algorithm block in notes/t/alpha/first changed since the scene was written", r.stdout)
        run("anim_data.py", self.root, "--stamp", "fig-first-1")
        self.assertNotIn("note-source", self.check().stdout)

    def test_stale_export_is_removed(self):
        (self.root / "anim/gen").mkdir(parents=True)
        (self.root / "anim/gen/fig-gone-1.json").write_text("{}", encoding="utf-8")
        run("anim_data.py", self.root)
        self.assertFalse((self.root / "anim/gen/fig-gone-1.json").exists())

    def test_missing_scene(self):
        self.add(self.ALGO + "\n" + self.block())
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("has no scene anim/scenes/fig-first-1.tsx", r.stdout)

    def test_scene_without_block(self):
        self.scene("fig-first-7")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("anim/scenes/fig-first-7.tsx: scene without an animation block", r.stdout)

    def test_no_algorithm_before(self):
        self.add(self.block() + "\n" + self.ALGO)
        self.scene("fig-first-1")
        r = self.check()
        self.assertIn("no algorithm block before it", r.stdout)

    def test_named_algorithm(self):
        self.add(self.block(' algorithm="Find $x_{\\min}$"') + "\n" + self.ALGO)
        self.scene("fig-first-1")
        self.assertEqual(self.check().returncode, 0)
        self.edit(self.NOTE, 'algorithm="Find', 'algorithm="Lose')
        r = self.check()
        self.assertIn('no algorithm captioned "Lose $x_{\\min}$"', r.stdout)

    def test_site_and_pdf_leave_animations_out_until_built(self):
        self.add(self.ALGO + "\n" + self.block())
        self.scene("fig-first-1")
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text(encoding="utf-8")
        self.assertNotIn("The run on a small list.", page)
        self.assertIn('<pre class="pseudocode">', page)

    def built(self, fid: str) -> None:
        """What `make anim` leaves for one scene: its bundle, the player, key frames."""
        dist, out = self.root / "anim" / "dist", self.root / "anim" / "output" / fid
        (dist / "scenes").mkdir(parents=True)
        (dist / "player.js").write_text("export {};\n", encoding="utf-8")
        (dist / "scenes" / f"{fid}.js").write_text("export {};\n", encoding="utf-8")
        figs = [{"file": f"0{i}.png", "title": f"Step {i}", "caption": "x < y & done", "frame": 10 * i} for i in (1, 2, 3)]
        for theme in ("light", "dark"):
            (out / theme).mkdir(parents=True)
            for f in figs:
                (out / theme / f["file"]).write_bytes(b"png")
        (out / "manifest.json").write_text(json.dumps({"id": fid, "figures": figs}), encoding="utf-8")

    def test_built_animation_is_a_player_with_its_key_frames(self):
        self.add(self.ALGO + "\n" + self.block())
        self.scene("fig-first-1")
        self.built("fig-first-1")
        site = generate(self.root)
        page = (site / "notes/t/alpha/first.qmd").read_text(encoding="utf-8")
        self.assertIn('<div class="anim" data-anim="fig-first-1"', page)
        self.assertEqual(page.count('<button data-frame="'), 3)
        self.assertIn("x &lt; y &amp; done", page)
        self.assertIn("The run on a small list.", page)            # the caption, after the player
        self.assertLess(page.index('class="anim"'), page.index("The run on a small list."))
        for f in ("player.js", "scenes/fig-first-1.js", "frames/fig-first-1/manifest.json",
                  "frames/fig-first-1/dark/03.png"):
            self.assertTrue((site / "anim" / f).exists(), f)

    def test_show_animations_inserts_or_drops(self):
        sys.path.insert(0, str(BUILD))
        import transforms
        text = "Before.\n\n" + self.block() + "\nAfter."
        shown = transforms.show_animations(text, lambda bid: ["SHOWN " + bid])
        self.assertIn("::: {#fig-first-1 .animation}\nSHOWN fig-first-1\n\nThe run on a small list.\n:::", shown)
        dropped = transforms.show_animations(text, lambda bid: None)
        self.assertNotIn("animation", dropped)
        self.assertIn("Before.", dropped)
        self.assertIn("After.", dropped)

    def test_export_has_the_typeset_lines(self):
        self.add(self.ALGO + "\n" + self.block())
        run("anim_data.py", self.root)
        data = json.loads((self.root / "anim/gen/fig-first-1.json").read_text(encoding="utf-8"))
        self.assertEqual([ln["text"] for ln in data["algorithm"]["lines"]], ["$m\\gets x_1$", "return $m$"])
        self.assertEqual(data["algorithm"]["title"], [["text", "Find "], ["math", "x_{\\min}"]])

    def test_uncovered_algorithm_is_counted_not_an_error(self):
        self.add(self.ALGO)
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("animations: 0/1 algorithms", r.stdout)

    def exempt(self, text: str) -> None:
        (self.root / "anim").mkdir(exist_ok=True)
        (self.root / "anim" / "exempt.yml").write_text(text, encoding="utf-8")

    ENTRY = "- note: t/alpha/first\n  algorithm: Find $x_{\\min}$\n  reason: too small to animate.\n"

    def test_exempt_algorithm_counts_as_covered(self):
        self.add(self.ALGO)
        self.exempt(self.ENTRY)
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("animations: 1/1 algorithms (1 exempt)", r.stdout)
        r = run("anim_data.py", self.root, "--coverage")
        self.assertIn("   0      1 / 1     t/alpha", r.stdout)

    def test_exempt_entry_must_resolve(self):
        self.add(self.ALGO)
        self.exempt(self.ENTRY.replace("Find", "Lose") + "- note: t/none\n  algorithm: X\n  reason: r\n"
                    + "- note: t/alpha/first\n  algorithm: Find $x_{\\min}$\n")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn('entry 1: no single algorithm captioned "Lose $x_{\\min}$" in t/alpha/first', r.stdout)
        self.assertIn("entry 2: no note t/none", r.stdout)
        self.assertIn("entry 3: needs exactly note, algorithm and reason", r.stdout)

    def test_exempt_entry_listed_twice_or_animated(self):
        self.add(self.ALGO + "\n" + self.block())
        self.scene("fig-first-1")
        self.exempt(self.ENTRY + self.ENTRY.replace("too small", "again"))
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("entry 1: \"Find $x_{\\min}$\" in t/alpha/first has an animation", r.stdout)
        self.assertIn("entry 2: \"Find $x_{\\min}$\" in t/alpha/first is listed twice", r.stdout)


class TestAttributes(unittest.TestCase):
    """Pandoc attribute strings (model.attrs_of)."""

    def test_escaped_quote_in_value(self):
        sys.path.insert(0, str(BUILD))
        import model
        a = model.attrs_of(r'#rmk-x .remark name="More than \"$= \infty$\"" uses="y"')
        self.assertEqual(a["name"], r'More than "$= \infty$"')
        self.assertEqual((a["id"], a["classes"], a["uses"]), ("rmk-x", ["remark"], "y"))


class TestAlgorithmic(unittest.TestCase):
    """Pseudocode as lines, numbered and indented like pseudocode.js (meta/SPEC.md §18.3)."""
    SRC = ("\\begin{algorithm}\n\\caption{Sum of $A$}\n\\begin{algorithmic}\n\\INPUT array $A[1..n]$\n"
           "\\STATE $s\\gets0$ \\COMMENT{running total}\n\\FOR{$i=1$ \\TO $n$}\n\\IF{$A[i]>0$ \\AND \\CALL{Ok}{$i$}}\n"
           "\\STATE $s\\gets s+A[i]$\n\\ELSE\n\\STATE \\textbf{skip}\n\\ENDIF\n\\ENDFOR\n\\RETURN $s$\n"
           "\\end{algorithmic}\n\\end{algorithm}")

    def setUp(self):
        sys.path.insert(0, str(BUILD))
        import algorithmic
        self.A = algorithmic
        self.t = algorithmic.typeset(self.SRC)

    def test_numbers_depths_and_words(self):
        rows = [(ln["n"], ln["depth"], ln["text"]) for ln in self.t["lines"]]
        self.assertEqual(rows, [
            (None, 0, "Input: array $A[1..n]$"),
            (1, 0, "$s\\gets0$  ▷ running total"),
            (2, 0, "for $i=1$ to $n$ do"),
            (3, 1, "if $A[i]>0$ and Ok($i$) then"),
            (4, 2, "$s\\gets s+A[i]$"),
            (5, 1, "else"),
            (6, 2, "skip"),
            (7, 1, "end if"),
            (8, 0, "end for"),
            (9, 0, "return $s$"),
        ])

    def test_part_kinds(self):
        line3 = self.t["lines"][3]["parts"]
        self.assertIn(["kw", "if"], line3)
        self.assertIn(["fn", "Ok"], line3)
        self.assertIn(["math", "A[i]>0"], line3)
        self.assertIn(["comment", "  ▷ running total"], self.t["lines"][1]["parts"])
        self.assertEqual(self.t["caption"], [["text", "Sum of "], ["math", "A"]])

    def test_line_by_text(self):
        self.assertEqual(self.A.line(self.t["lines"], "A[i]>0"), 3)
        with self.assertRaises(self.A.Unsupported):
            self.A.line(self.t["lines"], "s\\gets")      # two lines

    def test_unsupported_command(self):
        with self.assertRaises(self.A.Unsupported):
            self.A.typeset(self.SRC.replace("\\textbf{skip}", "\\frobnicate{skip}"))


class TestCheck(Repo):
    def test_fixture_is_clean(self):
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)

    def assertError(self, text: str):
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn(text, r.stdout)

    def test_duplicate_id(self):
        self.edit("notes/t/beta/third/note.md", "#prp-third", "#thm-widget")
        self.assertError("duplicate id 'thm-widget'")

    def test_broken_reference(self):
        self.edit("notes/t/alpha/second/note.md", "@def-widget", "@def-nothing")
        self.assertError("broken reference @def-nothing")

    def test_reference_inside_maths(self):
        self.edit("notes/t/alpha/first/note.md", "$$ w = 1. $$", "$$ w = 1 \\text{ @thm-gadget} $$")
        self.assertError("inside maths cannot be a link")

    def test_algorithm_the_website_cannot_show(self):
        algo = ("\n```{=latex}\n\\begin{algorithm}\n\\caption{Sum}\n\\begin{algorithmic}\n"
                "\\STATE $s\\gets0$;%s $t\\quad\\gets1$\n\\end{algorithmic}\n\\end{algorithm}\n```\n")
        note = self.root / "notes/t/beta/third/note.md"
        old = note.read_text(encoding="utf-8")
        note.write_text(old + algo % "", encoding="utf-8")
        self.assertNotIn("cannot show this algorithm", self.check().stdout)
        note.write_text(old + algo % " \\quad", encoding="utf-8")
        self.assertError("the website cannot show this algorithm")

    def test_missing_yaml_field(self):
        self.edit("notes/t/beta/third/note.md", "status: done\n", "")
        self.assertError("missing YAML field 'status'")

    def test_problem_without_origin(self):
        self.edit("notes/t/alpha/first/exercise.md", 'origin="self" ', "")
        self.assertError("problem missing origin")

    def code_md(self, text: str) -> None:
        (self.root / "notes/t/alpha/first/code.md").write_text(text, encoding="utf-8")

    def test_code_example_needs_origin(self):
        self.code_md('::: {#exm-first-code-1 .example}\n```{.python .runnable}\nprint(1)\n```\n:::\n')
        self.assertError("code example needs origin")

    def test_copied_code_needs_source(self):
        self.code_md('::: {#exm-first-code-1 .example origin="adapted"}\n```{.python}\nprint(1)\n```\n:::\n')
        self.assertError("origin=adapted needs a source key")

    def test_code_syntax_error(self):
        self.code_md('::: {#exm-first-code-1 .example origin="self"}\n```{.python}\nprint(1\n```\n:::\n')
        self.assertError("Python syntax error")

    def test_code_example_ok(self):
        self.code_md('::: {#exm-first-code-1 .example origin="self"}\n```{.python .runnable packages="numpy"}\nprint(1)\n```\n\n```text\n1\n```\n:::\n')
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)

    # coding exercises (SPEC §6.4) and withheld solutions (§6.2 item 6)
    EX = "notes/t/alpha/first/exercise.md"
    SOL = "notes/t/alpha/first/solution.md"

    def test_coding_solution_runs(self):
        r = self.check()
        self.assertIn("coding: 1 exercises, 1 solutions run against their tests", r.stdout)
        self.assertNotIn("prob-first-withheld", r.stdout)          # withheld: no warning

    def test_coding_wrong_solution(self):
        self.edit(self.SOL, "return 2 * x", "return x + 2")
        self.assertError("solution of 'prob-first-code' does not pass its tests: failed: test_zero")

    def test_coding_starter_must_fail(self):
        self.edit(self.EX, '"""Return 2 * x."""\n    ...', '"""Return 2 * x."""\n    return x * 2')
        self.assertError("the starter of 'prob-first-code' passes its tests")

    def test_coding_is_never_external(self):
        self.edit(self.EX, 'coding origin="adapted"', 'coding origin="external"')
        self.assertError("a coding exercise has origin self or adapted")

    def test_coding_needs_one_tests_fence(self):
        self.edit(self.EX, "{.python .tests}", "{.python}")
        self.assertError("needs exactly one {.python .tests} fence (found 0)")

    def test_coding_syntax_error(self):
        self.edit(self.SOL, "return 2 * x", "return 2 * (x")
        self.assertError("solution of 'prob-first-code': Python syntax error")

    def test_coding_packages_allowed_only(self):
        self.edit(self.EX, 'coding origin="adapted"', 'coding packages="torch" origin="adapted"')
        self.assertError("package 'torch' is not allowed")

    def test_coding_undeclared_import(self):
        self.edit(self.SOL, "    return 2 * x", "    import numpy\n    return 2 * x")
        self.assertError("solution of 'prob-first-code' imports numpy")

    # C coding exercises (SPEC §6.4 item 10): the Python fixture exercise turned into C
    def to_c(self, sol_body: str = "return 2 * x;") -> None:
        self.edit(self.EX, """```{.python .starter}
def double(x):
    \"\"\"Return 2 * x.\"\"\"
    ...
```

```{.python .tests}
def test_small():
    assert double(2) == 4


def test_zero():
    assert double(0) == 0
```""", """```{.c .starter}
int double_it(int x) { return 0; }
```

```{.c .tests}
void test_small(void) { assert(double_it(2) == 4); }
void test_zero(void) { assert(double_it(0) == 0); }
```""")
        self.edit(self.SOL, """```{.python}
def double(x):
    \"\"\"Return 2 * x.\"\"\"
    return 2 * x
```""", "```{.c}\nint double_it(int x) { %s }\n```" % sol_body)

    def test_c_solution_runs(self):
        self.to_c()
        r = self.check()
        self.assertIn("coding: 1 exercises, 1 solutions run against their tests", r.stdout)
        self.assertNotIn("prob-first-code", r.stdout)

    def test_c_wrong_solution(self):
        self.to_c("return x + 2;")
        self.assertError("solution of 'prob-first-code' does not pass its tests: failed: test_zero (assertion failed)")

    def test_c_crash_fails_one_test(self):
        self.to_c("if (x == 0) { volatile int *p = 0; *p = 1; } return 2 * x;")
        self.assertError("does not pass its tests: failed: test_zero (signal")

    def test_c_compile_error(self):
        self.to_c("return 2 * x")
        self.assertError("solution of 'prob-first-code' does not pass its tests: compile error")

    def test_c_header_not_allowed(self):
        self.to_c("return 2 * x; }\n#include <curl/curl.h>\nint unused(void) { return 0;")
        self.assertError("solution of 'prob-first-code' includes curl/curl.h")

    def test_c_mixed_languages(self):
        self.to_c()
        self.edit(self.EX, "{.c .tests}", "{.python .tests}")
        self.assertError("the .tests fence must be {.c .tests}")

    def to_bash(self, sol_body: str = 'echo $(( 2 * $1 ))') -> None:
        self.edit(self.EX, """```{.python .starter}
def double(x):
    \"\"\"Return 2 * x.\"\"\"
    ...
```

```{.python .tests}
def test_small():
    assert double(2) == 4


def test_zero():
    assert double(0) == 0
```""", """```{.bash .starter}
double_it() { return 1; }
```

```{.bash .tests}
test_small() { [[ "$(double_it 2)" == 4 ]]; }
function test_zero { [[ "$(double_it 0)" == 0 ]]; }
```""")
        self.edit(self.SOL, """```{.python}
def double(x):
    \"\"\"Return 2 * x.\"\"\"
    return 2 * x
```""", "```{.bash}\ndouble_it() { %s; }\n```" % sol_body)

    def test_bash_solution_runs(self):
        self.to_bash()
        r = self.check()
        self.assertIn("coding: 1 exercises, 1 solutions run against their tests", r.stdout)
        self.assertNotIn("prob-first-code", r.stdout)

    def test_bash_wrong_solution(self):
        self.to_bash('echo $(( $1 + 2 ))')
        self.assertError("solution of 'prob-first-code' does not pass its tests: failed: test_zero")

    def test_bash_syntax_error(self):
        self.to_bash('echo $(( 2 * $1 )')
        self.assertError("solution of 'prob-first-code' does not pass its tests: bash syntax error")

    def test_bash_banned_command(self):
        self.to_bash('curl -s example.com; echo $(( 2 * $1 ))')
        self.assertError("solution of 'prob-first-code' uses curl")

    def test_bash_runs_in_fresh_directory(self):
        self.to_bash('touch mark; [[ $(ls | wc -l) -eq 1 && $(cd "$HOME" && pwd -P) == $(pwd -P) ]] && echo $(( 2 * $1 ))')
        r = self.check()
        self.assertNotIn("prob-first-code", r.stdout)

    def test_bash_page_is_marked(self):
        self.to_bash()
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text(encoding="utf-8")
        self.assertIn('data-lang="bash"', page)

    def test_c_page_is_marked(self):
        self.to_c()
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text(encoding="utf-8")
        self.assertIn('data-lang="c"', page)
        self.assertIn("```c\nint double_it", page)

    def test_withheld_with_solution_is_an_error(self):
        self.edit(self.SOL, 'for="prob-first-code"', 'for="prob-first-withheld"')
        self.assertError("'prob-first-withheld' is solution=\"withheld\" and must have no solution")

    def test_empty_source_only_warned_for_external(self):
        self.assertNotIn("problem has empty source", self.check().stdout)
        self.edit("notes/t/alpha/review/exercise.md", 'origin="self" source=""', 'origin="external" source=""')
        self.assertIn("problem has empty source", self.check().stdout)

    def test_heading_in_problem(self):
        self.edit("notes/t/alpha/first/exercise.md", "Statement two.",
                  "Statement two.\n\n# A heading")
        self.assertError("no headings inside problems or solutions")

    def test_comment_in_code_is_not_a_heading(self):
        self.edit("notes/t/alpha/first/exercise.md", "Statement two.",
                  "Statement two.\n\n```python\n# a comment\nx = 1\n```")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)

    def test_widget_for_unknown_figure(self):
        w = self.root / "site" / "_assets" / "widgets.html"
        w.parent.mkdir(parents=True, exist_ok=True)
        w.write_text('<script>\nconst WIDGETS = {\n  "fig-nothing-1": { title: "x" },\n};\n</script>\n')
        self.assertError("widget for unknown figure fig-nothing-1")

    def test_parts_of_a_field_together(self):
        self.edit("meta/taxonomy.yml", "  - title: Testing\n", "  - title: Testing\n    field: F\n")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        with open(self.root / "meta/taxonomy.yml", "a", encoding="utf-8") as fh:
            fh.write("  - title: Mid\n    branches: []\n  - title: Extra\n    field: F\n    branches: []\n")
        self.assertError("field 'F': its parts must be listed together")

    def test_block_without_id(self):
        self.edit("notes/t/alpha/first/note.md", "#rmk-first-1 ", "")
        r = self.check()
        self.assertIn("block(s) without an id", r.stdout)

    def test_note_missing_from_taxonomy(self):
        self.edit("meta/taxonomy.yml", "          - third\n", "")
        self.assertError("not listed under its branch")

    def test_course_unknown_id(self):
        self.edit("meta/courses/demo.yml", "covers: [def-third]", "covers: [def-gone]")
        self.assertError("unknown note or block 'def-gone'")

    def test_coursework_repo_must_be_https(self):
        self.edit("meta/courses/demo.yml", "status: draft", "status: draft\n"
                  "coursework_repo:\n  url: http://example.org/demo-hw")
        self.assertError("coursework_repo.url must be an https URL")

    def test_alias_clash(self):
        self.edit("notes/t/beta/third/note.md", "requires: [t/alpha/first]",
                  "requires: [t/alpha/first]\naliases: [t/alpha/first]")
        self.assertError("is the id of an existing note")


class TestUnsolved(Repo):
    """Problems without a solution: one warning per field, listed by --unsolved."""

    def setUp(self):
        super().setUp()
        with (self.root / "notes/t/alpha/first/exercise.md").open("a", encoding="utf-8") as f:
            f.write('\n:::: {.problem #prob-first-open origin="self" source="demo-1.1-q1"}\nShow it.\n::::\n')

    def test_one_warning_per_field(self):
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("warning: t: 2 problem(s) without a solution, 1 of them empty stubs", r.stdout)
        self.assertNotIn("prob-first-open", r.stdout)

    def test_list_and_filter(self):
        for args in (["--unsolved"], ["--unsolved", "t"], ["--unsolved", "t/alpha/first"]):
            r = run("check.py", self.root, *args)
            self.assertEqual(r.returncode, 0, r.stdout)
            self.assertIn("'prob-first-open' has no solution", r.stdout)
        r = run("check.py", self.root, "--unsolved", "t/alp")      # whole path parts only
        self.assertEqual(r.stdout, "0 problem(s) without a solution\n")


class TestReadmeStats(Repo):
    MARKERS = ("<!-- stats:start (generated by build/readme_stats.py; do not edit) -->\n"
               "<!-- stats:end -->\n")

    def test_generate_then_check(self):
        readme = self.root / "README.md"
        readme.write_text("# Fixture\n\n" + self.MARKERS + "\nEnd.\n", encoding="utf-8")
        self.assertEqual(run("readme_stats.py", self.root, "--check").returncode, 1)
        self.assertIn("statistics are out of date", self.check().stdout)
        r = run("readme_stats.py", self.root)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        text = readme.read_text(encoding="utf-8")
        self.assertIn("| **Total** |", text)
        self.assertTrue(text.startswith("# Fixture") and text.endswith("End.\n"))
        self.assertEqual(run("readme_stats.py", self.root, "--check").returncode, 0)
        self.assertNotIn("README.md", self.check().stdout)

    def test_no_markers(self):
        (self.root / "README.md").write_text("# Fixture\n", encoding="utf-8")
        self.assertEqual(run("readme_stats.py", self.root).returncode, 2)
        self.assertNotIn("README.md", self.check().stdout)


class TestSiteShards(unittest.TestCase):
    """build/site_shards.py on a fake generated site (no Quarto needed)."""
    PAGES = ["index.qmd", "map.qmd", "library.qmd", "library/res-a.qmd", "library/res-b.qmd",
             "courses/c1.qmd", "courses/c1/chapter-1.qmd", "courses/c2.qmd",
             "notes/math/discrete/sets/index.qmd", "notes/math/discrete/sets/subsets.qmd",
             "notes/math/algebra/groups/index.qmd", "notes/cs/algo/sorting/merge-sort.qmd"]

    def setUp(self):
        sys.path.insert(0, str(BUILD))
        import site_shards
        self.ss = site_shards
        self.tmp = Path(tempfile.mkdtemp(prefix="study-shards-"))
        self.site = self.tmp / "site"
        for page in self.PAGES:
            f = self.site / page
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text("---\ntitle: x\n---\n", encoding="utf-8")
        (self.site / "_assets").mkdir()
        (self.site / "_assets" / "ignored.qmd").write_text("", encoding="utf-8")

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_a_crash_gets_a_second_try(self):
        def run(codes: list[int]) -> tuple[int, int]:
            calls = []

            def fake(cmd, cwd):
                calls.append(cmd[2])
                return subprocess.CompletedProcess(cmd, codes[len(calls) - 1] if len(calls) <= len(codes) else 0)
            with mock.patch.object(self.ss.subprocess, "run", fake), contextlib.redirect_stdout(io.StringIO()):
                return self.ss.render(self.site, 0, 1), len(calls)
        n = len(self.ss.plan(self.site, 1)[0])
        self.assertEqual(run([]), (0, n))
        self.assertEqual(run([139]), (0, n + 1))
        self.assertEqual(run([139, 139]), (139, 2))

    def test_rest_renders_the_missing_shards(self):
        shards = self.tmp / "shards"
        for k, d in enumerate(self.fake_render(3)):
            d.rename(self.tmp / f"site-shard-{k}")
        shards.mkdir()
        (self.tmp / "site-shard-0").rename(shards / "site-shard-0")
        rendered = []

        def fake(site, k, n):
            rendered.append(k)
            (self.tmp / f"site-shard-{k}").rename(site / "_site")
            return 0
        argv = ["rest", "--site", str(self.site), "--of", "3", str(shards)]
        with mock.patch.object(self.ss, "render", fake), contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(self.ss.main(argv), 0)
            self.assertEqual(rendered, [1, 2])
            self.assertEqual(self.ss.main(argv), 0)                      # nothing is missing now
            self.assertEqual(rendered, [1, 2])
            merged = self.tmp / "merged"
            self.assertEqual(self.ss.merge(self.site, 3, merged, [shards / f"site-shard-{k}" for k in range(3)]), 0)
        self.assertEqual((merged / "index.html").read_text(encoding="utf-8"), "page index.qmd")

    def test_rest_stops_at_a_real_error(self):
        shards = self.tmp / "shards"
        (shards / "site-shard-0").mkdir(parents=True)
        out = io.StringIO()
        with mock.patch.object(self.ss, "render", lambda *a: 1), contextlib.redirect_stdout(out):
            self.assertEqual(self.ss.rest(self.site, 2, shards), 1)      # it fails here too
            self.assertFalse((shards / "site-shard-1").exists())
            self.assertEqual(self.ss.rest(self.site, 9, shards), 1)      # too many for a rare crash
        self.assertIn("8 of 9 shards failed", out.getvalue())

    def test_units_do_not_overlap(self):
        units = self.ss.units(self.ss.pages(self.site))
        self.assertEqual(sorted(units), sorted(self.PAGES))
        self.assertEqual(units["courses/c1.qmd"], "courses/c1.qmd")      # beside courses/c1/
        self.assertEqual(units["courses/c1/chapter-1.qmd"], "courses/c1")
        self.assertEqual(units["library/res-a.qmd"], "library")
        self.assertEqual(units["notes/math/discrete/sets/subsets.qmd"], "notes/math/discrete/sets")
        folders = {u for u in units.values() if not u.endswith(".qmd")}
        for u in set(units.values()):
            self.assertFalse(any(u.startswith(f + "/") for f in folders), u)
        for n in (1, 3, 5):
            shards = self.ss.plan(self.site, n)
            flat = [u for s in shards for u in s]
            self.assertEqual(sorted(flat), sorted(set(units.values())))

    def fake_render(self, n: int) -> list[Path]:
        """Each shard writes its own pages, a stub index.html, and its search/sitemap entries."""
        out = []
        for k, todo in enumerate(self.ss.plan(self.site, n)):
            d = self.tmp / f"shard{k}"
            mine = [p for p, u in self.ss.units(self.ss.pages(self.site)).items() if u in todo]
            for p in mine:
                f = d / (p[:-4] + ".html")
                f.parent.mkdir(parents=True, exist_ok=True)
                f.write_text(f"page {p}", encoding="utf-8")
            if "index.qmd" not in mine:
                (d / "index.html").write_text("redirect stub", encoding="utf-8")
            (d / "site_libs").mkdir(parents=True, exist_ok=True)
            (d / "site_libs" / "lib.js").write_text("same", encoding="utf-8")
            entries = [{"objectID": p[:-4] + ".html", "href": p[:-4] + ".html", "title": p} for p in mine]
            (d / "search.json").write_text(json.dumps(entries), encoding="utf-8")
            urls = "".join(f"<url><loc>https://x/{p[:-4]}.html</loc></url>" for p in mine)
            (d / "sitemap.xml").write_text(
                f'<?xml version="1.0"?><urlset xmlns="{self.ss.SITEMAP_NS}">{urls}</urlset>', encoding="utf-8")
            out.append(d)
        return out

    def test_merge(self):
        shards = self.fake_render(3)
        merged = self.tmp / "merged"
        self.assertEqual(self.ss.merge(self.site, 3, merged, shards), 0)
        self.assertEqual((merged / "index.html").read_text(encoding="utf-8"), "page index.qmd")
        for p in self.PAGES:
            self.assertTrue((merged / (p[:-4] + ".html")).exists(), p)
        search = json.loads((merged / "search.json").read_text(encoding="utf-8"))
        self.assertEqual(len(search), len(self.PAGES))
        self.assertEqual((merged / "sitemap.xml").read_text(encoding="utf-8").count("<loc>"), len(self.PAGES))
        self.assertTrue((merged / "site_libs" / "lib.js").exists())

    def test_merge_command_line(self):
        # the argument order of the CI merge step: paths after --of
        shards = self.fake_render(3)
        merged = self.tmp / "merged"
        argv = ["merge", "--site", str(self.site), "--of", "3", str(merged), *map(str, shards)]
        self.assertEqual(self.ss.main(argv), 0)
        self.assertTrue((merged / "index.html").exists())

    def test_merge_missing_page_fails(self):
        shards = self.fake_render(2)
        for f in shards[0].rglob("*.html"):
            if f.name != "index.html":
                f.unlink()
                break
        self.assertEqual(self.ss.merge(self.site, 2, self.tmp / "merged", shards), 1)


class TestIncremental(unittest.TestCase):
    """site_shards.py incremental/store on a fake site, with a fake Quarto."""

    def setUp(self):
        sys.path.insert(0, str(BUILD))
        import site_shards
        self.ss = site_shards
        self.tmp = Path(tempfile.mkdtemp(prefix="study-inc-"))
        self.site = self.tmp / "site"
        self.cache = self.tmp / "cache"
        (self.site / "_assets").mkdir(parents=True)
        (self.site / "_assets" / "styles.css").write_text("a {}", encoding="utf-8")
        (self.site / "_assets" / "widgets.html").write_text("<script>1</script>", encoding="utf-8")
        (self.site / "_quarto.yml").write_text("project:\n  resources:\n    - data.json\n    - bundle/*\n"
                                               "format:\n  html:\n    css: _assets/styles.css\n", encoding="utf-8")
        (self.site / "bundle").mkdir()
        (self.site / "bundle" / "widgets.js").write_text("1", encoding="utf-8")
        (self.site / "data.json").write_text("{}", encoding="utf-8")
        for p in ("index.qmd", "notes/a/x.qmd", "notes/a/y.qmd", "notes/b/z.qmd"):
            self.write(p, f"page {p}")
        self.rendered: list[list[str]] = []
        built = self.tmp / "full"
        self.fake_quarto(self.site, self.ss.pages(self.site), out=built)
        self.ss.store(self.site, self.cache, built)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def write(self, page: str, text: str) -> None:
        f = self.site / page
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(text, encoding="utf-8")

    def fake_quarto(self, site: Path, todo: list[str], out: Path | None = None) -> int:
        """Like a render with a render list: the listed pages, a stub index.html,
        their search entries and sitemap urls, and the resources."""
        out = out or site / "_site"
        self.rendered.append(list(todo))
        for p in todo:
            f = out / (p[:-4] + ".html")
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text("html of " + (site / p).read_text(encoding="utf-8"), encoding="utf-8")
        if "index.qmd" not in todo:
            (out / "index.html").write_text("stub", encoding="utf-8")
        html = [p[:-4] + ".html" for p in todo]
        (out / "search.json").write_text(json.dumps([{"objectID": h, "href": h, "text": h} for h in html]))
        (out / "sitemap.xml").write_text(
            f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="{self.ss.SITEMAP_NS}">'
            + "".join(f"<url><loc>https://x/{h}</loc></url>" for h in html) + "</urlset>\n")
        shutil.copy2(site / "data.json", out / "data.json")
        return 0

    def run_inc(self) -> str:
        return self.ss.incremental(self.site, self.cache, quarto=self.fake_quarto)

    def test_nothing_changed(self):
        self.assertEqual(self.run_inc(), "incremental")
        self.assertEqual(self.rendered[1:], [])                  # quarto not run at all

    def test_changed_and_removed_pages(self):
        self.write("notes/a/x.qmd", "new text")
        (self.site / "notes/b/z.qmd").unlink()
        (self.site / "data.json").write_text('{"v": 2}', encoding="utf-8")
        (self.site / "bundle" / "widgets.js").unlink()
        (self.site / "bundle" / "map.js").write_text("2", encoding="utf-8")
        self.assertEqual(self.run_inc(), "incremental")
        self.assertEqual(self.rendered[-1], ["notes/a/x.qmd"])
        out = self.cache / "_site"
        self.assertEqual((out / "notes/a/x.html").read_text(), "html of new text")
        self.assertEqual((out / "index.html").read_text(), "html of page index.qmd")   # the stub never wins
        self.assertFalse((out / "notes/b/z.html").exists())
        self.assertEqual((out / "data.json").read_text(), '{"v": 2}')
        self.assertEqual(sorted(f.name for f in (out / "bundle").iterdir()), ["map.js"])
        hrefs = sorted(e["href"] for e in json.loads((out / "search.json").read_text()))
        self.assertEqual(hrefs, ["index.html", "notes/a/x.html", "notes/a/y.html"])
        self.assertNotIn("z.html", (out / "sitemap.xml").read_text())
        self.assertEqual(self.run_inc(), "incremental")           # the manifest was updated
        self.assertEqual(self.rendered[-1], ["notes/a/x.qmd"])     # (no new render call)
        self.assertEqual(len(self.rendered), 2)

    def test_shared_change_needs_full_render(self):
        (self.site / "_assets" / "styles.css").write_text("b {}", encoding="utf-8")
        self.assertEqual(self.run_inc(), "full")

    def test_page_script_change_does_not(self):
        (self.site / "_assets" / "widgets.html").write_text("<script>2</script>", encoding="utf-8")
        self.assertEqual(self.run_inc(), "incremental")
        self.assertEqual(self.rendered[1:], [])

    def test_salt_and_missing_cache(self):
        self.assertEqual(self.ss.incremental(self.site, self.cache, "other", quarto=self.fake_quarto), "full")
        self.assertEqual(self.ss.incremental(self.site, self.tmp / "none", quarto=self.fake_quarto), "full")

    def test_a_crash_falls_back_to_the_full_render(self):
        self.write("notes/a/x.qmd", "new text")
        tries = []

        def crash(site, todo):
            tries.append(todo)
            (site / "_site").mkdir(exist_ok=True)
            return 1
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(self.ss.incremental(self.site, self.cache, quarto=crash), "full")
        self.assertEqual(len(tries), 2)
        self.assertFalse((self.site / "_site").exists())          # not uploaded with the sources
        self.assertEqual((self.cache / "_site/notes/a/x.html").read_text(), "html of page notes/a/x.qmd")

    def test_too_many_changes(self):
        for k in range(self.ss.LIMIT + 1):
            self.write(f"notes/c/p{k}.qmd", "x")
        self.assertEqual(self.run_inc(), "full")


class TestNewNote(Repo):
    def split_taxonomy(self) -> None:
        """Turn the fixture taxonomy into the include form: one file per part."""
        tax = (self.root / "meta/taxonomy.yml").read_text()
        (self.root / "meta/taxonomy").mkdir()
        (self.root / "meta/taxonomy/t.yml").write_text(tax)
        (self.root / "meta/taxonomy.yml").write_text("include:\n  - taxonomy/t.yml\n")

    def test_new_note_in_split_taxonomy_and_course(self):
        self.split_taxonomy()
        self.assertEqual(self.check().returncode, 0)
        r = run("new_note.py", self.root, "t/alpha/middle", "--title", "Middle: a test",
                "--after", "first", "--requires", "t/alpha/first", "--sources", "demo-1.1",
                "--course", "demo", "--point", "2.1")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        note = (self.root / "notes/t/alpha/middle/note.md").read_text()
        self.assertIn('title: "Middle: a test"\nsources: [demo-1.1]\nrequires: [t/alpha/first]\nstatus: draft\n', note)
        self.assertIn("          - first\n          - middle\n          - second\n",
                      (self.root / "meta/taxonomy/t.yml").read_text())
        self.assertIn("covers: [def-third, t/alpha/middle]", (self.root / "meta/courses/demo.yml").read_text())
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)

    def test_new_note_refuses_bad_input(self):
        r = run("new_note.py", self.root, "t/gamma/x", "--title", "X", "--requires", "t/no/such",
                "--sources", "nowhere-1")
        self.assertEqual(r.returncode, 1)
        for msg in ("branch 't/gamma'", "--requires t/no/such", "--sources nowhere-1"):
            self.assertIn(msg, r.stdout)
        r = run("new_note.py", self.root, "t/alpha/first", "--title", "X")
        self.assertIn("already exists", r.stdout)
        self.assertFalse((self.root / "notes/t/gamma").exists())

    def test_move_note_across_taxonomy_files(self):
        self.split_taxonomy()
        t = (self.root / "meta/taxonomy/t.yml").read_text()
        i = t.index("      - id: t/beta")
        (self.root / "meta/taxonomy/t.yml").write_text(t[:i])
        (self.root / "meta/taxonomy/u.yml").write_text("parts:\n  - title: More\n    branches:\n" + t[i:])
        (self.root / "meta/taxonomy.yml").write_text("include:\n  - taxonomy/t.yml\n  - taxonomy/u.yml\n")
        self.assertEqual(self.check().returncode, 0)
        r = run("move_note.py", self.root, "t/alpha/second", "t/beta/gadgets")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertNotIn("second", (self.root / "meta/taxonomy/t.yml").read_text())
        self.assertIn("          - third\n          - gadgets\n", (self.root / "meta/taxonomy/u.yml").read_text())
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)


class TestMove(Repo):
    def move(self, old: str, new: str) -> subprocess.CompletedProcess:
        r = run("move_note.py", self.root, old, new)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        return r

    def test_move_note_to_other_branch(self):
        self.move("t/alpha/second", "t/beta/gadgets")
        self.assertFalse((self.root / "notes/t/alpha/second").exists())
        note = (self.root / "notes/t/beta/gadgets/note.md").read_text()
        self.assertIn("aliases: [t/alpha/second]", note)
        first = (self.root / "notes/t/alpha/first/note.md").read_text()
        self.assertIn("@sec-t-beta-gadgets", first)
        self.assertNotIn("@sec-t-alpha-second", first)
        tax = (self.root / "meta/taxonomy.yml").read_text()
        self.assertIn("          - third\n          - gadgets\n", tax)
        self.assertIn("covers: [t/beta/gadgets]", (self.root / "meta/courses/demo.yml").read_text())
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        site = generate(self.root)
        page = (site / "notes/t/beta/gadgets.qmd").read_text()
        self.assertIn("/notes/t/alpha/second.html", page)            # redirect from the old address
        data = json.loads((site / "site-data.json").read_text())
        self.assertEqual(data["aliases"], {"t/alpha/second": "t/beta/gadgets"})

    def test_move_note_back_to_its_old_id(self):
        old, new = "t/alpha/second", "t/beta/second"
        for a, b in ((old, new), (new, old)):
            r = run("move_note.py", self.root, a, b)
            self.assertEqual(r.returncode, 0, r.stdout)
        note = (self.root / "notes/t/alpha/second/note.md").read_text(encoding="utf-8")
        self.assertIn(f"aliases: [{new}]", note)                    # the old id in use again is no alias
        r = run("move_note.py", self.root, "t/alpha/first", new)    # but no other note may take an old id
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("kept as an alias", r.stdout)

    def test_move_note_with_flow_style_lists(self):
        # notes: [a, b] lists (the style of the real taxonomy.yml) are edited in place
        import re
        tax_path = self.root / "meta/taxonomy.yml"
        tax = re.sub(r"(        notes:)[^\n]*\n((?:          - .*\n)+)",
                     lambda m: m.group(1) + " [" + ", ".join(x.strip()[2:] for x in m.group(2).splitlines())
                     + "]   # topic order\n", tax_path.read_text())
        tax_path.write_text(tax)
        self.move("t/alpha/second", "t/beta/gadgets")
        tax = tax_path.read_text()
        self.assertIn("notes: [first]   # topic order\n", tax)
        self.assertIn("notes: [third, gadgets]   # topic order\n", tax)
        self.assertEqual(self.check().returncode, 0)

    def test_move_whole_branch(self):
        self.move("t/alpha", "t/gamma")
        self.assertTrue((self.root / "notes/t/gamma/first/note.md").exists())
        self.assertIn("- id: t/gamma", (self.root / "meta/taxonomy.yml").read_text())
        third = (self.root / "notes/t/beta/third/note.md").read_text()
        self.assertIn("requires: [t/gamma/first]", third)
        self.assertIn("@sec-t-gamma-first", third)
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)

    def test_move_twice_keeps_both_aliases(self):
        self.move("t/beta/third", "t/beta/third-a")
        self.move("t/beta/third-a", "t/beta/third-b")
        note = (self.root / "notes/t/beta/third-b/note.md").read_text()
        self.assertIn("aliases: [t/beta/third, t/beta/third-a]", note)
        self.assertEqual(note.count("aliases:"), 1)
        self.assertEqual(self.check().returncode, 0)

    def test_dry_run_changes_nothing(self):
        before = {p: p.read_bytes() for p in self.root.rglob("*") if p.is_file()}
        r = run("move_note.py", self.root, "t/alpha/first", "t/beta/first", "--dry-run")
        self.assertEqual(r.returncode, 0, r.stdout)
        after = {p: p.read_bytes() for p in self.root.rglob("*") if p.is_file()}
        self.assertEqual(before, after)

    def test_unknown_option_moves_nothing(self):
        before = {p: p.read_bytes() for p in self.root.rglob("*") if p.is_file()}
        r = run("move_note.py", self.root, "t/alpha/first", "t/beta/first", "--dryrun")
        self.assertNotEqual(r.returncode, 0)
        self.assertEqual(before, {p: p.read_bytes() for p in self.root.rglob("*") if p.is_file()})

    def test_resources_and_paths_follow(self):
        paths = self.root / "site/paths"
        paths.mkdir(parents=True, exist_ok=True)
        (paths / "demo.qmd").write_text('{"id": "def-first", "note": "t/alpha/first"}\n{"note": "t/alpha/first-gap"}\n')
        self.assertIn("site/paths/demo.qmd:2: unknown id t/alpha/first-gap", self.check().stdout)
        res = self.root / "resources/demo-moved.yml"
        res.write_text("practises: [t/alpha/first, t/alpha/first-gap]\nstarts: {t/alpha/first: 95, t/alpha/first-gap: 3}\n"
                       "frames:\n  t/alpha/first: 200\n")
        r = run("move_note.py", self.root, "t/alpha/first", "t/beta/first")
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertEqual((paths / "demo.qmd").read_text(), '{"id": "def-first", "note": "t/beta/first"}\n{"note": "t/alpha/first-gap"}\n')
        self.assertEqual(res.read_text(), "practises: [t/beta/first, t/alpha/first-gap]\nstarts: {t/beta/first: 95, t/alpha/first-gap: 3}\n"
                                          "frames:\n  t/beta/first: 200\n")

    def test_learning_paths_follow(self):
        paths = self.root / "meta/paths"
        (paths / "demo").mkdir(parents=True)
        (paths / "demo.yml").write_text("id: path-demo\nstages:\n- {id: start, title: Start}\n")
        (paths / "demo/start.yml").write_text("topics:\n- note: t/alpha/first\n- note: t/alpha/first-gap\n")
        r = run("move_note.py", self.root, "t/alpha/first", "t/beta/first")
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertEqual((paths / "demo/start.yml").read_text(), "topics:\n- note: t/beta/first\n- note: t/alpha/first-gap\n")

    def test_refuses_existing_target(self):
        r = run("move_note.py", self.root, "t/alpha/first", "t/beta/third")
        self.assertEqual(r.returncode, 1)
        self.assertIn("already exists", r.stdout)


class TestRequires(Repo):
    def test_cycle_is_an_error(self):
        self.edit("notes/t/alpha/first/note.md", "requires: []", "requires: [t/beta/third]")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("leads back to itself (cycle)", r.stdout)

    def test_later_prerequisite_warns(self):
        self.edit("notes/t/alpha/second/note.md", "requires: [t/alpha/first]", "requires: [t/beta/third]")
        r = self.check()
        self.assertIn("comes later in topic order", r.stdout)

    def test_redundant_prerequisite_warns(self):
        self.edit("notes/t/beta/third/note.md", "requires: [t/alpha/first]",
                  "requires: [t/alpha/first, t/alpha/second]")
        r = self.check()
        self.assertIn("already implied by another one", r.stdout)


class TestPages(Repo):
    def test_graphs_and_leads_to(self):
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("**Leads to**\n\n[1.2 Second note](/notes/t/alpha/second.html){.nm-note} [2.1 Third note]", first)
        self.assertNotIn("Leads to", first[:first.index("## Connections")])             # not under the title
        self.assertIn("[[Prerequisites]{.nm-label} [1.1 First note](/notes/t/alpha/first.html){.nm-note}]{.note-meta",
                      (site / "notes/t/alpha/second.qmd").read_text())
        branch = (site / "notes/t/alpha/index.qmd").read_text()
        self.assertIn('class="dep-node"', branch)
        self.assertIn('t/alpha/second', (site / "map.qmd").read_text())
        self.assertIn('data-a="', branch)                          # edges name their ends (map.html tracing)

    def test_map_of_parts(self):
        site = generate(self.root)
        page = (site / "map.qmd").read_text()
        self.assertIn('id="tmap"', page)
        data = json.loads(re.search(r'id="tmap-data">(.*?)</script>', page, re.S).group(1))
        self.assertIn("t/alpha", data["branches"])
        self.assertEqual(data["branches"]["t/alpha"]["p"], data["parts"][0]["id"])
        self.assertIn("t/alpha/second", [n[0] for n in data["branches"]["t/alpha"]["notes"]])
        home, (width, height), (col, _, _, _, top) = (site / "index.qmd").read_text(), data["size"], data["box"]
        for p in data["parts"]:                                    # laid out at build time, as on the home page
            left, at = 100 * (p["x"] + col / 2) / width, 100 * (p["y"] + top) / height
            self.assertIn(f'data-part="{p["t"]}" style="left:{left:.1f}%;top:{at:.2f}%;', home)
        self.assertEqual(sum(e[3] for e in data["edges"]), home.count("data-e="))      # and the same lines always drawn
        self.assertEqual(len(data["bedges"]), len(set(map(tuple, data["bedges"]))))

    def test_part_graph_helpers(self):
        sys.path.insert(0, str(BUILD))
        import graphs
        self.assertEqual(sorted(graphs.acyclic({("a", "b"): 8, ("b", "a"): 1, ("b", "c"): 1})),
                         [("a", "b"), ("b", "c")])
        self.assertEqual(graphs.reduction(["a", "b", "c"], [("a", "b"), ("b", "c"), ("a", "c")]),
                         {("a", "b"), ("b", "c")})

    def test_branch_summary(self):
        site = generate(self.root)
        page = (site / "notes/t/alpha/summary.qmd").read_text()
        self.assertIn('data-kind="def" data-item="t/alpha/first"', page)
        self.assertIn("Widget theorem", page)
        self.assertNotIn("Trivial.", page)                         # statements only, no proofs
        self.assertIn('data-item="prob-first-01" data-level="medium"', page)
        self.assertIn("## Synthesis problems", page)
        self.assertIn(".problem-group .synthesis", page)
        nav = (site / "sidebar.json").read_text()                # the sidebar is built in the browser
        self.assertIn('"notes/t/alpha/summary.html"', nav)

    def test_course_chapter_summary_keeps_scope(self):
        site = generate(self.root)
        ch2 = (site / "courses/demo/chapter-2.qmd").read_text()
        self.assertIn("Third", ch2)                                # def-third is covered
        self.assertNotIn("Not covered", ch2)                       # prp-third is not
        data = json.loads((site / "site-data.json").read_text())
        self.assertEqual(data["order"]["demo"][0]["summary"], "courses/demo/chapter-1.html")


    def split_fields(self):
        """Put t/beta under a first field Zeta and t/alpha under a second field Alpha."""
        self.edit("meta/taxonomy.yml", "      - id: t/beta\n        title: Beta\n        desc: Second test branch\n"
                  "        notes:\n          - third\n", "")
        self.edit("meta/taxonomy.yml", "parts:\n  - title: Testing\n",
                  "parts:\n  - title: Later\n    field: Zeta\n    branches:\n"
                  "      - id: t/beta\n        title: Beta\n        desc: Second test branch\n"
                  "        notes:\n          - third\n  - title: Testing\n    field: Alpha\n")

    def test_list_pages(self):
        """Parts, branches and courses are lists: one front matter, a section per chapter, a row per course."""
        site = generate(self.root)
        part, branch, courses, course = ((site / p).read_text() for p in (
            "parts/testing.qmd", "notes/t/alpha/index.qmd", "courses/index.qmd", "courses/demo.qmd"))
        for page in (part, branch, courses, course):
            self.assertIn("\nbody-classes: lists\n---\n", page)
        self.assertIn("## [1]{.chap-n} [Alpha](/notes/t/alpha/index.html)", part)
        self.assertIn("::: {.chap}", branch)
        self.assertRegex(course, r"## \[Chapter 1\]\{\.chap-k\} \[·\]\{\.chap-s\} \w")
        self.assertRegex(courses, r'<li><a href="demo\.html" data-course="demo"><b>[^<]+</b><span>[^<]*</span><small>\d+</small>')

    def test_chapter_figure(self):
        """The first drawing of a chapter that fits beside its list; none if none fits."""
        sys.path.insert(0, str(BUILD))
        import web

        def note(nid: str, *codes: str) -> SimpleNamespace:
            body = "\n\n".join(f"```{{=latex}}\n{c}\n```" for c in codes)
            return SimpleNamespace(id=nid, body=body, examples="", display_title=f'1.1 "{nid}"')
        sizes = {"wide.svg": (600, 200), "strip.svg": (400, 40), "good.svg": (300, 200)}
        codes = {n: f"\\begin{{tikzpicture}}% {n}\n\\end{{tikzpicture}}" for n in sizes}
        with mock.patch.dict(web.SVGS, {c: n for n, c in codes.items()}, clear=True), \
                mock.patch.object(web.tikz, "svg_size", lambda name, _: sizes[name]):
            fig = "".join(web.chapter_figure([note("t/a", codes["wide.svg"], codes["strip.svg"]), note("t/b", codes["good.svg"])]))
            self.assertIn("(/tikz/good.svg){.tikz-day width=300px height=200px", fig)
            self.assertIn("(/notes/t/b.html){.chap-fig aria-label=\"1.1 t/b\"}", fig)
            self.assertEqual(web.chapter_figure([note("t/a", codes["wide.svg"])]), [])

    def test_course_field_is_majority_of_covered_notes(self):
        self.split_fields()
        data = json.loads((generate(self.root) / "site-data.json").read_text())
        self.assertEqual(data["fields"], ["Zeta", "Alpha"])
        self.assertEqual(data["courses"][0]["field"], "Alpha")     # first, second vs third

    def test_course_field_tie_goes_to_first_field(self):
        self.split_fields()
        self.edit("meta/courses/demo.yml", "covers: [t/alpha/second]", "covers: [t/alpha/first]")
        data = json.loads((generate(self.root) / "site-data.json").read_text())
        self.assertEqual(data["courses"][0]["field"], "Zeta")      # first vs third: tie

    def test_coursework_repo_link(self):
        self.edit("meta/courses/demo.yml", "status: draft", "status: draft\n"
                  "coursework_repo:\n  url: https://example.org/demo-hw")
        page = (generate(self.root) / "courses/demo.qmd").read_text()
        self.assertIn("Coursework code: [https://example.org/demo-hw]", page)

class TestPdf(Repo):
    def assemble(self, *args) -> str:
        r = run("make_pdf.py", self.root, "--markdown-only", "--name", "t", *args)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        return (self.root / "out/pdf/t.qmd").read_text()

    def test_book_has_everything_and_solutions_at_end(self):
        md = self.assemble()
        self.assertIn("## 1.1 First note {#sec-t-alpha-first}", md)
        self.assertIn("Every widget is a widget.", md)
        self.assertIn("## Synthesis problems", md)
        self.assertLess(md.index("Show that a widget"), md.index("# Solutions"))
        self.assertIn("\\begin{stbox}{defc}", md)                 # colour style by default

    def test_course_omit_extra(self):
        md = self.assemble("--scope", "course:demo", "--extra", "omit")
        self.assertNotIn("Beyond the course", md)                  # excluded remark
        self.assertNotIn("Not covered", md)                        # block outside the course
        self.assertIn("Third", md)

    def test_solutions_options(self):
        self.assertIn("*Solution (draft).*", self.assemble("--solutions", "inline"))
        self.assertNotIn("Solution", self.assemble("--solutions", "none"))
        self.assemble("--solutions", "separate")
        self.assertIn("Use both theorems.", (self.root / "out/pdf/t-solutions.qmd").read_text())

    def test_level_and_only(self):
        md = self.assemble("--only", "exercises", "--level", "hard", "--solutions", "none")
        self.assertIn("Combine", md)                               # the hard synthesis problem
        self.assertNotIn("Show that a widget", md)                 # a medium problem
        self.assertNotIn("Every widget is a widget.", md)          # no notes text
        md = self.assemble("--only", "summaries", "--solutions", "none")
        self.assertIn("## Definitions and results", md)
        self.assertNotIn("Trivial.", md)

    def test_plain_style_and_missing_references(self):
        md = self.assemble("--scope", "branch:t/beta", "--style", "plain")
        self.assertNotIn("stbox", md)
        self.assertIn("First note", md)                            # @sec- to a note not printed -> text
        self.assertNotIn("@sec-t-alpha-first", md)


PANDOC = ([p] if (p := shutil.which("pandoc")) else
          [q, "pandoc"] if (q := shutil.which("quarto")) else None)


@unittest.skipUnless(PANDOC, "needs pandoc or quarto")
class TestPdfFit(unittest.TestCase):
    """build/pdf-fit.lua: displays marked for \\fitdisplay and where they are cut;
    tables handed to \\fittable with what each column holds."""

    def convert(self, markdown: str) -> str:
        assert PANDOC
        r = subprocess.run([*PANDOC, "-f", "markdown", "-t", "latex", "--lua-filter",
                            str(BUILD / "pdf-fit.lua")], input=markdown,
                           capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        return r.stdout.strip()

    def latex(self, display: str) -> str:
        return self.convert(f"$${display}$$\n")

    def test_table_columns_measured_by_latex(self) -> None:
        out = self.convert("| a | b |\n|---|---|\n| $x=1$ y | two words |\n")
        self.assertIn(r"\fittable{{{{a}{\(x=1\) y}}{{\(x=1\)}}{{a}{y}}}"
                      r"{{{b}{two words}}{}{{b}{two}{words}}}}", out)
        self.assertEqual(out.count(r"p{\fitwidth{"), 2)          # widths from LaTeX
        self.assertIn(r"\hspace{0pt}\(x=1\) y", out)               # first word may hyphenate

    def test_cut_before_each_top_level_relation(self) -> None:
        self.assertEqual(self.latex(r"a=b+c\le d=\frac{e=f}{g}"),
                         r"\[\fitdisplay{{a}{=b+c}{\le d}{=\frac{e=f}{g}}}\]")

    def test_relations_inside_groups_are_not_cuts(self) -> None:
        self.assertEqual(self.latex(r"x=\left(a=b\right)=\begin{cases}1=1\end{cases}"),
                         r"\[\fitdisplay{{x}{=\left(a=b\right)}{=\begin{cases}1=1\end{cases}}}\]")

    def test_left_alone(self) -> None:
        for display in (r"a=b",                                   # one relation: nothing to gain
                        r"=a=b",                                  # no left-hand side
                        r"a=b=c\tag{1}",                          # \tag cannot go in aligned
                        r"\begin{align}a&=b=c\end{align}",        # top-level environment
                        r"a=b\\=c",                               # its own line breaks
                        "a=b % c\n=d"):                           # a comment
            with self.subTest(display=display):
                self.assertNotIn("fitdisplay", self.latex(display))


class TestSelection(Repo):
    def assemble(self, *args) -> str:
        r = run("make_pdf.py", self.root, "--markdown-only", "--name", "t", *args)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        return (self.root / "out/pdf/t.qmd").read_text()

    def test_branches_notes_and_types(self):
        md = self.assemble("--branches", "alpha", "--notes", "t/alpha/second", "--include", "result,exercise")
        self.assertIn("Second note", md)
        self.assertNotIn("First note {#", md)
        self.assertIn("Gadget theorem", md)
        self.assertNotIn("Use @thm-widget", md)              # proofs left out
        self.assertNotIn("Beyond the course", md)            # remarks left out

    def test_extra_mark_keeps_extra_and_tags_it(self):
        mixed = self.assemble("--course", "demo", "--extra", "mark")
        omitted = self.assemble("--course", "demo", "--extra", "omit")
        self.assertGreater(len(mixed), len(omitted))                 # out-of-scope blocks stay in
        self.assertIn("*Extra*", mixed)
        self.assertNotIn("*Extra*", omitted)
        self.assertNotIn("*Extra*", self.assemble("--course", "demo"))
        r = run("make_pdf.py", self.root, "--markdown-only", "--extra", "mark")
        self.assertNotEqual(r.returncode, 0)                         # needs a course

    def test_page_references_and_labels(self):
        self.assertIn("\\label{pg:", self.assemble())
        self.assertIn("\\pageref{pg:", self.assemble())
        self.assertNotIn("\\label{pg:", self.assemble("--pagerefs", "no"))

    def test_index_and_symbols_are_opt_in(self):
        self.assertNotIn("# Index", self.assemble())
        self.assertNotIn("# Notation", self.assemble())
        self.assertIn("# Index {.unnumbered}", self.assemble("--index", "yes"))

    @staticmethod
    def heads(md: str) -> int:
        return md.count("\\exnum{") + md.count("\\exercisehead{")

    def test_exercise_numbers_start_at_one(self):
        md = self.assemble("--only", "exercises", "--solutions", "none")
        # plain "1." starting the statement, source flush right on its last line
        self.assertIn("`\\exnum{1}`{=latex}Show that a widget is a widget.`\\exsource{DEMO 1.1 Q1 · medium}`{=latex}", md)
        self.assertIn("\\exnum{2}", md)
        self.assertIn("\\exnum{1.1}", md)
        self.assertIn("\\exsourceline{DEMO 1.10 Basics exercises}", md)   # after a code block: own line

    def test_exercise_starting_with_a_list(self):
        self.edit("notes/t/alpha/first/exercise.md", "Show that a widget is a widget.",
                  "(a) Show that a widget is a widget.\n\n(b) And a gadget.")
        md = self.assemble("--only", "exercises", "--solutions", "none")
        self.assertIn("\\exercisehead{1}{DEMO 1.1 Q1 · medium}", md)   # heading line, then the list

    def test_solved_filter(self):
        every = self.heads(self.assemble("--only", "exercises", "--solutions", "none"))
        solved = self.assemble("--only", "exercises", "--solved", "yes", "--solutions", "end")
        unsolved = self.assemble("--only", "exercises", "--solved", "no", "--solutions", "end")
        self.assertNotIn("# Solutions", unsolved)
        self.assertIn("\\begin{probbox}", solved)
        # a solved exercise is printed twice (in the text and with its solution)
        self.assertGreater(self.heads(unsolved), 0)
        self.assertEqual(self.heads(solved) // 2 + self.heads(unsolved), every)

    def test_numbering_new_for_a_selection(self):
        md = self.assemble("--notes", "t/alpha/second")                # auto: a choice of notes
        self.assertIn("# 1 Alpha", md)
        self.assertIn("## 1.1 Second note", md)
        self.assertIn("**Theorem 1.1.1** (Gadget theorem)", md)        # renumbered in print order
        self.assertIn("Use Theorem *Widget theorem*.", md)            # not printed: words, no number
        orig = self.assemble("--notes", "t/alpha/second", "--numbering", "original")
        self.assertIn("## 1.2 Second note", orig)
        self.assertIn("**Theorem 1.2.1** (Gadget theorem)", orig)
        self.assertIn("Use Theorem 1.1.1.", orig)

    def test_numbering_original_for_the_whole(self):
        self.assertIn("## 1.2 Second note", self.assemble())
        self.assertIn("## 1.2 Second note", self.assemble("--numbering", "auto", "--scope", "book"))

    def test_default_title(self):
        self.assertTrue(self.assemble("--branches", "alpha").startswith("% Alpha\n"))
        self.assertTrue(self.assemble("--branches", "alpha,beta").startswith("% Testing\n"))   # their part

    def test_unknown_note_is_refused(self):
        r = run("make_pdf.py", self.root, "--markdown-only", "--notes", "t/nope")
        self.assertNotEqual(r.returncode, 0)

    def test_export_page_data(self):
        site = generate(self.root)
        self.assertTrue((site / "export.qmd").exists())
        data = json.loads((site / "site-data.json").read_text())
        self.assertEqual(data["titles"]["t/alpha/first"], "1.1 First note")
        self.assertEqual(data["reviews"], ["t/alpha"])
        page = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("[Exercise 1]", page)
        self.assertIn("[Exercise 2]", page)


class TestNumbering(Repo):
    def test_blocks_numbered_per_kind_on_the_page(self):
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('Definition [1.1.1]{.num data-note="t/alpha/first"} (Widget)', first)
        self.assertIn('Theorem [1.1.1]{.num data-note="t/alpha/first"} (Widget theorem)', first)
        self.assertIn('Example [1.1.1]{.num', first)
        self.assertNotIn("#thm-widget .theorem", first)      # no Quarto numbering
        self.assertIn('<span id="thm-widget" class="anchor"></span>', first)

    def test_references_use_numbers(self):
        site = generate(self.root)
        second = (site / "notes/t/alpha/second.qmd").read_text()
        self.assertIn('[Definition [1.1.1]{.num data-note="t/alpha/first"}](/notes/t/alpha/first.html#def-widget)', second)

    def test_course_numbers_in_site_data(self):
        site = generate(self.root)
        data = json.loads((site / "site-data.json").read_text())
        self.assertEqual(data["numbers"]["topic"]["t/beta/third"], "2.1")
        self.assertEqual(data["numbers"]["demo"]["t/beta/third"], "2.1")
        self.assertIn("kinds", data)

    def test_review_numbers(self):
        site = generate(self.root)
        page = (site / "notes/t/alpha/summary.qmd").read_text()
        self.assertIn("[Review 1.1]{.problem-title}", page)
        self.assertNotIn("from 1.1 First note", page)     # the note heading above says where an exercise is from
        self.assertIn(".summary-item .definition", page)  # statements take their block's own card style

    def test_pdf_titles_and_solution_labels(self):
        r = run("make_pdf.py", self.root, "--markdown-only", "--name", "t")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        md = (self.root / "out/pdf/t.qmd").read_text()
        self.assertIn("**Theorem 1.1.1**", md)
        sols = md.split("\n# Solutions\n", 1)[1]              # grouped by chapter and topic
        self.assertIn("### 1.1 First note {.unnumbered .unlisted}", sols)
        self.assertIn("### Synthesis problems {.unnumbered .unlisted}", sols)
        self.assertIn("\\begin{probbox}", sols)                # the statement again, in a grey box

    def test_cross_book_label(self):
        code = ("import model, numbering; r = model.Repo(); nb = numbering.build(r); "
                "nb.book['t/beta/third'] = 'Other Book'; "
                "print(nb.label('thm-widget', r.notes['t/alpha/first'], r.notes['t/beta/third']))")
        out = subprocess.run([PY, "-c", code], cwd=BUILD, capture_output=True, text=True,
                             env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.stdout.strip(), "Theorem 1.1.1 (Testing)", out.stderr)



class TestRelations(Repo):
    """Acceptance tests for typed relationships, backlinks and placement (SPEC §17)."""

    THIRD = "notes/t/beta/third/note.md"

    def add_relations(self, yaml_lines: str, rel: str = THIRD) -> None:
        self.edit(rel, "status:", yaml_lines + "\nstatus:")

    def assertCheck(self, code: int, text: str = "") -> str:
        r = self.check()
        self.assertEqual(r.returncode, code, r.stdout)
        if text:
            self.assertIn(text, r.stdout)
        return r.stdout

    def test_uses_gives_forward_and_backlink(self):
        self.add_relations("relations:\n  uses: [t/alpha/second]")
        self.edit(self.THIRD, '{#prp-third .proposition name="Not covered"}',
                  '{#prp-third .proposition name="Not covered" uses="def-widget"}')
        self.assertCheck(0, "relationships: 4 typed")
        site = generate(self.root)
        third = (site / "notes/t/beta/third.qmd").read_text()
        self.assertIn("- This topic *uses* [1.2 Second note](/notes/t/alpha/second.html)", third)
        self.assertIn("(#prp-third) *uses* [Definition [1.1.1]", third)
        second = (site / "notes/t/alpha/second.qmd").read_text()
        self.assertIn("- This topic *used by* [2.1 Third note](/notes/t/beta/third.html)", second)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("(#def-widget) *used by* [Proposition [2.1.1]", first)

    def test_reference_is_a_backlink_not_uses(self):
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        conn = first[first.index("## Connections"):]
        self.assertIn("**Referenced by**", conn)
        self.assertIn("- This topic ← [Definition [2.1.1]", conn)    # @sec-t-alpha-first in third
        self.assertNotIn("**Relationships**", conn)
        self.assertNotIn("used by", conn)

    def test_symmetric_relation_once_or_twice(self):
        self.add_relations("relations:\n  related: [t/alpha/first]")
        self.assertCheck(0)
        site = generate(self.root)
        self.assertIn("- This topic *related* [2.1 Third note]", (site / "notes/t/alpha/first.qmd").read_text())
        self.add_relations("relations:\n  related: [t/beta/third]", "notes/t/alpha/first/note.md")
        self.assertCheck(0, "related is symmetric; write it on one side only")

    def test_requires_cycle_is_an_error(self):
        self.edit("notes/t/alpha/first/note.md", "requires: []", "requires: [t/beta/third]")
        self.assertCheck(1, "requires leads back to itself (cycle)")

    def test_acyclic_type_cycle_is_an_error(self):
        self.add_relations("relations:\n  generalizes: [t/alpha/first]")
        self.add_relations("relations:\n  generalizes: [t/beta/third]", "notes/t/alpha/first/note.md")
        self.assertCheck(1, "generalizes has a cycle: t/alpha/first -> t/beta/third -> t/alpha/first")

    def test_uses_cycle_is_allowed(self):
        self.add_relations("relations:\n  uses: [t/alpha/first]")
        self.add_relations("relations:\n  uses: [t/beta/third]", "notes/t/alpha/first/note.md")
        self.assertCheck(0)

    def test_alias_as_target_is_an_error(self):
        self.edit(self.THIRD, "requires: [t/alpha/first]", "requires: [t/alpha/first]\naliases: [t/beta/old-third]")
        self.add_relations("relations:\n  uses: [t/beta/old-third]", "notes/t/alpha/second/note.md")
        self.assertCheck(1, "'t/beta/old-third' is an old id; use the current id 't/beta/third'")

    def test_alias_in_requires_and_reference_is_an_error(self):
        self.edit(self.THIRD, "requires: [t/alpha/first]", "requires: [t/alpha/first]\naliases: [t/beta/old-third]")
        self.edit("notes/t/alpha/second/note.md", "requires: [t/alpha/first]", "requires: [t/beta/old-third]")
        self.edit("notes/t/alpha/second/note.md", "Gadgets follow", "See @sec-t-beta-old-third. Gadgets follow")
        out = self.assertCheck(1, "requires 't/beta/old-third', an old id")
        self.assertIn("@sec-t-beta-old-third points to an old id; use @sec-t-beta-third", out)

    def test_unknown_type_end_and_target(self):
        self.add_relations("relations:\n  inspires: [t/alpha/first]")
        self.edit("notes/t/alpha/second/note.md", '{#thm-gadget .theorem name="Gadget theorem"}',
                  '{#thm-gadget .theorem name="Gadget theorem" requires="thm-widget" uses="thm-gadget idea-secret"}')
        out = self.assertCheck(1, "unknown relationship type 'inspires'")
        self.assertIn("requires is only from notes, not blocks ('thm-gadget')", out)
        self.assertIn("thm-gadget uses itself", out)
        self.assertIn("uses unknown id 'idea-secret'", out)

    def test_unknown_or_private_target_leaks_nothing(self):
        # A public build cannot see private entities: such a target is "missing" (SPEC §17.4.3).
        self.add_relations("relations:\n  related: [idea-secret]")
        self.assertCheck(1, "related unknown id 'idea-secret'")
        site = generate(self.root)
        for page in (site / "notes").rglob("*.qmd"):
            self.assertNotIn("idea-secret", page.read_text(), page)
        self.assertNotIn("idea-secret", (site / "site-data.json").read_text())

    def test_left_out_target_is_plain_text(self):
        md = run("make_pdf.py", self.root, "--markdown-only", "--name", "t", "--scope", "branch:t/beta")
        self.assertEqual(md.returncode, 0, md.stdout + md.stderr)
        text = (self.root / "out/pdf/t.qmd").read_text()
        self.assertIn("First note", text)
        self.assertNotIn("@sec-t-alpha-first", text)

    def test_note_covered_by_two_course_points_is_placed_at_the_first(self):
        self.edit("meta/courses/demo.yml", "        covers: [def-third]",
                  "        covers: [def-third]\n      - id: \"2.2\"\n        title: \"Again\"\n        covers: [t/alpha/first]")
        self.assertCheck(0)
        data = json.loads((generate(self.root) / "site-data.json").read_text())
        self.assertEqual(data["numbers"]["demo"]["t/alpha/first"], "1.1")
        self.assertEqual(data["numbers"]["demo"]["t/beta/third"], "2.1")

    def test_part_without_book(self):
        self.edit("meta/taxonomy.yml", "      - id: t/beta\n", "  - title: Loose\n    book: false\n    branches:\n      - id: t/beta\n")
        self.assertCheck(0)
        code = ("import model, numbering; r = model.Repo(); nb = numbering.build(r); "
                "f, t = r.notes['t/alpha/first'], r.notes['t/beta/third']; "
                "print(nb.section['t/beta/third']); print(nb.label('thm-widget', f, t)); print(nb.label('def-third', t, f))")
        out = subprocess.run([PY, "-c", code], cwd=BUILD, capture_output=True, text=True,
                             env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.stdout.split("\n")[:3], ["1.1", "Theorem 1.1.1 (Testing)", "Definition 1.1.1"], out.stderr)

    def test_book_flag_must_be_boolean(self):
        self.edit("meta/taxonomy.yml", "  - title: Testing\n", "  - title: Testing\n    book: maybe\n")
        self.assertCheck(1, "book must be true or false")



class TestResources(Repo):
    """Resources and legacy source keys (SPEC §17.12)."""

    RES = "resources/demo.yml"

    def py(self, code: str) -> list[str]:
        out = subprocess.run([PY, "-c", code], cwd=BUILD, capture_output=True, text=True,
                             env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.returncode, 0, out.stderr)
        return out.stdout.strip().split("\n")

    def resolve(self, *keys: str) -> list[str]:
        code = ("import model; r = model.Repo()\n"
                f"for k in {list(keys)!r}:\n"
                "    x = r.sources.resolve(k)\n"
                "    print(f'{x.resource} {x.edition} {x.node} {x.locator} {x.question}' if x else 'none')")
        return self.py(code)

    def test_locators_match_exactly(self):
        self.assertEqual(self.resolve("demo-1", "demo-1.1", "demo-1.10-q3", "demo-1.3"), [
            "res-demo 2026-01-01 res-demo-basics 1 None",
            "res-demo 2026-01-01 res-demo-widgets 1.1 None",
            "res-demo 2026-01-01 res-demo-basics-exercises 1.10 3",
            "none"])

    def test_nodes_in_entity_index_but_not_notes(self):
        out = self.py("import model; r = model.Repo(); e = r.entities['res-demo-widgets']; "
                      "print(e.type, e.holder, e.level, 'res-demo-widgets' in r.notes, r.resources['res-demo'].nodes['res-demo-widgets'].parent)")
        self.assertEqual(out, ["resource-node res-demo nodes False res-demo-basics"])

    def test_labels_unchanged(self):
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("DEMO 1.1 Q1", first)
        self.assertIn('**Sources**\n\n[DEMO 1.1](/library/demo.html#res-demo-', first)
        self.assertIn('){.src-key data-src="demo-1.1"}', first)

    def test_unresolved_key_is_an_error(self):
        self.edit("notes/t/alpha/second/note.md", "sources: [demo-1.2]", "sources: [demo-1.3]")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("no node of res-demo is at 1.3 in edition 2026-01-01", r.stdout)

    def test_unknown_prefix_is_an_error(self):
        self.edit("notes/t/alpha/second/note.md", "sources: [demo-1.2]", "sources: [other-1.2]")
        r = self.check()
        self.assertIn("belongs to no resource", r.stdout)

    def test_locator_change_keeps_node_id(self):
        # a new edition renumbers 1.2 -> 1.5: only `at` changes; the node and old keys stay
        self.edit(self.RES, '    current: true\n', '    current: true\n  - id: "2027-01-01"\n')
        self.edit(self.RES, 'at: {"2026-01-01": "1.2"}', 'at: {"2026-01-01": "1.2", "2027-01-01": "1.5"}')
        self.assertEqual(self.check().returncode, 0)
        self.assertEqual(self.resolve("demo-1.2"), ["res-demo 2026-01-01 res-demo-gadgets 1.2 None"])
        out = self.py("import model; r = model.Repo(); print(r.resources['res-demo'].node_at('2027-01-01', '1.5').id)")
        self.assertEqual(out, ["res-demo-gadgets"])

    def test_duplicate_locator_and_node_id(self):
        self.edit(self.RES, 'at: {"2026-01-01": "1.2"}', 'at: {"2026-01-01": "1.1"}')
        r = self.check()
        self.assertIn("locator 1.1 of edition 2026-01-01 is also res-demo-widgets", r.stdout)
        self.edit(self.RES, "id: res-demo-gadgets", "id: res-demo-widgets")
        self.assertIn("node id 'res-demo-widgets' is used twice", self.check().stdout)

    def test_bad_ids_and_empty_fields(self):
        self.edit(self.RES, "id: res-demo-gadgets", "id: gadgets")
        self.edit(self.RES, "courses: [demo]", "courses: [demo]\nurl: ''")
        out = self.check().stdout
        self.assertIn("node id 'gadgets' must start with 'res-demo-'", out)
        self.assertIn("'url' is empty; leave it out instead", out)

    def test_resource_id_must_not_clash(self):
        self.edit("notes/t/beta/third/note.md", "#prp-third", "#res-demo-widgets")
        self.assertIn("'res-demo-widgets' is also the id of a note or block", self.check().stdout)



class TestVideos(Repo):
    """The recording of a lecture node: `video` and `starts` (SPEC §17.12.7 item 7)."""

    RES = "resources/talks.yml"
    PAGE = "https://ocw.mit.edu/courses/9-99-demo-spring-2020/resources/lecture-3-widgets/"
    GOOD = f"  video: {{page: {PAGE}, youtube: abcdefghij0}}\n  covers: [t/alpha/first]\n  starts: {{t/alpha/first: 95}}\n"

    def write(self, fields: str = GOOD, more: str = "", top: str = "") -> str:
        """The resource with one lecture (number 3) carrying these fields; what make check prints."""
        (self.root / self.RES).write_text(
            f"id: res-talks\nkind: course-notes\ntitle: Talks\n{top}editions:\n- id: 2020-spring\n  current: true\nnodes:\n"
            f"- id: res-talks-widgets\n  kind: lecture\n  title: Widgets\n  at: {{2020-spring: '3'}}\n{fields}{more}", encoding="utf-8")
        return self.check().stdout

    def test_good(self):
        self.assertIn("0 error(s)", self.write())
        self.assertIn("0 error(s)", self.write("  video: {youtube: abcdefghij0}\n"))                    # YouTube only
        self.assertIn("0 error(s)", self.write("  video: {page: https://talks.example/3}\n"))            # another host

    def test_shape(self):
        for bad, message in (
                (f"  video: {self.PAGE}\n", "video must be a mapping with page, youtube or both"),
                ("  video: {url: https://talks.example/3}\n", "video must be a mapping"),
                ("  video: {page: http://talks.example/3}\n", "video.page must be an https URL"),
                ("  video: {page: https://ocw.mit.edu/courses/9-99-demo-spring-2020/}\n", "must be the page of one lecture"),
                ("  video: {youtube: abc}\n", "video.youtube must be a YouTube id"),
                ("  videos: {youtube: abcdefghij0}\n", "the field is 'video', not 'videos'")):
            self.assertIn(message, self.write(bad), bad)
        self.assertIn("'video' belongs on a node", self.write(top="video: {youtube: abcdefghij0}\n"))

    def test_page_of_another_lecture(self):
        out = self.write(self.GOOD.replace("lecture-3-", "lecture-13-"))
        self.assertIn("res-talks-widgets: video.page is number 13, but the node is at 3", out)

    def test_starts(self):
        self.assertIn("'t/alpha/first' must be a whole number of seconds", self.write(self.GOOD.replace("95", "'1:35'")))
        self.assertIn("'t/alpha/second' is not under covers", self.write(self.GOOD.replace("starts: {t/alpha/first", "starts: {t/alpha/second")))
        self.assertIn("starts needs video.youtube", self.write(self.GOOD.replace(", youtube: abcdefghij0", "")))

    def test_same_recording_twice(self):
        out = self.write(more="- id: res-talks-gadgets\n  kind: lecture\n  title: Gadgets\n  at: {2020-spring: '4'}\n"
                              "  video: {youtube: abcdefghij0}\n")
        self.assertIn("res-talks-gadgets: video abcdefghij0 is also res-talks-widgets", out)

    def test_frames(self):
        framed = self.GOOD + "  frames: {t/alpha/first: 200}\n"
        self.assertIn("resources/frames/res-talks-widgets-200.jpg is missing", self.write(framed))
        (self.root / "resources/frames").mkdir()
        (self.root / "resources/frames/res-talks-widgets-200.jpg").write_bytes(b"jpg")
        self.assertIn("0 error(s)", self.check().stdout)
        self.assertIn("must be at or after its second in starts", self.write(framed.replace("200", "94")))
        self.assertIn("res-talks-widgets-200.jpg belongs to no `frames` entry", self.write())

    def test_preview_on_the_note(self):
        """The picture and the names at the top of the note, plain links to the minute; nothing on other notes."""
        two = ("- id: res-talks-gadgets\n  kind: lecture\n  title: Gadgets\n  at: {2020-spring: '4'}\n"
               "  video: {page: https://talks.example/4}\n  covers: [def-widget]\n")
        self.assertIn("def-widget", (self.root / "notes/t/alpha/first/note.md").read_text(), "fixture changed?")
        self.write(self.GOOD + "  frames: {t/alpha/first: 200}\n", two)
        (self.root / "resources/frames").mkdir()
        (self.root / "resources/frames/res-talks-widgets-200.jpg").write_bytes(b"jpg")
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('<a class="nv-screen" href="https://www.youtube.com/watch?v=abcdefghij0&amp;t=95s"', first)
        self.assertIn('src="../../../frames/res-talks-widgets-200.jpg"', first)
        self.assertTrue((site / "frames/res-talks-widgets-200.jpg").exists())
        self.assertLess(first.index("Talks 3</a>"), first.index("Talks 4</a>"))     # the lecture that teaches the whole note first
        self.assertIn('href="https://talks.example/4"', first)                       # no YouTube id: the lecture's page
        self.assertNotIn("covered in* @res-talks-widgets", first)                    # not said again under Connections
        self.assertNotIn("note-video", (site / "notes/t/alpha/second.qmd").read_text())
        self.assertIn('](https://talks.example/4){.rn-video', (site / "library/talks.qmd").read_text())

    def test_links_under_the_course_chapters(self):
        """Only where the chapters are the lectures; a lecture without a chapter goes with the one before it."""
        p = self.root / "resources/demo.yml"
        text = p.read_text()
        nodes = "".join(f"  - id: res-demo-l{k}\n    kind: lecture\n    title: Talk {k}\n    at: {{\"2026-01-01\": \"{k}\"}}\n"
                        f"    video: {{page: https://talks.example/{k}}}\n" for k in (1, 2, 3, 99))
        course = (self.root / "meta/courses/demo.yml").read_text()
        self.assertNotIn(".lec-video", (generate(self.root) / "courses/demo.qmd").read_text())
        p.write_text(text[:text.index("nodes:")] + "nodes:\n" + nodes)
        page = (generate(self.root) / "courses/demo.qmd").read_text()
        self.assertIn("num: 1", course, "fixture changed?")
        self.assertIn('DEMO 1](https://talks.example/1){.lec-video', page)
        self.assertGreater(page.index("DEMO 99]"), page.rindex("## [Chapter"))

    # ---- build/videos.py add, on a gallery page of our own in the markup OCW uses

    def gallery(self, *items: tuple[str, str, str]) -> str:
        page = self.tmp / "gallery.html"
        page.write_text("".join(
            f'<div class="video-gallery-card">\n<a class="video-link" href="/courses/9-99-demo-spring-2020/resources/{slug}/">'
            f'<img src="https://img.youtube.com/vi/{yid}/default.jpg"/><h5 class="video-title">{title}</h5></a></div>\n'
            for slug, title, yid in items), encoding="utf-8")
        return page.as_uri()

    def test_add_matches_by_number_and_keeps_the_file(self):
        more = "# a comment after it\n- id: res-talks-gadgets\n  kind: lecture\n  title: Gadgets\n  at:\n    2020-spring: '4'\n  # last\n"
        self.write("  # about widgets\n", more)
        before = (self.root / self.RES).read_text()
        url = self.gallery(("problem-session-1", "Problem Session 1", "session0001"), ("lecture-3-widgets", "Lecture 3: Widgets", "-idgets0003"),
                           ("lecture-4-gadgets", "Lecture 5: Misprint", "gadgets0004"))
        dry = run("videos.py", self.root, "add", "talks", url)
        self.assertEqual((self.root / self.RES).read_text(), before)
        self.assertIn("Widgets  |  Lecture 3: Widgets", dry.stdout)
        self.assertIn("not ours         Problem Session 1", dry.stdout)
        self.assertIn("no video      4  Gadgets", dry.stdout)          # title and address disagree: no number, no match
        self.assertEqual(run("videos.py", self.root, "add", "talks", url, "--write").returncode, 0)
        self.assertEqual((self.root / self.RES).read_text(), before.replace(
            "  at: {2020-spring: '3'}\n", f"  at: {{2020-spring: '3'}}\n  video:\n    page: {self.PAGE}\n    youtube: -idgets0003\n"))
        self.assertIn("0 error(s)", self.check().stdout)
        self.assertIn("0 to add, 1 already there", run("videos.py", self.root, "add", "talks", url).stdout)

    def test_add_never_moves_starts_to_another_recording(self):
        self.write()
        url = self.gallery(("lecture-3-widgets", "Lecture 3: Widgets", "another0003"))
        r = run("videos.py", self.root, "add", "talks", url, "--write", "--replace")
        self.assertEqual(r.returncode, 1)
        self.assertIn("clear its `starts` first", r.stdout)
        self.write(self.GOOD.split("  starts")[0])
        self.assertEqual(run("videos.py", self.root, "add", "talks", url, "--write").returncode, 1)       # only with --replace
        self.assertEqual(run("videos.py", self.root, "add", "talks", url, "--write", "--replace").returncode, 0)
        text = (self.root / self.RES).read_text()
        self.assertIn("youtube: another0003", text)
        self.assertNotIn("abcdefghij0", text)
        self.assertIn("covers: [t/alpha/first]", text)

    def test_cover_writes_the_table_and_nothing_else(self):
        self.write(self.GOOD.split("  covers")[0] + "  covers: [t/alpha/second]\n  # kept\n")
        before = (self.root / self.RES).read_text()
        table = self.tmp / "table.tsv"
        table.write_text("# lecture, id, start, picture\n3\tt/alpha/first\t95\t200\n3\tdef-widget\t120\t-   # only a block\n")
        self.assertEqual(run("videos.py", self.root, "cover", "talks", str(table)).returncode, 0)
        self.assertEqual((self.root / self.RES).read_text(), before)                 # a dry run
        run("videos.py", self.root, "cover", "talks", str(table), "--write")
        self.assertEqual((self.root / self.RES).read_text(), before.replace(
            "  covers: [t/alpha/second]\n", "  covers:\n  - t/alpha/second\n  - t/alpha/first\n  - def-widget\n"
            "  starts:\n    t/alpha/first: 95\n    def-widget: 120\n  frames:\n    t/alpha/first: 200\n"))
        table.write_text("3\tdef-widget\t130\t210\n3\tdef-third\t140\t-\n")        # again, on what the first run wrote
        run("videos.py", self.root, "cover", "talks", str(table), "--write")
        self.assertEqual((self.root / self.RES).read_text(), before.replace(
            "  covers: [t/alpha/second]\n", "  covers:\n  - t/alpha/second\n  - t/alpha/first\n  - def-widget\n  - def-third\n"
            "  starts:\n    t/alpha/first: 95\n    def-widget: 130\n    def-third: 140\n  frames:\n    t/alpha/first: 200\n    def-widget: 210\n"))
        table.write_text("4\tt/alpha/first\t95\t200\n")
        self.assertIn("no lecture 4", run("videos.py", self.root, "cover", "talks", str(table), "--write").stderr)

    def test_captions_stay_outside_the_repository(self):
        self.write()
        r = run("videos.py", self.root, "captions", "talks", str(self.root / "captions"))
        self.assertIn("captions are not kept in the repository", r.stderr)

    def test_captions_as_lines_with_seconds(self):
        out = subprocess.run([PY, "-c", "import videos; print(videos.spoken('WEBVTT\\n\\n00:00:01.000 --> 00:00:04.000\\nWidgets\\nare\\n\\n"
                              "00:00:09.000 --> 00:00:12.000\\nround.\\n\\n01:00:20.500 --> 01:00:22.000\\nBye.\\n'))"],
                             cwd=BUILD, capture_output=True, text=True, env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.stdout.strip(), "['[1 0:01] Widgets are round.', '[3620 60:20] Bye.']", out.stderr)


class TestLibrary(Repo):
    """covers, citations and the Library (SPEC §17.12.4–§17.12.7)."""

    RES = "resources/demo.yml"

    def cover(self, targets: str) -> None:
        self.edit(self.RES, '        at: {"2026-01-01": "1.1"}\n',
                  f'        at: {{"2026-01-01": "1.1"}}\n        covers: [{targets}]\n')

    def test_covers_shows_on_both_sides(self):
        self.cover("t/alpha/first, thm-gadget")
        self.assertEqual(self.check().returncode, 0)
        site = generate(self.root)
        lib = (site / "library/demo.qmd").read_text()
        self.assertIn("1.1 First note](/notes/t/alpha/first.html){.rn-chip title=\"Covers\"}", lib)
        self.assertIn("Theorem [1.2.1]", lib)
        second = (site / "notes/t/alpha/second.qmd").read_text()
        self.assertIn("(#thm-gadget) *covered in* [DEMO 1.1 Widgets](/library/demo.html#res-demo-widgets)", second)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("- This topic *covered in* [DEMO 1.1 Widgets]", first)

    def test_citations_are_not_covers(self):
        site = generate(self.root)
        lib = (site / "library/demo.qmd").read_text()
        self.assertIn("1.1 First note](/notes/t/alpha/first.html){.rn-chip title=\"Cited by\"}", lib)
        self.assertIn("Exercise [1.1.1]", lib)
        self.assertNotIn('title="Covers"', lib)
        self.assertNotIn("covered in", (site / "notes/t/alpha/first.qmd").read_text())

    def test_course_placement_is_not_covers(self):
        # the demo course covers t/alpha/first (placement): no relationship appears
        site = generate(self.root)
        self.assertNotIn("covered in", (site / "notes/t/alpha/first.qmd").read_text())

    def test_covers_ends_are_checked(self):
        self.edit("notes/t/beta/third/note.md", "status:", "relations:\n  covers: [t/alpha/first]\nstatus:")
        self.assertIn("covers is only from nodes and resources, not notes", self.check().stdout)  # written in resource files
        self.edit("notes/t/beta/third/note.md", "relations:\n  covers: [t/alpha/first]\n", "")
        self.cover("res-demo-gadgets")
        self.assertIn("covers is only to blocks and notes, not nodes ('res-demo-gadgets')", self.check().stdout)

    def test_root_covers_without_nodes_passes(self):
        (self.root / "resources/site.yml").write_text(
            "id: res-site\nkind: website\ntitle: A website\nurl: https://example.org\n"
            "covers: [t/beta/third]\n", encoding="utf-8")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        third = (generate(self.root) / "notes/t/beta/third.qmd").read_text()
        self.assertIn("- This topic *covered in* [A website](/library/site.html)", third)

    def test_root_covers_with_nodes_is_an_error(self):
        self.edit(self.RES, "courses: [demo]", "courses: [demo]\ncovers: [t/alpha/first]")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("res-demo has nodes, so covers goes on the node", r.stdout)

    def test_node_covers_with_nodes_passes(self):
        self.cover("t/alpha/first")
        self.assertEqual(self.check().returncode, 0)

    def test_covers_unknown_and_old_ids(self):
        self.edit("notes/t/beta/third/note.md", "requires: [t/alpha/first]", "requires: [t/alpha/first]\naliases: [t/beta/old]")
        self.cover("t/beta/old, def-nothing")
        out = self.check().stdout
        self.assertIn("covers 't/beta/old' is an old id; use the current id 't/beta/third'", out)
        self.assertIn("covers unknown id 'def-nothing'", out)

    def test_reference_to_a_node(self):
        self.edit("notes/t/beta/third/note.md", "Back to @sec-t-alpha-first.", "Back to @sec-t-alpha-first. Read @res-demo-gadgets.")
        self.assertEqual(self.check().returncode, 0)
        site = generate(self.root)
        third = (site / "notes/t/beta/third.qmd").read_text()
        self.assertIn("Read [DEMO 1.2 Gadgets](/library/demo.html#res-demo-gadgets)", third)
        lib = (site / "library/demo.qmd").read_text()
        self.assertIn("Definition [2.1.1]", lib)
        self.assertIn('title="Referenced by"', lib)
        r = run("make_pdf.py", self.root, "--markdown-only", "--name", "t")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertIn("Read DEMO 1.2 Gadgets.", (self.root / "out/pdf/t.qmd").read_text())

    def test_broken_resource_reference(self):
        self.edit("notes/t/beta/third/note.md", "Back to @sec-t-alpha-first.", "See @res-demo-nothing.")
        self.assertIn("broken reference @res-demo-nothing", self.check().stdout)

    def test_library_lists_hierarchy_with_exact_locators(self):
        site = generate(self.root)
        lib = (site / "library/demo.qmd").read_text()
        self.assertIn("## 1 Basics {#res-demo-basics}", lib)
        self.assertIn("[1.10]{.node-loc} [Basics exercises]{.rn-title}", lib)
        index = (site / "library.qmd").read_text()
        self.assertIn('<a class="lib-title" href="library/demo.html">Demo course notes</a>', index)
        kinds = dict(re.findall(r'<a href="#kind:([\w-]*)" data-v="[\w-]*"><span>[^<]*</span><small>(\d+)</small>', index))
        rows = re.findall(r'<li class="lib-row" data-kind="([\w-]+)"', index)
        self.assertEqual(kinds.pop(""), str(len(rows)))              # the types at the left count the rows at the right
        self.assertEqual(kinds, {k: str(rows.count(k)) for k in rows})
        import make_site
        nav = re.findall(r"text: (\w+)", (site / "_nav.yml").read_text())
        self.assertEqual([x for x in nav if x in make_site.BAR], [x for x in make_site.BAR if x in nav])     # the bar's order
        self.assertLess(nav.index("Library"), nav.index("Map"))      # Map, Papers, PDF after it: they show in the drawer


def update_expected() -> None:
    tmp = Path(tempfile.mkdtemp(prefix="study-test-"))
    try:
        root = tmp / "repo"
        shutil.copytree(FIXTURE, root)
        copy_generated(generate(root), EXPECTED)
        print(f"updated {EXPECTED.relative_to(HERE.parent)}; review the diff before committing")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)



class TestPractice(Repo):
    """Online practice problems: resource nodes of kind problem (SPEC §17.12.7 item 6)."""

    RES = "resources/judge.yml"

    def write(self, extra: str = "", difficulty: str = "hard", url: str = "https://judge.example/p/two-gadgets/") -> None:
        (self.root / self.RES).write_text(
            "id: res-judge\nkind: problem-set\ntitle: Judge\nurl: https://judge.example/\n"
            "editions:\n- id: web\n  current: true\nnodes:\n"
            "- id: res-judge-two-gadgets\n  kind: problem\n  title: Two Gadgets\n  at: {web: '7'}\n"
            f"  url: {url}\n  difficulty: {difficulty}\n  practises: [t/alpha/first]\n{extra}", encoding="utf-8")

    def test_cards_on_note_and_practice_page(self):
        self.write()
        self.assertEqual(self.check().returncode, 0)
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("## Practice", first)
        self.assertIn('<div class="lc-card lc-hard" data-f="diff:hard judge:judge" data-item="res-judge-two-gadgets" id="res-judge-two-gadgets">', first)
        self.assertIn('<a class="lc-title" href="https://judge.example/p/two-gadgets/" target="_blank"', first)
        self.assertIn('<span class="lc-num">#7</span>', first)
        page = (site / "practice.qmd").read_text()
        self.assertIn('data-g="diff" data-v="hard">Hard <b>1</b>', page)
        self.assertIn('data-g="judge" data-v="judge">Judge <b>1</b>', page)
        self.assertIn("Two Gadgets", page)
        self.assertIn('<a href="#topic:t/alpha" data-b="t/alpha"><span>Alpha</span><small>1</small></a>', page)      # at the left
        self.assertIn('### Alpha {data-b="t/alpha"}', page)                                                   # at the right
        self.assertEqual(re.findall(r'data-g="state" data-v="(\w+)"', page), ["new", "reviewing", "learned", "mastered"])
        self.assertNotIn("## Practice", (site / "notes/t/alpha/second.qmd").read_text())

    def test_named_lists(self):
        self.write(extra="  lists: [top]\n")
        self.assertIn("res-judge-two-gadgets: list 'top' is not declared under lists", self.check().stdout)
        text = (self.root / self.RES).read_text().replace("nodes:\n", "lists:\n- id: top\n  label: Top 1\nnodes:\n", 1)
        (self.root / self.RES).write_text(text)
        self.assertEqual(self.check().returncode, 0)
        site = generate(self.root)
        self.assertIn('<span class="lc-tag">Top 1</span>', (site / "notes/t/alpha/first.qmd").read_text())
        self.assertIn('data-g="list" data-v="top">Top 1 <b>1</b>', (site / "practice.qmd").read_text())

    def test_in_search(self):
        self.write(extra="  lists: [top]\n")
        text = (self.root / self.RES).read_text().replace("nodes:\n", "lists:\n- id: top\n  label: Top 1\nnodes:\n", 1)
        (self.root / self.RES).write_text(text)
        out = generate(self.root) / "search"
        d = json.loads((out / "practice.json").read_text())
        row = dict(zip(d["cols"], d["rows"][0]))
        self.assertEqual((row["t"], row["h"], row["m"]), ("Two Gadgets", "https://judge.example/p/two-gadgets/", "Two Gadgets 7"))
        self.assertEqual(row["p"], "Judge #7 · 1.1 First note")
        self.assertEqual(d["values"]["ls"][row["ls"]], ["top"])
        fx = json.loads((out / "manifest.json").read_text())["facets"]
        self.assertEqual(fx["judge"]["values"], [["judge", "Judge", ["judge"]]])
        self.assertEqual(fx["list"]["values"], [["top", "Top 1", ["top", "top1"]]])

    def test_problem_fields_are_checked(self):
        self.write(difficulty="tricky", url="judge.example/p")
        out = self.check().stdout
        self.assertIn("res-judge-two-gadgets: a problem node needs a url (https://...)", out)
        self.assertIn("res-judge-two-gadgets: difficulty must be one of easy, medium, hard", out)


    def test_rating_instead_of_difficulty(self):
        text = ("id: res-judge\nkind: problem-set\ntitle: Judge\nurl: https://judge.example/\n"
                "editions:\n- id: web\n  current: true\nnodes:\n"
                "- id: res-judge-two-gadgets\n  kind: problem\n  title: Two Gadgets\n  at: {web: '7'}\n"
                "  url: http://judge.example/p?id=7\n  rating: 3\n  practises: [t/alpha/first]\n")
        (self.root / self.RES).write_text(text)
        self.assertIn("res-judge-two-gadgets: a rating needs rating_from", self.check().stdout)
        (self.root / self.RES).write_text(text.replace("rating: 3", "rating: 11").replace("nodes:", "rating_from: A course\nnodes:"))
        self.assertIn("res-judge-two-gadgets: rating must be a whole number from 0 to 10", self.check().stdout)
        (self.root / self.RES).write_text(text.replace("nodes:", "rating_from: A course\nnodes:"))
        self.assertEqual(self.check().returncode, 0)
        first = (generate(self.root) / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('<span class="lc-rating" title="Rating by A course, 0 (easiest) to 10">3/10</span>', first)
        self.assertNotIn('class="lc-diff"', first)
        (self.root / self.RES).write_text(text.replace("  rating: 3\n", ""))
        self.assertIn("res-judge-two-gadgets: a problem node needs a difficulty or a rating", self.check().stdout)

    def test_cf_rating(self):
        text = ("id: res-judge\nkind: problem-set\ntitle: Judge\nurl: https://judge.example/\n"
                "editions:\n- id: web\n  current: true\nnodes:\n"
                "- id: res-judge-two-gadgets\n  kind: problem\n  title: Two Gadgets\n  at: {web: '7A'}\n"
                "  url: https://judge.example/p/7/A\n  cf_rating: 1400\n  practises: [t/alpha/first]\n")
        (self.root / self.RES).write_text(text)
        self.assertEqual(self.check().returncode, 0, self.check().stdout)
        first = (generate(self.root) / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('<span class="lc-rating" title="Official Codeforces problem rating">1400</span>', first)
        self.assertIn('data-f="judge:judge cf:1400-1599"', first)                # the rating band filter
        (self.root / self.RES).write_text(text.replace("1400", "1450"))
        self.assertIn("res-judge-two-gadgets: cf_rating must be a multiple of 100 from 800 to 3500", self.check().stdout)
        (self.root / self.RES).write_text(text.replace("1400", "700"))
        self.assertIn("cf_rating must be a multiple of 100", self.check().stdout)
        (self.root / self.RES).write_text(text.replace("  cf_rating: 1400\n", "  cf_rating: 1400\n  difficulty: easy\n"))
        self.assertIn("cf_rating cannot be combined with difficulty or rating", self.check().stdout)

    def test_unrated_judge_by_section(self):
        text = ("id: res-judge\nkind: problem-set\ntitle: Judge\nurl: https://judge.example/\nunrated: true\n"
                "editions:\n- id: web\n  current: true\nnodes:\n"
                "- id: res-judge-basics\n  kind: section\n  title: Basic Tasks\n  nodes:\n"
                "  - id: res-judge-two-gadgets\n    kind: problem\n    title: Two Gadgets\n    at: {web: '7'}\n"
                "    url: https://judge.example/task/7\n    practises: [t/alpha/first]\n"
                "  - id: res-judge-one-gadget\n    kind: problem\n    title: One Gadget\n    at: {web: '3'}\n"
                "    url: https://judge.example/task/3\n    practises: [t/alpha/first]\n")
        (self.root / self.RES).write_text(text)
        self.assertEqual(self.check().returncode, 0, self.check().stdout)
        first = (generate(self.root) / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('<span class="lc-section">Basic Tasks</span>', first)
        self.assertNotIn('class="lc-diff"', first)
        self.assertLess(first.index("Two Gadgets"), first.index("One Gadget"))      # the judge's order, not the number
        self.assertIn('data-f="judge:judge sec-judge:basics"', first)                   # section filter, a row named after the judge
        page = (generate(self.root) / "practice.qmd").read_text()
        self.assertIn('<span class="lc-row-label">Judge</span><span class="lc-chips"><button type="button" '
                      'class="lc-chip" data-g="sec-judge" data-v="basics">Basic Tasks <b>2</b>', page)
        (self.root / self.RES).write_text(text.replace("    practises: [t/alpha/first]\n", "    difficulty: easy\n    practises: [t/alpha/first]\n", 1))
        self.assertIn("res-judge-two-gadgets: an unrated resource has no difficulty or rating", self.check().stdout)
        flat = text.replace("- id: res-judge-basics\n  kind: section\n  title: Basic Tasks\n  nodes:\n", "")
        (self.root / self.RES).write_text("\n".join(l[2:] if l.startswith("  ") and not l.startswith("  current") else l
                                                    for l in flat.split("\n")))
        self.assertIn("res-judge-two-gadgets: a problem of an unrated resource sits under a section node", self.check().stdout)

class TestHomePage(Repo):
    """The home page (SPEC §13): the parts as a graph and by field."""

    BETA = "      - id: t/beta\n        title: Beta\n        desc: Second test branch\n        notes:\n          - third\n"

    def home(self) -> str:
        return (generate(self.root) / "index.qmd").read_text()

    def test_one_part(self):
        page = self.home()
        self.assertEqual(page.count('href="parts/testing.html" data-part="Testing"'), 2)       # in the graph and in the list
        self.assertNotIn("data-e=", page)
        self.assertNotIn("data-live", page)                        # no path, no card

    def test_a_line_needs_two_notes(self):
        self.edit("meta/taxonomy.yml", self.BETA, "  - title: Later\n    branches:\n" + self.BETA)
        self.assertNotIn("data-e=", self.home())                   # one note of Later needs Testing
        self.edit("meta/taxonomy.yml", "          - third\n", "          - third\n          - fourth\n")
        fourth = self.root / "notes/t/beta/fourth"
        shutil.copytree(self.root / "notes/t/beta/third", fourth)
        text = (fourth / "note.md").read_text()
        (fourth / "note.md").write_text(re.sub(r"third", "fourth", text), encoding="utf-8")
        page = self.home()
        self.assertEqual(page.count("data-e="), 1)
        self.assertIn('data-e="0 1"', page)
        top = {t: float(y) for t, y in re.findall(r'data-part="(\w+)" style="left:[\d.]+%;top:([\d.]+)%', page)}
        self.assertLess(top["Testing"], top["Later"])              # under what it builds on


class TestLearningPaths(Repo):
    """Paths: meta/paths/<slug>.yml and one file per stage with a list (SPEC §17.17)."""

    HEAD = "id: path-demo\ntitle: Demo\nstatus: draft\ngoal: 2100\n"
    STAGES = ("stages:\n- {id: start, title: Start, from: 800, to: 1400}\n"
              "- {id: more, title: More, from: 1400, to: 2100}\n- {id: after, title: After}\n")

    def write(self, topics: str, head: str = HEAD, stages: str = STAGES, more: str | None = None) -> None:
        nodes = "".join(f"- id: res-judge-p{i}\n  kind: problem\n  title: Problem {i} <b>\n  at: {{web: '{i}'}}\n"
                        f"  url: https://judge.example/p/{i}?a=1&b=2\n  difficulty: easy\n  practises: [t/alpha/{n}]\n"
                        for i, n in enumerate(["first"] * 8 + ["second"]))
        (self.root / "resources/judge.yml").write_text(
            "id: res-judge\nkind: problem-set\ntitle: Judge\nurl: https://judge.example/\n"
            f"editions:\n- id: web\n  current: true\nnodes:\n{nodes}", encoding="utf-8")
        folder = self.root / "meta/paths/demo"
        shutil.rmtree(folder, ignore_errors=True)
        folder.mkdir(parents=True)
        (self.root / "meta/paths/demo.yml").write_text(head + stages, encoding="utf-8")
        (folder / "start.yml").write_text(f"topics:\n{topics}", encoding="utf-8")
        if more is not None:
            (folder / "more.yml").write_text(f"topics:\n{more}", encoding="utf-8")

    @staticmethod
    def topic(note: str, *problems: int, title: str = "") -> str:
        return (f"- read: [t/alpha/{note}]\n" + (f"  title: {title}\n" if title else "")
                + f"  problems: [{', '.join(f'res-judge-p{i}' for i in problems)}]\n")

    def test_stage_page(self):
        self.write(self.topic("first", *range(8), title="Basics") + self.topic("second", 8))
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("meta/paths/demo/start.yml: t/alpha/second: 1 problems (8 to 10 expected)", r.stdout)
        self.assertNotIn("t/alpha/first: 8 problems", r.stdout)
        site = generate(self.root)
        page = (site / "paths/demo/start.qmd").read_text()
        self.assertIn('title: "Start"', page)
        self.assertIn("aliases:\n  - /paths/demo.html", page)          # the path's old address
        self.assertEqual(page.count('<li class="rw"'), 9)
        self.assertIn('href="https://judge.example/p/3?a=1&amp;b=2" target="_blank" rel="noopener" data-open="res-judge-p3">'
                      'Problem 3 &lt;b&gt;</a><span class="jd" title="Judge">Judge</span>'
                      '<span class="rt" style="--c:var(--lc-easy)">Easy</span></li>', page)
        self.assertIn('<span class="tn">Basics</span>', page)
        self.assertIn('<span class="tn">Second note</span>', page)
        self.assertEqual(re.findall(r'<span class="lab">(Read|Problems)</span>', page), ["Read", "Problems"] * 2)
        self.assertIn('<li class="rw rd" data-note="t/alpha/second"><span class="hit" role="img" aria-label="Not done">', page)
        self.assertIn('href="../../notes/t/alpha/second.html" data-sheet="Second note"', page)
        self.assertNotIn("More problems", page)
        self.assertNotIn('role="tablist"', page)                   # no theory line: no switch, one card
        self.assertIn('<li class=goal><span title="More"><b>2</b><span>2100</span>', page)     # no list: not a link
        self.assertIn('<span>2100+</span><i class="vh">After</i>', page)
        self.assertIn('"here":0', page)
        self.assertFalse((site / "paths/demo/more.qmd").exists())
        self.assertIn("- href: paths/index.html\n      text: Paths", (site / "_nav.yml").read_text())

    def test_optional_problem(self):
        self.write(self.topic("first", *range(8), title="Basics") + "  optional: [res-judge-p0, res-judge-p7]\n")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertNotIn("problems (8 to 10 expected)", r.stdout)         # optional ones count
        site = generate(self.root)
        page = (site / "paths/demo/start.qmd").read_text()
        self.assertEqual(page.count('<li class="rw"'), 8)
        self.assertEqual(page.count(" <small>optional</small></a>"), 2)
        self.assertEqual(page.count('<span class="mk new opt"'), 4)       # in the list and in the topic's run
        self.assertEqual(page.count('"opt":true'), 2)
        self.assertIn('<h2>Problem 1 &lt;b&gt;</h2>', page)              # the first required one is next
        self.assertNotIn("Problem 0", page.split('<div class="now"')[1].split('<div class="topics"')[0])
        overview = (site / "paths/index.qmd").read_text()
        self.assertIn('--t:1;--r:6', overview)                           # no brick for an optional one
        self.assertNotIn('<i data-id="res-judge-p0">', overview)

    def test_overview_of_steps(self):
        self.write(self.topic("first", *range(8)))
        page = (generate(self.root) / "paths/index.qmd").read_text()
        self.assertIn('<a class="box" href="demo/start.html">', page)
        self.assertEqual(page.count('<a class="box"'), 1)          # a stage without a list is not a link
        self.assertEqual(page.count('<div class="box">'), 2)
        self.assertIn('class="sp aft"', page)                     # no ratings: after the goal
        self.assertIn('class="sp goalrow"', page)
        self.assertIn('"here":null', page)

    def test_home_page_has_the_cards_of_the_overview(self):
        self.write(self.topic("first", *range(8), title="Basics"))
        site = generate(self.root)
        home, overview = (site / "index.qmd").read_text(), (site / "paths/index.qmd").read_text()
        for page in (home, overview):
            self.assertIn('<div class="now" data-live="demo"', page)
            self.assertIn('<span class="lab next">Demo</span><span class="tn">Basics</span>', page)
            self.assertIn('class="path-data" data-path="demo">{"kind":"problems","title":"Demo","here":null', page)
        self.assertIn('"url":"notes/t/alpha/first.html"', home)            # links from the page they stand on
        self.assertIn('"url":"../notes/t/alpha/first.html"', overview)
        self.assertIn('id="activity"', home)                               # the marks of the year: on the home page alone
        self.assertNotIn('id="activity"', overview)
        self.assertLess(home.index('class="home-graph"'), home.index('id="activity"'))
        self.assertLess(home.index('id="activity"'), home.index('class="home-dir"'))

    def test_overview_of_a_line(self):
        (self.root / "meta/paths").mkdir(exist_ok=True)
        (self.root / "meta/paths/demo.yml").write_text(
            "id: path-demo\ntitle: Demo\nstatus: confirmed\ngoal: Write it up\nstages:\n"
            "- {id: one, title: One, courses: [DEMO], milestone: Say hello}\n"
            "- {id: two, title: Two, courses: [XY1, XY2]}\n"
            "directions:\n- {id: left, title: Left}\n- {id: right, title: Right, courses: [XY3]}\n", encoding="utf-8")
        self.assertEqual(self.check().returncode, 0, self.check().stdout)
        site = generate(self.root)
        page = (site / "paths/index.qmd").read_text()
        self.assertIn('<a class="go" href="../courses/demo.html">Open course', page)
        self.assertIn("<small>XY1 · XY2</small>", page)
        self.assertIn('<span class="lab-goal wide">Say hello</span>', page)
        self.assertIn('<span class="lab-goal narrow">Say hello</span>', page)
        self.assertIn('<b>Write it up</b>', page)
        self.assertEqual(page.count('class="dir"'), 2)
        self.assertNotIn('href="#"', page)
        self.assertNotIn("path-data", page)

    def test_directions(self):
        """A direction is a course stage beside the others: a page of its own, linked from the overview and the row."""
        folder = self.root / "meta/paths/demo"
        folder.mkdir(parents=True)
        path = self.root / "meta/paths/demo.yml"
        path.write_text(
            "id: path-demo\ntitle: Demo\nstatus: confirmed\ngoal: Write it up\nstages:\n- {id: one, title: One, courses: [DEMO]}\n"
            "directions:\n- {id: left, title: Left, courses: [XY3]}\n- {id: right, title: Right}\n", encoding="utf-8")
        (folder / "one.yml").write_text("topics:\n- read: [t/alpha/first]\n", encoding="utf-8")
        (folder / "left.yml").write_text("topics:\n- read: [t/alpha/second]\n", encoding="utf-8")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        site = generate(self.root)
        overview, page = (site / "paths/index.qmd").read_text(), (site / "paths/demo/left.qmd").read_text()
        self.assertIn('<a href="demo/left.html"><b>Left</b></a>', overview)
        self.assertIn('<ol class="line" style="--n:1">', overview)                # the directions are no steps of the line
        self.assertIn('"1":{"title":"Left","url":"demo/left.html","dir":true}', overview)
        self.assertIn('<li class="way"><a href="left.html" aria-current="page"><b>Left</b><span>XY3</span></a></li>', page)
        self.assertIn('<li class="way"><span><b>Right</b><span></span></span></li>', page)
        self.assertFalse((site / "paths/demo/right.qmd").exists())
        (folder / "left.yml").write_text("topics:\n- read: [t/alpha/first]\n", encoding="utf-8")
        self.assertIn("t/alpha/first is listed twice (one, left)", self.check().stdout)
        (folder / "left.yml").write_text("topics: []\ntheory: []\n", encoding="utf-8")
        self.assertNotIn("needs notes to read", self.check().stdout)              # no topics yet: a page to come
        (folder / "left.yml").write_text("topics:\n- {title: Bare}\n", encoding="utf-8")
        self.assertIn("a topic of a course stage needs notes to read, or a title and a project", self.check().stdout)
        path.write_text(path.read_text().replace("title: Right", "title: Right, milestone: x"), encoding="utf-8")
        out = self.check().stdout
        self.assertIn("meta/paths/demo.yml: right: unknown key 'milestone'", out)

    def test_no_path_no_entry(self):
        site = generate(self.root)
        self.assertFalse((site / "paths").exists())
        self.assertNotIn("Paths", (site / "_nav.yml").read_text())

    def test_no_page_of_a_removed_list(self):
        self.write(self.topic("first", 0), more=self.topic("second", 8))
        site = generate(self.root)
        self.assertTrue((site / "paths/demo/more.qmd").exists())
        (self.root / "meta/paths/demo/more.yml").unlink()
        generate(self.root)
        self.assertFalse((site / "paths/demo/more.qmd").exists())

    def test_order_counts_inside_a_stage(self):
        self.write(self.topic("second", 8), more=self.topic("first", 0))
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)

    def test_errors(self):
        start, more, path = "demo/start.yml", "demo/more.yml", "demo.yml"
        cases = [
            ({"topics": self.topic("gone", 0)}, start, "'t/alpha/gone' is not a public note"),
            ({"topics": self.topic("first", 0, 99)}, start, "t/alpha/first: 'res-judge-p99' is not a practice problem"),
            ({"topics": self.topic("first", 0, 8)}, start, "res-judge-p8 does not practise t/alpha/first"),
            ({"topics": self.topic("first", 0, 1, 0)}, start, "res-judge-p0 is listed twice (t/alpha/first, t/alpha/first)"),
            ({"topics": self.topic("first", 0), "more": self.topic("first", 0)}, more, "res-judge-p0 is listed twice"),
            ({"topics": self.topic("second", 8) + self.topic("first", 0)}, start,
             "t/alpha/second comes before t/alpha/first, which it requires"),
            ({"topics": self.topic("first", 0) + "  hint: x\n"}, start, "unknown key 'hint'"),
            ({"topics": self.topic("first", 0, 1) + "  optional: [res-judge-p2]\n"}, start,
             "t/alpha/first: optional 'res-judge-p2' is not one of its problems"),
            ({"topics": self.topic("first", 0) + "  optional: [res-judge-p0]\n"}, start,
             "t/alpha/first: every problem is optional"),
            ({"topics": self.topic("first", 0), "stages": "stages:\n- {id: start, title: Start, hint: x}\n"}, path,
             "start: unknown key 'hint'"),
            ({"topics": self.topic("first", 0), "stages": "stages:\n- {id: start, title: Start, from: 800}\n"}, path,
             "start: from and to are two ratings"),
            ({"topics": self.topic("first", 0), "stages": "stages:\n- {id: start, title: Start, maths: {title: Sums}}\n"},
             path, "start: unknown key 'maths'"),
            ({"topics": self.topic("first", 0), "stages": "stages:\n- {id: start, title: Start}\n- {id: part-2, title: B}\n"},
             path, "stage id 'part-2' must be"),
            ({"topics": self.topic("first", 0), "stages": "stages:\n- {id: other, title: Other}\n"}, start,
             "no stage 'start' in demo.yml"),
        ]
        for kw, file, message in cases:
            with self.subTest(message):
                self.write(**kw)
                r = self.check()
                self.assertEqual(r.returncode, 1, r.stdout)
                self.assertIn(f"meta/paths/{file}: {message}", r.stdout)
        self.write(self.topic("first", 0), head="id: path-other\ntitle: Demo\nstatus: done\n")
        out = self.check().stdout
        self.assertIn("id must be path-demo", out)
        self.assertIn("status must be draft or ", out)
        self.assertIn("goal must be a rating or the name of the last task", out)
        (self.root / "meta/paths/lost").mkdir()
        self.assertIn("meta/paths/lost: no path file lost.yml", self.check().stdout)


    HEAD_THEORY = HEAD + "courses: [demo]\n"
    THEORY = """theory:
- title: Widgets
  read: [t/alpha/first]
  code:
  - {id: widget-check, title: Widget check, block: def-widget}
  prove: [thm-widget]
  homework: [prob-first-01]
- title: Gadgets
  read: [t/alpha/second]
  prove: [thm-gadget]
"""

    def test_theory_line(self):
        self.write(self.topic("first", *range(8)) + self.THEORY, head=self.HEAD_THEORY)
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        site = generate(self.root)
        page = (site / "paths/demo/start.qmd").read_text()
        self.assertIn('<div class="lines" role="tablist" aria-label="Line" hidden>', page)
        self.assertIn('id="tab-theory" data-line="theory" aria-controls="line-theory" aria-selected="false" tabindex=-1>Theory', page)
        self.assertEqual(page.count('role="tabpanel"'), 2)
        card = page.split('<div class="now theory" role="region" aria-label="Theory">')[1].split('<div class="topics"')[0]
        self.assertIn('<span class="lab next">Read</span></div><h2>First note</h2>', card)
        self.assertIn('data-sheet="First note">Open <i class="bi bi-arrow-right"', card)
        theory = page.split('id="line-theory"')[1]
        self.assertEqual(re.findall(r'<span class="lab">(Read|In C\+\+|Prove|Homework)</span>', theory),
                         ["Read", "In C++", "Prove", "Homework", "Read", "Prove"])         # the groups, in page order
        self.assertIn('href="../../notes/t/alpha/first.html#thm-widget" data-sheet="Widget theorem" data-fold="thm-widget">'
                      'Widget theorem</a>', theory)
        self.assertIn('href="../../notes/t/alpha/first.html#prob-first-01"', theory)
        self.assertIn('<span class="rg">DEMO100</span>', theory)                  # the course holding the topic's notes
        self.assertIn('"kind":"theory"', page)
        self.assertIn('"marks":["thm-widget"]', page)                             # a proof has the block's own mark
        self.assertIn('"marks":["cpp:widget-check"]', page)
        marks = json.loads((site / "site-data.json").read_text())["pathMarks"]
        self.assertEqual(marks, {"cpp:widget-check": ["Widget check", "In C++", "notes/t/alpha/first.html#def-widget"]})

    def test_theory_on_the_overview(self):
        self.write(self.topic("first", *range(8)) + self.THEORY, head=self.HEAD_THEORY)
        page = (generate(self.root) / "paths/index.qmd").read_text()
        self.assertIn('<a class="first" data-theory="demo" href="demo/start.html#theory">', page)
        self.assertIn("<small>Theory · Read</small>First note</span>", page)
        self.assertIn('<span class="lab">DEMO100</span><span class="bricks" role="img" aria-label="DEMO100">', page)
        self.assertIn('<i data-need="t/alpha/first thm-widget" title="First note"></i>'     # in lecture order
                      '<i data-need="t/alpha/second thm-gadget" title="Second note"></i></span>', page)

    def test_theory_errors(self):
        start = "meta/paths/demo/start.yml"
        cases = [
            ("prove: [thm-widget]", "prove: [thm-gadget]", "prove: block 'thm-gadget' is in no note its topic reads"),
            ("prove: [thm-widget]", "prove: [def-widget]", "prove: 'def-widget' is not a theorem, proposition or lemma"),
            ("block: def-widget", "block: thm-gadget", "widget-check: block 'thm-gadget' is in no note its topic reads"),
            ("[prob-first-01]", "[prob-nowhere]", "homework: 'prob-nowhere' is no exercise of a note its topic reads"),
            ("read: [t/alpha/second]", "read: [t/alpha/first]", "t/alpha/first is listed twice (start, start)"),
            ("read: [t/alpha/second]", "read: [t/alpha/gone]", "'t/alpha/gone' is not a public note"),
            ("- title: Widgets\n  read", "- read", "a topic of the theory line needs a title and notes to read"),
            ("  code:", "  python: []\n  code:", "unknown key 'python'"),
        ]
        for old, new, message in cases:
            with self.subTest(message):
                self.write(self.topic("first", 0) + self.THEORY.replace(old, new, 1), head=self.HEAD_THEORY)
                r = self.check()
                self.assertEqual(r.returncode, 1, r.stdout)
                self.assertIn(f"{start}: {message}", r.stdout)
        self.write(self.topic("first", 0) + self.THEORY, head=self.HEAD + "courses: [nowhere]\n")
        self.assertIn("'nowhere' is not a public course", self.check().stdout)
        self.edit("notes/t/alpha/first/note.md", "::: {.proof}\n1. Trivial.\n\n2. Done.\n:::\n", "")
        self.write(self.topic("first", 0) + self.THEORY, head=self.HEAD_THEORY)
        self.assertIn(f"{start}: prove: 'thm-widget' has no proof in its note", self.check().stdout)

    def test_theory_order_and_reading(self):
        # a note may be read in both lines and in later stages; the theory line's order is only a warning
        first, second = self.THEORY.split("- title: Gadgets")
        turned = "theory:\n- title: Gadgets" + second + first.replace("theory:\n", "")
        self.write(self.topic("first", 0) + turned, head=self.HEAD_THEORY,
                   more=self.topic("first", 1))
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("theory: t/alpha/second comes before t/alpha/first, which it requires", r.stdout)

    def test_problem_practises_one_of_the_notes_read(self):
        self.write("- read: [t/alpha/first, t/alpha/second]\n  problems: [res-judge-p8]\n")
        self.assertEqual(self.check().returncode, 0, self.check().stdout)

    def test_method_ids_across_paths(self):
        self.write(self.topic("first", 0) + self.THEORY, head=self.HEAD_THEORY)
        folder = self.root / "meta/paths/zoo"
        folder.mkdir()
        (self.root / "meta/paths/zoo.yml").write_text(
            "id: path-zoo\ntitle: Zoo\nstatus: draft\ngoal: Write it up\nstages:\n- {id: start, title: Start}\n",
            encoding="utf-8")
        (folder / "start.yml").write_text(
            "topics:\n- read: [t/alpha/first]\n  code:\n  - {id: widget-check, title: Widget check, block: def-widget}\n",
            encoding="utf-8")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("meta/paths/zoo.yml: method 'widget-check' is also in path-demo", r.stdout)


class TestCourseStages(Repo):
    """Course stages of a path (SPEC §17.17): notes, methods, homework and projects."""

    STAGE = """topics:
- read: [t/alpha/first, t/alpha/second]
  python:
  - {id: widget-check, title: Widget check, block: def-widget}
  - {id: widget-fit, title: Widget fit, block: def-widget}
  code:
  - {id: widget-check, title: Widget check, block: def-widget}
  homework: [res-course-one]
  projects:
  - {id: res-course-game, parts: 3}
  optional: [res-course-extra]
"""

    def setUp(self):
        super().setUp()
        (self.root / "resources/course.yml").write_text(
            "id: res-course\nkind: homework\ntitle: Course\ncourses: [demo]\neditions:\n- id: web\n  current: true\n"
            "legacy_keys:\n  prefix: chw-\n  edition: web\n  pattern: '^chw-(?P<section>\\d+)(?:-q(?P<n>\\d+))?$'\n"
            "  label: CHW {section}\n  problem_label: CHW {section} Q{n}\nnodes:\n"
            "- {id: res-course-one, kind: homework, title: Widgets, at: {web: '1'}}\n"
            "- {id: res-course-extra, kind: homework, title: 'More: extra widgets', at: {web: '2'}, url: 'https://course.example/2'}\n"
            "- {id: res-course-game, kind: project, title: Game <of> widgets, at: {web: '3'}, url: 'https://course.example/p'}\n",
            encoding="utf-8")
        ex = self.root / "notes/t/alpha/first/exercise.md"
        ex.write_text(ex.read_text(encoding="utf-8") + "".join(
            f'\n::: {{.problem #prob-first-hw{k} origin="external" source="chw-1-q{k}"}}\nQuestion {k}.\n:::\n'
            for k in (2, 1)), encoding="utf-8")
        folder = self.root / "meta/paths/demo"
        folder.mkdir(parents=True)
        (self.root / "meta/paths/demo.yml").write_text(
            "id: path-demo\ntitle: Demo\nstatus: draft\ngoal: Write it up\nstages:\n"
            "- {id: start, title: Start, courses: [DEMO, XY1]}\n- {id: more, title: More, courses: [XY2]}\n", encoding="utf-8")
        self.stage = folder / "start.yml"
        self.stage.write_text(self.STAGE, encoding="utf-8")

    def test_stage_page(self):
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertNotIn("problems (8 to 10 expected)", r.stdout)
        page = (generate(self.root) / "paths/demo/start.qmd").read_text()
        self.assertIn('<div class="range">DEMO · XY1</div>', page)
        self.assertIn('<span>DEMO</span><i class="vh">Start</i>', page)          # the row of stages: the first course
        self.assertIn('<span>XY2</span><i class="vh">More</i>', page)
        self.assertIn("<h2>Alpha</h2>", page)                                   # the topic: its first note's branch
        self.assertEqual(re.findall(r'<span class="lab">(Read|In Python|In C\+\+|Homework|Project)</span>', page),
                         ["Read", "In Python", "In C++", "Homework", "Project"])           # the groups, in page order
        self.assertIn('href="../../notes/t/alpha/first.html#def-widget" data-sheet="Widget check">Widget check</a>', page)
        self.assertIn('href="../../notes/t/alpha/first.html#prob-first-hw1" data-sheet="Homework 1">Homework 1</a>', page)
        self.assertIn('href="https://course.example/2" target="_blank" rel="noopener">Homework 2: More</a>', page)
        self.assertIn('<span class="src">optional · DEMO</span>', page)
        self.assertIn('class="mk new opt"', page)
        self.assertIn("Game &lt;of&gt; widgets", page)
        self.assertEqual(page.count("data-part="), 3)
        self.assertIn('data-part="res-course-game:3"', page)
        self.assertIn('"marks":["prob-first-hw1","prob-first-hw2"]', page)     # by question number
        self.assertIn('"marks":["cpp:widget-check"]', page)                    # a method in both languages: two marks
        self.assertLess(page.index('"marks":["py:widget-check"]'), page.index('"marks":["cpp:widget-check"]'))
        self.assertIn('<span class="lab next">Read</span></div><h2>First note</h2>', page)

    def test_mark_names(self):
        marks = json.loads((generate(self.root) / "site-data.json").read_text())["pathMarks"]
        stage = "paths/demo/start.html"
        self.assertEqual(marks, {                                # notes and exercises have their names already
            "py:widget-check": ["Widget check", "In Python", "notes/t/alpha/first.html#def-widget"],
            "py:widget-fit": ["Widget fit", "In Python", "notes/t/alpha/first.html#def-widget"],
            "cpp:widget-check": ["Widget check", "In C++", "notes/t/alpha/first.html#def-widget"],
            **{f"res-course-game:{k}": [f"Game <of> widgets, question {k}", "Project", stage] for k in (1, 2, 3)},
            "res-course-extra": ["Homework 2: More", "Homework", stage]})

    def test_overview(self):
        page = (generate(self.root) / "paths/index.qmd").read_text()
        self.assertIn('<div class="now" data-live="demo" role="region" aria-label="Demo now" style="--fc:', page)
        self.assertIn('<a class="go" href="demo/start.html">Open', page)
        self.assertIn('<a class="stg" href="demo/start.html">', page)
        self.assertIn('"url":"demo/start.html"', page)
        self.assertNotIn("Open course", page)

    def test_move_note(self):
        r = run("move_note.py", self.root, "t/alpha/first", "t/beta/first")
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
        self.assertIn("- read: [t/beta/first, t/alpha/second]", self.stage.read_text())

    def test_errors(self):
        cases = [
            ("read: [t/alpha/first, t/alpha/second]", "read: [t/alpha/second, t/alpha/first]",
             "t/alpha/second comes before t/alpha/first, which it requires"),
            ("t/alpha/second]", "t/alpha/gone]", "'t/alpha/gone' is not a public note"),
            ("t/alpha/second]", "t/alpha/first]", "t/alpha/first is listed twice (start, start)"),
            ("block: def-widget", "block: def-nowhere", "widget-check: block 'def-nowhere' is in no note its topic reads"),
            ("id: widget-check", "id: Widget_check", "method id 'Widget_check' must be"),
            (", title: Widget check", "", "a method needs an id, a title and a block"),
            ("[res-course-one]", "[res-course-game]", "'res-course-game' is not a homework node"),
            ("[res-course-one]", "[res-course-extra]", "res-course-extra: no public exercise cites it"),
            ("[res-course-extra]", "[res-course-one]", "res-course-one: an optional homework needs a url"),
            ("parts: 3", "parts: 0", "a project needs an id and its number of parts"),
            ("id: res-course-game", "id: res-course-one", "'res-course-one' is not a project node"),
            ("  code:", "  hint: x\n  code:", "unknown key 'hint'"),
            ("id: widget-fit", "id: widget-check", "method 'widget-check' is listed twice (start, start)"),
            ("Widget fit, block: def-widget", "Widget fit, block: def-gone",
             "widget-fit: block 'def-gone' is in no note its topic reads"),
        ]
        for old, new, message in cases:
            with self.subTest(message):
                self.stage.write_text(self.STAGE.replace(old, new), encoding="utf-8")
                r = self.check()
                self.assertEqual(r.returncode, 1, r.stdout)
                self.assertIn(f"meta/paths/demo/start.yml: {message}", r.stdout)


class TestStructure(Repo):
    """Text pandoc would swallow or print raw is an error (check.py rule `structure`)."""

    def problems(self, text: str) -> list:
        out = subprocess.run([PY, "-c", "import json, sys, model; print(json.dumps(model.structure_problems(sys.stdin.read())))"],
                             input=text, cwd=BUILD, capture_output=True, text=True, env=dict(os.environ, STUDY_ROOT=str(self.root)))
        return json.loads(out.stdout)

    def test_open_ends(self):
        for text, line, word in (("a\n::: {.proof}\nb", 2, "unclosed :::"), ("a\n:::\n", 2, "closes nothing"), ("```python\nx", 1, "code fence"),
                                 ("a\n\nb <!-- c", 3, "comment"), ("$$x\n", 1, "$$"), ("a\n\ncosts $x and", 3, "odd number of $"),
                                 ("the state $|x\\rangle $ here", 1, "space inside"),
                                 ("a\n``good state'' and", 2, "LaTeX quotes")):
            got = self.problems(text)
            self.assertEqual([p[0] for p in got], [line], text)
            self.assertIn(word, got[0][1])

    def test_correct_text(self):
        self.assertEqual(self.problems("::: {.proof}\n$a\\ $ b `$x` \\$5 and `a\nb$`\n:::\n\n```sh\n:::\necho $x\n```\n$$x$$\n"), [])

    def test_is_a_check(self):
        p = self.root / "notes/t/alpha/first/note.md"
        p.write_text(p.read_text() + "\nThe state $|x\\rangle $ here.\n")
        r = self.check()
        self.assertEqual(r.returncode, 1)
        self.assertIn("space inside $...$", r.stdout)


class TestProjects(Repo):
    """Projects (SPEC §17.13): loader, checks, pages and the "Applied in" group."""

    PRJ = "projects/demo-tool/project.md"

    def assertCheck(self, text: str) -> str:
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn(text, r.stdout)
        return r.stdout

    def test_loader(self):
        out = subprocess.run([PY, "-c", "import model; r = model.Repo(); p = r.projects['prj-demo-tool']; "
                              "print(p.kind, p.stage, p.started, r.entities[p.id].level, p.problems)"],
                             cwd=BUILD, capture_output=True, text=True, env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.stdout.strip(), "course active 2026-01-05 projects []", out.stderr)

    def test_private_store_is_never_read(self):
        priv = self.root / "private/projects/secret-work"
        priv.mkdir(parents=True)
        (priv / "project.md").write_text("---\nid: prj-secret-work\ntitle: Secret\n---\n")
        self.assertEqual(self.check().returncode, 0)
        site = generate(self.root)
        self.assertNotIn("secret", (site / "projects.qmd").read_text().lower())
        self.assertFalse((site / "projects/secret-work").exists())

    def test_bad_schema(self):
        self.edit(self.PRJ, "id: prj-demo-tool", "id: prj-other")
        self.edit(self.PRJ, "kind: course", "kind: homework")
        self.edit(self.PRJ, "stage: active", "stage: active\nowner: me")
        self.edit(self.PRJ, "commit: 0123abc", "commit: latest")
        self.edit(self.PRJ, "started: 2026-01-05", "started: 2026-01-05\nfinished: 2025-12-01")
        out = self.assertCheck("must match the folder name (prj-demo-tool)")
        for text in ("kind 'homework' not in course | personal", "unknown field 'owner'",
                     "commit 'latest' must be a commit sha", "finished 2025-12-01 is before started"):
            self.assertIn(text, out)

    def test_missing_fields(self):
        self.edit(self.PRJ, "status: draft\n", "")
        self.assertCheck("missing field 'status'")

    def test_unknown_course_and_assignment(self):
        self.edit(self.PRJ, "course: demo", "course: nosuch")
        self.edit(self.PRJ, "assignment: res-demo-widgets", "assignment: res-demo")
        out = self.assertCheck("course 'nosuch' is not a course")
        self.assertIn("assignment 'res-demo' must be a resource node, not a resource", out)

    def test_unknown_applies_target_and_wrong_end(self):
        self.edit(self.PRJ, "applies: [t/alpha/first, thm-gadget]", "applies: [t/alpha/nosuch, res-demo]\n  uses: [t/alpha/first]")
        out = self.assertCheck("applies unknown id 't/alpha/nosuch'")
        self.assertIn("applies is only to blocks and notes, not resources ('res-demo')", out)
        self.assertIn("uses is only from blocks and notes, not projects ('prj-demo-tool')", out)

    def test_notes_cannot_apply(self):
        self.edit("notes/t/alpha/second/note.md", '{#thm-gadget .theorem name="Gadget theorem"}',
                  '{#thm-gadget .theorem name="Gadget theorem" applies="thm-widget"}')
        self.assertCheck("applies is only from projects, not blocks ('thm-gadget')")

    def test_public_project_never_points_to_private(self):
        code = ("import model, relations; r = model.Repo(); r.entities['t/alpha/first'].visibility = 'private'; "
                "print([m for _, m in relations.Graph(r).check()])")
        out = subprocess.run([PY, "-c", code], cwd=BUILD, capture_output=True, text=True,
                             env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertIn("public prj-demo-tool applies private 't/alpha/first'", out.stdout, out.stderr)

    def test_broken_reference_in_write_up(self):
        self.edit(self.PRJ, "@thm-gadget", "@thm-nosuch")
        self.assertCheck("broken reference @thm-nosuch")

    def test_pages(self):
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("**Applied in**\n\n- This topic ← [Demo tool](/projects/demo-tool/index.html)", first)
        self.assertNotIn("*applied in*", first)                  # not mixed with "Used by"
        page = (site / "projects/demo-tool/index.qmd").read_text()
        self.assertIn("Assignment: [DEMO 1.1 Widgets](/library/demo.html#res-demo-widgets)", page)
        self.assertIn("Applies: [1.1 First note](/notes/t/alpha/first.html)", page)
        self.assertIn("A tool that puts [Theorem", page)
        self.assertIn("## Active\n\n- [Demo tool](/projects/demo-tool/index.html)", (site / "projects.qmd").read_text())
        self.assertIn("## Projects", (site / "courses/demo.qmd").read_text())


class PaperFixture(Repo):
    """Two paper resources (Jones 2010 <- Smith 2020) and a paper note on Smith."""

    PAP = "papers/smith-2020-gadgets/paper.md"
    NEW = "resources/smith-2020-gadgets.yml"
    OLD = "resources/jones-2010-widgets.yml"
    BODY = ("## Problem\n\nWidgets were slow.\n\n## Key idea\n\nUse @thm-gadget.\n\n## Method\n\nSee above.\n\n"
            "## Results\n\nFaster (Table 1).\n\n## Limitations\n\nNone known.\n\n## Impact\n\nWide.\n")

    def setUp(self):
        super().setUp()
        (self.root / self.NEW).write_text(
            "id: res-smith-2020-gadgets\nkind: paper\ntitle: Gadgets (Smith and Lee, 2020)\nstatus: draft\n"
            "authors: [Ann Smith, Bo Lee]\nyear: 2020\nurl: https://example.org/gadgets\n"
            "builds-on: [res-jones-2010-widgets]\nintroduces: [thm-gadget]\n")
        (self.root / self.OLD).write_text(
            "id: res-jones-2010-widgets\nkind: paper\ntitle: Widgets (Jones, 2010)\nstatus: draft\n"
            "authors: [Cy Jones]\nyear: 2010\nintroduces: [t/alpha/first]\n")
        (self.root / self.PAP).parent.mkdir(parents=True)
        (self.root / self.PAP).write_text("---\nid: pap-smith-2020-gadgets\ntitle: Gadgets\n"
                                          "about: res-smith-2020-gadgets\nstatus: draft\n---\n\n" + self.BODY)



class TestPapers(PaperFixture):
    """Paper notes (SPEC §17.16): loader, checks, introduces and builds-on, pages."""

    def assertCheck(self, text: str) -> str:
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn(text, r.stdout)
        return r.stdout

    def test_loader_and_clean_check(self):
        out = subprocess.run([PY, "-c", "import model; r = model.Repo(); p = r.papers['pap-smith-2020-gadgets']; "
                              "print(p.about, r.entities[p.id].level, p.problems)"],
                             cwd=BUILD, capture_output=True, text=True, env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.stdout.strip(), "res-smith-2020-gadgets papers []", out.stderr)
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("paper note is still draft", r.stdout)

    def test_in_search(self):
        d = json.loads((generate(self.root) / "search" / "papers.json").read_text())
        rows = {r[0]: dict(zip(d["cols"], r)) for r in d["rows"]}
        self.assertEqual(list(rows), ["Widgets (Jones, 2010)", "Gadgets"])        # oldest first; a paper note's title
        self.assertEqual(rows["Gadgets"]["h"], "papers/smith-2020-gadgets/index.html")
        self.assertIn("Ann Smith Bo Lee", rows["Gadgets"]["c"])

    def test_bad_schema(self):
        self.edit(self.PAP, "id: pap-smith-2020-gadgets", "id: pap-other")
        self.edit(self.PAP, "about: res-smith-2020-gadgets", "about: res-jones-2010-widgets\nrating: 5")
        self.edit(self.PAP, "## Results", "## Findings")
        out = self.assertCheck("must match the folder name (pap-smith-2020-gadgets)")
        for text in ("unknown field 'rating'", "must be the resource with the same slug (res-smith-2020-gadgets)",
                     "needs exactly the sections Problem, Key idea, Method, Results, Limitations, Impact"):
            self.assertIn(text, out)

    def test_about_must_be_a_paper(self):
        self.edit(self.NEW, "kind: paper", "kind: book")
        out = self.assertCheck("about 'res-smith-2020-gadgets' must be a resource of kind paper, not 'book'")
        self.assertIn("builds-on is only on resources of kind paper, not 'book'", out)

    def test_about_unknown(self):
        (self.root / self.NEW).unlink()
        self.assertCheck("about unknown resource 'res-smith-2020-gadgets'")

    def test_no_knowledge_blocks(self):
        self.edit(self.PAP, "Wide.\n", "Wide.\n\n::: {#def-gizmo .definition}\nA gizmo.\n:::\n\n"
                                        "::: {.problem}\nWhy?\n:::\n")
        out = self.assertCheck("'def-gizmo': only figures and remarks in a paper note")
        self.assertIn("no problems or solutions in a paper note", out)

    def test_broken_reference(self):
        self.edit(self.PAP, "@thm-gadget", "@thm-nosuch")
        self.assertCheck("broken reference @thm-nosuch")

    def test_builds_on_cycle_and_year(self):
        self.edit(self.OLD, "year: 2010\n", "year: 2030\nbuilds-on: [res-smith-2020-gadgets]\n")
        out = self.assertCheck("builds-on has a cycle")
        self.assertIn("builds-on 'res-jones-2010-widgets' (2030) is later than res-smith-2020-gadgets (2020)", out)

    def test_builds_on_only_between_papers(self):
        self.edit(self.NEW, "builds-on: [res-jones-2010-widgets]", "builds-on: [res-demo]")
        self.assertCheck("builds-on 'res-demo' must be a resource of kind paper, not 'course-notes'")

    def test_introduces_not_on_nodes_or_to_resources(self):
        self.edit("resources/demo.yml", "    title: Basics\n", "    title: Basics\n    introduces: [t/alpha/first]\n")
        out = self.assertCheck("res-demo-basics: introduces goes on the resource, not on a node")
        self.assertIn("introduces is only from resources, not nodes ('res-demo-basics')", out)

    def test_private_store_is_never_read(self):
        priv = self.root / "private/papers/secret-paper"
        priv.mkdir(parents=True)
        (priv / "paper.md").write_text("---\nid: pap-secret-paper\ntitle: Secret\n---\n")
        self.assertEqual(self.check().returncode, 0)
        site = generate(self.root)
        self.assertNotIn("secret", (site / "papers.qmd").read_text().lower())
        self.assertFalse((site / "papers/secret-paper").exists())

    def test_pages(self):
        site = generate(self.root)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("**Introduced in**\n\n- This topic ← [Widgets (Jones, 2010)](/library/jones-2010-widgets.html)", first)
        self.assertNotIn("*introduced in*", first)                 # not mixed with the other relationships
        page = (site / "papers/smith-2020-gadgets/index.qmd").read_text()
        self.assertIn("2020 · Smith, Lee · draft", page)
        self.assertIn("[[Original](https://example.org/gadgets)]{.pr-hlink}", page)
        self.assertIn("Builds-on: [Widgets (Jones, 2010)](/library/jones-2010-widgets.html)", page)
        self.assertIn("Use [Theorem", page)
        self.assertIn("## Lineage", page)
        papers = (site / "papers.qmd").read_text()
        self.assertIn('class="dep-graph"', papers)
        self.assertIn("## Testing\n\n::: {.pp-in}\n\n### Alpha\n\n::: {.pp-grid}", papers)     # the part, then a list per branch
        self.assertIn("[Widgets (Jones, 2010)](/library/jones-2010-widgets.html){.pp-title}", papers)
        self.assertIn("[Gadgets](/papers/smith-2020-gadgets/index.html){.pp-title}", papers)
        self.assertIn("[2020]{.pp-year} [Smith, Lee]{.pp-who}", papers)
        self.assertIn("[Write-up (draft)]{.pp-tag .pp-note}", papers)
        self.assertNotIn("<a ", papers.split("```{=html}")[-1].split("```")[0].split("<svg")[1] if "<svg" in papers else "")
        lib = (site / "library/smith-2020-gadgets.qmd").read_text()
        self.assertIn("Gadgets](/papers/smith-2020-gadgets/index.html){.rn-chip title=\"Paper note\"}", lib)
        self.assertIn('Gadgets (Smith and Lee, 2020)](/papers/smith-2020-gadgets/index.html){.rn-chip title="Built on by"}', (site / "library/jones-2010-widgets.qmd").read_text())
        (self.root / self.OLD.replace("resources/", "papers/").replace(".yml", "")).mkdir()
        (self.root / "papers/jones-2010-widgets/paper.md").write_text(
            "---\nid: pap-jones-2010-widgets\ntitle: Widgets\nabout: res-jones-2010-widgets\nstatus: reviewed\n---\n\n"
            + self.BODY.replace("Wide.", "Led to @pap-smith-2020-gadgets."))
        self.assertEqual(self.check().returncode, 0)
        later = (generate(self.root) / "papers/jones-2010-widgets/index.qmd").read_text()
        self.assertIn("Led to [Gadgets](/papers/smith-2020-gadgets/index.html).", later)


class TestPaperReader(PaperFixture):
    """The paper reader (SPEC §17.16.11): originals, node positions, Reading guide, checks, pages."""

    RES = ("id: res-smith-2020-gadgets\nkind: paper\ntitle: Gadgets (Smith and Lee, 2020)\nstatus: draft\n"
           "authors: [Ann Smith, Bo Lee]\nyear: 2020\nurl: https://example.org/gadgets\n"
           "builds-on: [res-jones-2010-widgets]\nintroduces: [thm-gadget]\n"
           "editions:\n- id: arxiv-v1\n  current: true\n  html: https://arxiv.org/html/2001.00001v1\n"
           "  pdf: https://arxiv.org/pdf/2001.00001v1\n"
           "nodes:\n- id: res-smith-2020-gadgets-setting\n  title: Setting\n  at: {arxiv-v1: '1'}\n"
           "- id: res-smith-2020-gadgets-main-result\n  title: Main result\n  at: {arxiv-v1: '2'}\n"
           "  covers: [thm-gadget]\n  nodes:\n  - id: res-smith-2020-gadgets-proof\n    title: Proof\n"
           "    at: {arxiv-v1: '2.1'}\n    reader: {arxiv-v1: {pages: '3-4'}}\n"
           "- id: res-smith-2020-gadgets-extra\n  title: Extra\n  at: {arxiv-v1: 'A'}\n")
    GUIDE = "\n## Reading guide\n\n### @res-smith-2020-gadgets-main-result\n\nRead the statement before the proof.\n"

    def setUp(self):
        super().setUp()
        (self.root / self.NEW).write_text(self.RES)
        with open(self.root / self.PAP, "a") as f:
            f.write(self.GUIDE)

    def assertCheck(self, text: str, code: int = 1) -> str:
        r = self.check()
        self.assertEqual(r.returncode, code, r.stdout)
        self.assertIn(text, r.stdout)
        return r.stdout

    def test_anchor_rule(self):
        out = subprocess.run([PY, "-c", "import reader; print([reader.anchor(x) for x in "
                              "['3', '3.1', '3.1.2', 'A', 'B', 'A.2']])"], cwd=BUILD, capture_output=True, text=True)
        self.assertEqual(out.stdout.strip(), "['S3', 'S3.SS1', 'S3.SS1.SSS2', 'A1', 'A2', 'A1.SS2']", out.stderr)

    def test_clean_check(self):
        out = self.assertCheck("papers: 1, 1 with a reader", code=0)
        self.assertNotIn("a section may be missing", out)

    def test_errors(self):
        self.edit(self.NEW, "  html: https://arxiv.org/html/2001.00001v1\n", "")
        self.edit(self.NEW, "pdf: https://arxiv.org/pdf/2001.00001v1", "pdf: http://example.org/x.pdf")
        self.edit(self.NEW, "pages: '3-4'", "pages: '5-3'")
        self.edit(self.NEW, "  title: Extra\n", "  title: Extra\n  reader: {v9: {pages: '9'}}\n")
        self.edit(self.PAP, "### @res-smith-2020-gadgets-main-result", "### @res-jones-2010-widgets")
        out = self.assertCheck("edition arxiv-v1: pdf 'http://example.org/x.pdf' must be https on a host in meta/reader-hosts.yml")
        for text in ("res-smith-2020-gadgets-setting: pages are required, the edition arxiv-v1 has only a pdf",
                     "res-smith-2020-gadgets-proof: pages '5-3' must be a page or a range a-b with 1 <= a <= b",
                     "res-smith-2020-gadgets-extra: reader names unknown edition 'v9'",
                     "Reading guide: '@res-jones-2010-widgets' is not a node of res-smith-2020-gadgets"):
            self.assertIn(text, out)

    def test_guide_order_and_missing_section(self):
        self.edit(self.PAP, "Read the statement before the proof.\n",
                  "Read the statement before the proof.\n\n### @res-smith-2020-gadgets-setting\n\nShort.\n")
        self.edit(self.NEW, "at: {arxiv-v1: '2'}", "at: {arxiv-v1: '3'}")
        out = self.assertCheck("Reading guide: '@res-smith-2020-gadgets-setting' is out of node order")
        self.assertIn("after section 1 comes 3; a section may be missing", out)

    def test_pages(self):
        site = generate(self.root)
        page = (site / "papers/smith-2020-gadgets/index.qmd").read_text()
        data = json.loads(page.split('id="paper-reader-data">')[1].split("</script>")[0])
        self.assertEqual((data["kind"], data["url"], data["source"]),
                         ("html", "https://arxiv.org/html/2001.00001v1", "arXiv, version 1"))
        self.assertEqual([(n["num"], n["anchor"], [c["anchor"] for c in n["children"]]) for n in data["nodes"]],
                         [("1", "S1", []), ("2", "S2", ["S2.SS1"]), ("A", "A1", [])])
        self.assertEqual(data["nodes"][1]["children"][0]["pages"], [3, 4])
        summary = page.split('::: {.pr-pane data-tab="summary"}')[1].split("::: {.pr-layers}")[0]
        self.assertNotIn("Reading guide", summary)               # the guide goes beside its section
        layer = page.split('::: {.pr-layer data-node="res-smith-2020-gadgets-main-result"}')[1].split("::: {.pr-layer")[0]
        self.assertIn("Read the statement before the proof.", layer)
        self.assertIn("**Introduces**", layer)
        self.assertIn('data-kind="result" data-item="t/alpha/second"', page)
        self.assertNotIn('data-node="res-smith-2020-gadgets-setting"', page)   # nothing to say there
        lib = (site / "library/smith-2020-gadgets.qmd").read_text()
        self.assertIn("Paper](/papers/smith-2020-gadgets/index.html){.rn-chip title=\"Full text and sections\"}", lib)
        papers = (site / "papers.qmd").read_text()
        self.assertIn("[Full text]{.pp-tag .pp-full}", papers)

    def test_layout(self):
        """Item 10: full width, note links per node (whole notes by title), short header links,
        relationships in the Summary tab."""
        self.edit(self.NEW, "  title: Setting\n", "  title: Setting\n  covers: [t/alpha/first]\n")
        site = generate(self.root)
        page = (site / "papers/smith-2020-gadgets/index.qmd").read_text()
        front = page.split("---")[1]
        self.assertIn("page-layout: full", front)
        self.assertIn("toc: false", front)
        self.assertNotIn("@t/alpha/first", page)
        setting = page.split('::: {.pr-layer data-node="res-smith-2020-gadgets-setting"}')[1].split("\n:::\n\n:::")[0]
        self.assertIn("(/notes/t/alpha/first.html)]{.pr-chip}", setting)
        self.assertNotIn("**Covers**", setting)                  # a whole note is only in the row
        main = page.split('::: {.pr-layer data-node="res-smith-2020-gadgets-main-result"}')[1]
        self.assertIn("::: {.pr-chips}", main.split("::: {.pr-guide}")[0])
        self.assertIn("#thm-gadget)]{.pr-chip .pr-intro}", main)
        header = page.split("```{=html}")[0]
        self.assertIn("[[Library](/library/smith-2020-gadgets.html)]{.pr-hlink}", header)
        self.assertNotIn("Builds on", header)
        summary = page.split('::: {.pr-pane data-tab="summary"}')[1]
        self.assertIn("Builds-on: ", summary.split("## ")[0])

    def test_reader_without_paper_note(self):
        self.edit(self.OLD, "year: 2010\n", "year: 2010\neditions:\n- id: arxiv-v2\n  current: true\n"
                                              "  html: https://arxiv.org/html/1001.00001v2\n")
        site = generate(self.root)
        page = (site / "papers/jones-2010-widgets/index.qmd").read_text()
        self.assertIn("no write-up yet", page)
        self.assertIn('id="paper-reader-data"', page)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("- This topic ← [Widgets (Jones, 2010)](/papers/jones-2010-widgets/index.html)", first)


class TestReadingCourses(PaperFixture):
    """Reading courses (SPEC §17.16.10): paper points, derived scope, checks, pages."""

    COURSE = "meta/courses/read.yml"
    COURSE_YML = ("id: read\nkind: reading\ncode: READ\nname: Gadget papers\nstatus: draft\nexclude: []\nchapters:\n"
            "  - num: 1\n    title: Origins\n    points:\n"
            "      - id: \"1.1\"\n        paper: res-jones-2010-widgets\n"
            "      - id: \"1.2\"\n        paper: res-smith-2020-gadgets\n"
            "  - num: 2\n    title: Background\n    points:\n"
            "      - id: \"2.1\"\n        title: Later topics\n        covers: [t/beta/third]\n")

    def setUp(self):
        super().setUp()
        (self.root / self.COURSE).write_text(self.COURSE_YML)

    def model(self, expr: str) -> str:
        out = subprocess.run([PY, "-c", "import model; r = model.Repo(); c = next(c for c in r.courses if c.id == 'read'); "
                              f"print({expr})"], cwd=BUILD, capture_output=True, text=True,
                             env=dict(os.environ, STUDY_ROOT=str(self.root)))
        self.assertEqual(out.stderr, "")
        return out.stdout.strip()

    def assertCheck(self, text: str, code: int = 1) -> str:
        r = self.check()
        self.assertEqual(r.returncode, code, r.stdout)
        self.assertIn(text, r.stdout)
        return r.stdout

    def test_derived_scope_titles_and_field(self):
        self.assertEqual(self.model("[(p.id, p.title, p.covers) for p in c.points]"),
                         "[('1.1', 'Widgets (Jones, 2010)', ['t/alpha/first']), ('1.2', 'Gadgets', ['thm-gadget']), "
                         "('2.1', 'Later topics', ['t/beta/third'])]")
        self.assertEqual(self.model("sorted(c.whole), sorted(c.parts), c.field, r.field_order()[-1]"),
                         "['t/alpha/first', 't/beta/third'] ['thm-gadget'] Reading courses Reading courses")
        r = self.check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertNotIn("meta/courses/read.yml", r.stdout)

    def test_errors(self):
        self.edit("meta/courses/demo.yml", 'title: "First things"\n', 'title: "First things"\n        paper: res-jones-2010-widgets\n')
        self.edit(self.COURSE, "paper: res-smith-2020-gadgets", "paper: res-jones-2010-widgets")
        self.edit(self.COURSE, "        covers: [t/beta/third]\n", "")
        self.edit(self.COURSE, "  - num: 2\n", "      - id: \"1.3\"\n        paper: res-nosuch\n"
                                                  "      - id: \"1.4\"\n        paper: res-demo\n  - num: 2\n")
        out = self.assertCheck("point 1.1: paper is only allowed in a course of kind: reading")
        for text in ("point 1.2: paper 'res-jones-2010-widgets' is already placed at point 1.1",
                     "point 2.1 has neither paper nor covers", "point 1.3: unknown paper 'res-nosuch'",
                     "point 1.4: 'res-demo' is not a resource of kind paper ('course-notes')"):
            self.assertIn(text, out)

    def test_warnings(self):
        self.edit(self.COURSE, "paper: res-jones-2010-widgets", "paper: TMP")
        self.edit(self.COURSE, "paper: res-smith-2020-gadgets", "paper: res-jones-2010-widgets")
        self.edit(self.COURSE, "paper: TMP", "paper: res-smith-2020-gadgets")
        self.edit(self.OLD, "introduces: [t/alpha/first]\n", "")
        out = self.assertCheck("point 1.1: 'res-smith-2020-gadgets' builds on 'res-jones-2010-widgets', "
                               "which comes later (point 1.2)", code=0)
        self.assertIn("point 1.2: paper 'res-jones-2010-widgets' introduces and covers nothing", out)

    def test_pages(self):
        site = generate(self.root)
        page = (site / "courses/read.qmd").read_text()
        self.assertIn('data-course="read"', page)
        self.assertIn('class="dep-graph"', page)                       # lineage of the course's papers
        self.assertIn("- **Reading 1.1** [Widgets (Jones, 2010)](/library/jones-2010-widgets.html) "
                      "[2010 · Jones · no write-up yet]{.toc-desc}", page)
        self.assertIn("- **Reading 1.2** [Gadgets](/papers/smith-2020-gadgets/index.html) "
                      "[2020 · Smith, Lee · draft]{.toc-desc}\n\n    Use [Theorem", page)
        self.assertIn("- **2.1** Later topics\n    - [", page)
        ch1 = (site / "courses/read/chapter-1.qmd").read_text()
        self.assertIn("## Reading 1.1 · Widgets (Jones, 2010)\n\n[2010 · Jones · no write-up yet]{.note-meta}", ch1)
        self.assertIn("Paper note: [Gadgets](/papers/smith-2020-gadgets/index.html)", ch1)
        self.assertIn("**Introduces**", ch1)
        self.assertIn('data-kind="result" data-item="t/alpha/second"', ch1)
        self.assertIn("Built on by: [Gadgets (Smith and Lee, 2020)](/papers/smith-2020-gadgets/index.html) (Reading 1.2)", ch1)
        self.assertNotIn("**Before you read**", ch1)                  # first is read at 1.1
        data = json.loads((site / "site-data.json").read_text())
        self.assertEqual(data["fields"][-1], "Reading courses")
        self.assertIn("## Reading courses", (site / "courses/index.qmd").read_text())

    def test_before_you_read(self):
        self.edit(self.COURSE, "      - id: \"1.1\"\n        paper: res-jones-2010-widgets\n", "")
        ch1 = (generate(self.root) / "courses/read/chapter-1.qmd").read_text()
        self.assertIn("**Before you read**\n\n- [", ch1)
        self.assertIn("](/notes/t/alpha/first.html)", ch1.split("**Before you read**")[1].split("**Introduces**")[0])

    def test_public_course_never_names_a_private_paper(self):
        for rel, text in PRIVATE_FILES.items():
            p = self.root / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")
        self.edit(self.COURSE, "paper: res-smith-2020-gadgets", "paper: res-tbook")
        r = run("check.py", self.root, private=True)
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("public course points to private 'res-tbook'", r.stdout)


class TestYear(Repo):
    """The Year facet (SPEC §17.15.7): a problem's year comes from its source node,
    the nearest ancestor with one, or the resource."""

    def test_year_on_problem_groups(self):
        self.edit("resources/demo.yml", "status: draft\n", "status: draft\nyear: 2020\n")
        self.edit("resources/demo.yml", "title: Basics exercises\n", "title: Basics exercises\n        year: 2025-26\n")
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text()
        self.assertIn('data-item="prob-first-01" data-level="medium" data-kind="written" '
                      'data-source="res-demo" data-source-label="Demo course notes" data-year="2020"', page)
        self.assertIn('data-source-label="Demo course notes" data-year="2025-26"', page)   # the coding exercise's node
        self.assertEqual(self.check().returncode, 0)

    def test_no_year_no_attribute(self):
        page = (generate(self.root) / "notes/t/alpha/first.qmd").read_text()
        self.assertNotIn("data-year", page)

    def test_bad_year(self):
        self.edit("resources/demo.yml", "status: draft\n", "status: draft\nyear: last year\n")
        r = self.check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn("year must be like 2024 or 2025-26", r.stdout)


PRIVATE_FILES = {
    "private/meta/taxonomy.yml": """parts:
  - title: Tutoring
    branches:
      - id: p/gamma
        title: Gamma
        desc: A private branch
        notes:
          - fourth
""",
    "private/notes/p/gamma/fourth/note.md": """---
title: Fourth note
sources: []
requires: [t/alpha/first]
status: draft
---

::: {#def-fourth .definition name="Private widget"}
Builds on @def-widget.
:::
""",
    "private/meta/courses/tut.yml": """id: tut
code: TUT1
name: "Tutoring course"
outline_from: "fixture"
status: draft
field: Tutoring
chapters:
  - num: 1
    title: "Only"
    points:
      - id: "1.1"
        title: "Private and public"
        covers: [t/alpha/first, p/gamma/fourth]
""",
    "private/resources/tbook.yml": """id: res-tbook
kind: book
title: Tutoring textbook
status: draft
courses: [tut]
editions:
  - id: "2024"
    current: true
nodes:
  - id: res-tbook-basics
    kind: chapter
    title: Basics
    at: {"2024": "1"}
    nodes:
      - id: res-tbook-widgets-ex
        kind: exercises
        title: Widget exercises
        at: {"2024": "1.1"}
      - id: res-tbook-review
        kind: review
        title: Review
        at: {"2024": "1.R"}
""",
    "private/meta/problem-types.yml": """- id: pt-count-widgets
  title: Count widgets
  title_zh: 数小部件
  note: t/alpha/first
""",
    "private/bank/tbook-widgets-ex/bank.md": """::: {.problem #prob-tb-1 origin="external" source="res-tbook-widgets-ex" practises="t/alpha/first" type="pt-count-widgets"}
How many widgets are there?
:::

::: {.problem #prob-tb-2 origin="external" source="res-tbook-widgets-ex" practises="p/gamma/fourth"}
Build a private widget.
:::
""",
    "private/bank/tbook-widgets-ex/solution.md": """::: {.solution for="prob-tb-1" status="draft"}
1. Count them.
:::
""",
    "private/bank/tbook-review/bank.md": """::: {.problem #prob-tb-r1 origin="external" source="res-tbook-review" practises="t/alpha/first"}
Review the widgets.
:::
""",
}


class TestPrivate(Repo):
    """The private store (SPEC §17.14): read only with STUDY_PRIVATE=1."""

    def setUp(self):
        super().setUp()
        for rel, text in PRIVATE_FILES.items():
            p = self.root / rel
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(text, encoding="utf-8")

    def private_check(self) -> subprocess.CompletedProcess:
        return run("check.py", self.root, private=True)

    def assertPrivateError(self, text: str):
        r = self.private_check()
        self.assertEqual(r.returncode, 1, r.stdout)
        self.assertIn(text, r.stdout)

    def test_public_output_ignores_private_store(self):
        out = self.tmp / "out"
        copy_generated(generate(self.root), out)
        self.assertEqual(diff_dirs(EXPECTED, out), [], "a public build read private/")
        self.assertEqual(self.check().returncode, 0)

    def test_private_check_is_clean(self):
        r = self.private_check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("private store: 1 notes, 1 courses, 1 resources", r.stdout)
        self.assertIn("question bank: 2 folders, 3 problems, 1 problem types", r.stdout)

    def test_private_site(self):
        site = generate(self.root, private=True)
        self.assertTrue((site / "notes/p/gamma/fourth.qmd").exists())
        data = json.loads((site / "site-data.json").read_text())
        self.assertIn({"id": "tut", "field": "Tutoring"},
                      [{"id": c["id"], "field": c["field"]} for c in data["courses"]])
        self.assertEqual(data["fields"][-1], "Tutoring")

    def test_missing_store_warns(self):
        shutil.rmtree(self.root / "private")
        r = self.private_check()
        self.assertEqual(r.returncode, 0, r.stdout)
        self.assertIn("private/ is missing", r.stdout)

    def test_public_reference_to_private(self):
        self.edit("notes/t/alpha/second/note.md", "@def-widget", "@def-fourth")
        self.assertPrivateError("public page references private 'def-fourth'")

    def test_public_requires_private(self):
        self.edit("notes/t/beta/third/note.md", "requires: [t/alpha/first]",
                  "requires: [t/alpha/first, p/gamma/fourth]")
        self.assertPrivateError("public note requires private 'p/gamma/fourth'")

    def test_public_course_covers_private(self):
        self.edit("meta/courses/demo.yml", "covers: [def-third]", "covers: [def-third, def-fourth]")
        self.assertPrivateError("public course points to private 'def-fourth'")

    def test_private_note_in_public_branch(self):
        (self.root / "private/notes/t/beta").mkdir(parents=True)
        (self.root / "private/notes/p/gamma/fourth").rename(self.root / "private/notes/t/beta/fifth")
        self.assertPrivateError("a private note must be in a branch of private/meta/taxonomy.yml")

    def test_private_id_clash(self):
        self.edit("private/notes/p/gamma/fourth/note.md", "#def-fourth", "#def-widget")
        self.assertPrivateError("duplicate id 'def-widget'")

    def test_bank_pages(self):
        site = generate(self.root, private=True)
        bank = (site / "courses/tut/bank-1.qmd").read_text()
        self.assertLess(bank.index("## Tutoring textbook 1.1 Widget exercises"), bank.index("## Tutoring textbook 1.R Review"))
        self.assertIn('data-ptype="pt-count-widgets" data-ptype-label="数小部件 (Count widgets)" data-set="exercises" '
                      'data-topics="t/alpha/first" data-topic-labels="1.1 First note"', bank)
        self.assertIn('data-set="review"', bank)
        self.assertIn(".sol-draft", bank)
        self.assertIn("[Exercise 1]{.problem-title}", bank)
        first = (site / "notes/t/alpha/first.qmd").read_text()
        self.assertIn("[题库]{.nm-label} [TUT1 Ch 1: 2](/courses/tut/bank-1.html?topic=t/alpha/first){.nm-note}", first)
        self.assertNotIn("prob-tb-1", first)                 # never among a note's exercises
        self.assertNotIn("practised in", first)
        self.assertIn("[题库 (3)](/courses/tut/bank-1.html){.toc-sum}", (site / "courses/tut.qmd").read_text())

    def test_public_build_has_no_bank(self):
        site = generate(self.root)
        self.assertFalse((site / "courses/tut").exists())
        self.assertNotIn("题库", (site / "notes/t/alpha/first.qmd").read_text())

    def test_bank_problem_needs_practises(self):
        self.edit("private/bank/tbook-review/bank.md", ' practises="t/alpha/first"', "")
        self.assertPrivateError("a bank problem needs practises")

    def test_bank_unknown_type(self):
        self.edit("private/bank/tbook-review/bank.md", 'practises="t/alpha/first"',
                  'practises="t/alpha/first" type="pt-nothing"')
        self.assertPrivateError("unknown problem type 'pt-nothing'")

    def test_bank_type_note_not_practised(self):
        self.edit("private/bank/tbook-widgets-ex/bank.md", 'practises="p/gamma/fourth"',
                  'practises="p/gamma/fourth" type="pt-count-widgets"')
        self.assertPrivateError("type pt-count-widgets belongs to t/alpha/first, which is not in practises")

    def test_bank_folder_must_be_a_node(self):
        (self.root / "private/bank/tbook-review").rename(self.root / "private/bank/tbook-nothing")
        self.assertPrivateError("'res-tbook-nothing' is none")

    def test_bank_source_outside_folder_node(self):
        self.edit("private/bank/tbook-review/bank.md", 'source="res-tbook-review"', 'source="res-tbook-widgets-ex"')
        self.assertPrivateError("is not inside res-tbook-review")

    def test_bank_practises_unknown_note(self):
        self.edit("private/bank/tbook-review/bank.md", 'practises="t/alpha/first"', 'practises="t/alpha/gone"')
        self.assertPrivateError("practises unknown id 't/alpha/gone'")

    def test_problem_type_unknown_note(self):
        self.edit("private/meta/problem-types.yml", "note: t/alpha/first", "note: t/alpha/gone")
        self.assertPrivateError("pt-count-widgets: unknown note 't/alpha/gone'")

    def test_public_problem_with_type(self):
        self.edit("notes/t/alpha/first/exercise.md", 'source="demo-1.1-q2"', 'source="demo-1.1-q2" type="pt-count-widgets"')
        self.assertPrivateError("problem types are private")

    def test_course_field_must_be_text(self):
        self.edit("private/meta/courses/tut.yml", "field: Tutoring", "field: [Tutoring]")
        self.assertPrivateError("field must be a non-empty text")


class PrintAssets(unittest.TestCase):
    """The print rules, script and fonts reach the pages (SPEC §15.1)."""

    def test_bundle(self):
        sys.path.insert(0, str(BUILD))
        import make_site
        site = Path(tempfile.mkdtemp(prefix="study-print-"))
        self.addCleanup(shutil.rmtree, site, ignore_errors=True)
        shutil.copytree(BUILD.parent / "site" / "_assets", site / "_assets")
        before, make_site.SITE = make_site.SITE, site
        self.addCleanup(setattr, make_site, "SITE", before)
        make_site.bundle_assets()
        bundle = site / "bundle"
        paper, screen = ((bundle / f).read_text(encoding="utf-8") for f in ("print.css", "site.css"))
        self.assertIn(".print-page", paper)
        self.assertNotIn(".print-page", screen)
        body = (site / "_bundle-body.html").read_text(encoding="utf-8")
        self.assertLess(body.index("bundle/print.js"), body.index("bundle/print.css"))
        fonts = re.findall(r'url\("(study-cm-[\w-]+\.woff)"\)', screen)
        self.assertEqual(len(fonts), 5)
        for f in fonts:
            self.assertTrue((bundle / f).is_file(), f)


if __name__ == "__main__":
    if "--update" in sys.argv:
        update_expected()
    else:
        unittest.main(verbosity=2)
