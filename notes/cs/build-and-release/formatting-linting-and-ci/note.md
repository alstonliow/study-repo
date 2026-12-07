---
title: "Formatting, Linting and Continuous Integration"
sources: [missing26-9, missing20-8, missing20-7]
requires: [cs/build-and-release/testing-and-coverage, cs/version-control/remotes]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 9 "Code Quality" (formatters, linters, semgrep, pre-commit hooks, continuous integration, command runners) and the 2020 Lectures 7 and 8 for continuous integration and git hooks; in our own wording. -->

Many mistakes and most style disagreements can be caught by a program rather than by a reviewer. The tools that do so are cheap only if they run automatically, on every commit and every push, without anyone having to remember them.

::: {#def-formatter .definition name="Formatter"}

A *formatter* (Black or Ruff for Python, `gofmt`, `rustfmt`, Prettier) rewrites source code into one canonical layout, changing only whitespace, line breaks, quotes and similar, never the meaning. Run with a *check-only* flag (`ruff format --check`) it changes nothing and fails if any file is not already formatted.

:::

With a formatter the layout of the code stops being a matter of taste: everyone's code looks the same, and diffs show only real changes (@def-commit-message).

::: {#def-linter .definition name="Linter and static analysis"}

A *linter* (Ruff, ESLint, ShellCheck, `clippy`) reads code without running it and reports likely mistakes and bad patterns: unused variables and imports, undefined names, comparisons that are always true, an unquoted shell variable (@def-quoting). *Type checkers* (mypy, `tsc`) check that values are used consistently with their declared types. Tools such as `semgrep` let a project write its own rules as code patterns, for instance to forbid a dangerous function.

:::

::: {#def-pre-commit-hook .definition name="Git hooks and pre-commit"}

A *git hook* is a script in `.git/hooks/` that git runs at a fixed point of a command; the `pre-commit` hook runs before a commit is recorded, and if it exits with a nonzero status the commit is refused. The `pre-commit` tool manages such hooks from a file `.pre-commit-config.yaml` in the repository, so the formatter and linters run on the files being committed.

:::

::: {#def-continuous-integration .definition name="Continuous integration"}

*Continuous integration* (CI) runs a project's checks on a server every time code is pushed or a pull request is opened. A configuration file in the repository (for GitHub Actions, `.github/workflows/*.yml`) lists *jobs*; each job starts a fresh machine, checks out the code, installs the dependencies and runs commands, and the change is marked as failing if any command fails. A *matrix* runs the same job once for every combination of listed parameters, for example every pair of operating system and Python version.

:::

::: {#exm-ci-matrix .example name="Size of a matrix"}

A matrix over operating systems $\{\text{ubuntu}, \text{macos}, \text{windows}\}$ and Python versions $\{3.11, 3.12, 3.13\}$ runs $3 \cdot 3 = 9$ jobs. Adding one Python version makes it $3 \cdot 4 = 12$: the cost grows as the product of the list lengths, which is why matrices often exclude rare combinations.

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

The CI job and the hook should run the same commands, the formatter in check-only mode, the linters and the test suite (@sec-cs-build-and-release-testing-and-coverage), so that whatever passes locally passes on the server. A *command runner* such as `make` (@def-makefile) or `just` gives each of these commands a short name (`make lint`, `make test`), used by people and CI alike. *Continuous deployment* extends the pipeline: once every check on the main branch passes, the new version is built (@sec-cs-build-and-release-packaging-and-containers) and released automatically.
