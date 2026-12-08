---
title: "Formatting, Linting and Continuous Integration"
sources: [missing26-9, missing20-8, missing20-7]
requires: [cs/build-and-release/testing-and-coverage, cs/version-control/remotes]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 9 "Code quality", 2020 Lectures 7 and 8: formatters, linters, git hooks, continuous integration); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-formatter to cpt-formatter, def-linter to cpt-linter, def-pre-commit-hook to cmd-pre-commit, def-continuous-integration to cpt-continuous-integration, exm-ci-matrix to pit-ci-matrix-size. The session ses-lint-demo is real output of Ruff 0.12 on macOS; a CI server and the pre-commit tool were not available, so they are described only. -->

Many mistakes and most style disagreements can be caught by a program rather than by a reviewer. The tools that do so are cheap only if they run automatically, on every commit and every push, without anyone having to remember them.

## Concepts

::: {#cpt-formatter .concept name="Formatter"}

A *formatter* (Black or Ruff for Python, `gofmt`, `rustfmt`, Prettier) rewrites source code into one canonical layout, changing only whitespace, line breaks, quotes and similar, never the meaning. Run with a *check-only* flag (`ruff format --check`) it changes nothing and fails if any file is not already formatted. With a formatter the layout of the code stops being a matter of taste: everyone's code looks the same, and diffs show only real changes (@cpt-commit-message).

:::

::: {#cpt-linter .concept name="Linter and static analysis"}

A *linter* (Ruff, ESLint, ShellCheck, `clippy`) reads code without running it and reports likely mistakes and bad patterns: unused variables and imports, undefined names, comparisons that are always true, an unquoted shell variable (@cpt-quoting). *Type checkers* (mypy, `tsc`) check that values are used consistently with their declared types. Tools such as `semgrep` let a project write its own rules as code patterns, for instance to forbid a dangerous function.

:::

::: {#cpt-continuous-integration .concept name="Continuous integration"}

*Continuous integration* (CI) runs a project's checks on a server every time code is pushed or a pull request is opened. A configuration file in the repository (for GitHub Actions, `.github/workflows/*.yml`) lists *jobs*; each job starts a fresh machine, checks out the code, installs the dependencies and runs commands, and the change is marked as failing if any command fails. A *matrix* runs the same job once for every combination of listed parameters, for example every pair of operating system and Python version.

:::

::: {#fig-formatting-linting-and-ci-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (edit) at (0,0) {edit};
\node[box] (hook) at (2.4,0) {pre-commit hook};
\node[box] (commit) at (5,0) {commit};
\node[box] (push) at (7,0) {push};
\node[hl box] (ci) at (9.4,0) {CI jobs};
\node[box] (merge) at (9.4,-1.5) {merge, deploy};
\draw[->] (edit) -- (hook); \draw[->] (hook) -- node[tick, above] {pass} (commit);
\draw[->] (commit) -- (push); \draw[->] (push) -- (ci);
\draw[->] (ci) -- node[tick, right] {all pass} (merge);
\draw[->, emph] (hook) to[bend left=40] node[tick, below] {fail} (edit);
\draw[->, emph] (ci) to[bend right=25] node[tick, above] {fail} (edit);
\end{tikzpicture}
\end{center}
```

Checks run twice: locally before a commit, quickly, and on the CI server after a push, fully; a failure at either point sends the change back to editing

:::


The CI job and the hook should run the same commands, the formatter in check-only mode, the linters and the test suite (@sec-cs-build-and-release-testing-and-coverage), so that whatever passes locally passes on the server. A *command runner* such as `make` (@cmd-make) or `just` gives each of these commands a short name (`make lint`, `make test`), used by people and CI alike. *Continuous deployment* extends the pipeline: once every check on the main branch passes, the new version is built (@sec-cs-build-and-release-packaging-and-containers) and released automatically.

## Commands

::: {#cmd-ruff .command name="ruff"}

`ruff format [--check] <file>...` formats Python files (@cpt-formatter); `ruff check [--fix] <file>...` lints them (@cpt-linter). Both exit with a nonzero status when they find something, which is what a hook or a CI job tests (@cpt-exit-status).

`format --check`
: change nothing; fail if a file would be reformatted

`check --fix`
: apply the fixes the linter is sure about

:::

::: {#cmd-pre-commit .command name="pre-commit"}

A *git hook* is a script in `.git/hooks/` that git runs at a fixed point of a command; the `pre-commit` hook runs before a commit is recorded, and if it exits with a nonzero status the commit is refused. The `pre-commit` tool manages such hooks from a file `.pre-commit-config.yaml` in the repository, so the formatter and linters run on the files being committed.

`pre-commit install`
: install the hook into the clone

`pre-commit run --all-files`
: run all configured checks on every file now

:::

## Walkthrough

::: {#ses-lint-demo .session name="Checking and fixing a messy file"}

The file `messy.py` has two unused imports, an unused variable and untidy spacing. The formatter and the linter report in different ways and both fail with status 1 (@cpt-formatter, @cpt-linter):

```
$ cat messy.py
import os
import sys

def f( x ):
    y = 1
    return {"a":x}
$ ruff format --check messy.py; echo "status $?"
Would reformat: messy.py
1 file would be reformatted
status 1
$ ruff check messy.py; echo "status $?"
messy.py:1:8: F401 [*] `os` imported but unused
  |
1 | import os
  |        ^^ F401
2 | import sys
  |
  = help: Remove unused import: `os`

messy.py:2:8: F401 [*] `sys` imported but unused
  |
1 | import os
2 | import sys
  |        ^^^ F401
3 |
4 | def f( x ):
  |
  = help: Remove unused import: `sys`

messy.py:5:5: F841 Local variable `y` is assigned to but never used
  |
4 | def f( x ):
5 |     y = 1
  |     ^ F841
6 |     return {"a":x}
  |
  = help: Remove assignment to unused variable `y`

Found 3 errors.
[*] 2 fixable with the `--fix` option (1 hidden fix can be enabled with the `--unsafe-fixes` option).
status 1
$ ruff format messy.py; cat messy.py
1 file reformatted
import os
import sys


def f(x):
    y = 1
    return {"a": x}
$ ruff format --check messy.py; echo "status $?"
1 file already formatted
status 0
$ ruff check --fix messy.py; echo "status $?"
messy.py:4:5: F841 Local variable `y` is assigned to but never used
  |
3 | def f(x):
4 |     y = 1
  |     ^ F841
5 |     return {"a": x}
  |
  = help: Remove assignment to unused variable `y`

Found 3 errors (2 fixed, 1 remaining).
No fixes available (1 hidden fix can be enabled with the `--unsafe-fixes` option).
status 1
```

`ruff format` repaired the layout and a second check passed with status 0. `ruff check --fix` removed the two unused imports it could fix safely and left the unused variable `y`, because removing an assignment may drop a side effect; the status stays 1 until the variable is dealt with by hand.

:::

## Pitfalls

::: {#pit-ci-matrix-size .pitfall name="The size of a CI matrix"}

A matrix over three operating systems and three Python versions runs $3 \cdot 3 = 9$ jobs; adding one Python version makes it $3 \cdot 4 = 12$. The cost grows as the product of the list lengths, which is why matrices often exclude rare combinations.

:::

::: {#pit-hook-different-from-ci .pitfall name="Hook and CI running different checks"}

If the hook formats but CI lints, a commit passes locally and fails on the server. Put the commands in one place (`make check`) and call it from both.

:::

::: {#pit-skip-hook .pitfall name="Skipping the hook"}

`git commit --no-verify` bypasses the hook. CI is the check that cannot be skipped.

:::

::: {.callout-note collapse="true" title="Optional: a minimal GitHub Actions workflow"}

A file `.github/workflows/ci.yml` with `on: [push, pull_request]` and one job whose steps are `actions/checkout`, an installation of the dependencies, `ruff check .` and `pytest` already gives each push a green or red mark.

:::
