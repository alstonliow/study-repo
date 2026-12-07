---
title: "Testing and Code Coverage"
sources: [missing26-9, missing20-8]
requires: [cs/shell/exit-status-and-control-flow]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 9 "Code Quality" (testing, kinds of tests, mocking, code coverage) and the 2020 Lecture 8 "Metaprogramming" (test suites, unit, integration and regression tests); in our own wording, the coverage example our own. -->

Code changes all the time, and every change may break something that used to work. Tests are code that checks other code automatically, so that a mistake is found the moment it is made rather than by a user.

::: {#def-test .definition name="Test and test suite"}

A *test* runs a piece of code on chosen inputs and checks the result against what is expected, failing loudly (in the shell: a nonzero exit status, @def-exit-status) when they differ. A *test suite* is the set of all a project's tests, run together by one command (`pytest`, `cargo test`, `make test`).

:::

::: {#def-kinds-of-tests .definition name="Kinds of tests"}

- A *unit test* checks one small piece, such as one function, on its own.
- An *integration test* checks that several components work correctly together.
- A *functional* or *end-to-end test* runs the whole program the way a user would.
- A *regression test* reproduces a bug that was once fixed, so that it cannot silently return.

:::

Unit tests are fast and point at the broken piece; tests of larger scope catch mistakes in how pieces fit together but are slower and say less about where the fault is. In *test-driven development* the test is written first, from the specification, and then the code is written until it passes. *Property-based testing* (Hypothesis for Python) generates many random inputs and checks a property that must hold for all of them, such as `sorted(sorted(xs)) == sorted(xs)`.

::: {#def-mock .definition name="Mock"}

A *mock* (or *fake*) is a stand-in for a component a test should not use for real, such as a network service, a database, a clock or a random source. The test replaces the real component by the mock, which returns fixed answers and records how it was called, so the test is fast, repeatable and independent of the outside world.

:::

::: {#def-code-coverage .definition name="Code coverage"}

*Code coverage* measures which parts of the code the test suite executes. *Line coverage* is the fraction of lines executed by at least one test; *branch coverage* the fraction of branch outcomes (each side of every `if`, every loop entered and skipped) taken by at least one test. Tools such as `coverage.py` record this while the tests run.

:::

::: {#exm-coverage-gap .example name="Full line coverage, missed branch"}

```python
def safe_ratio(a, b):
    if b == 0:
        b = 1
    return a / b
```

The single test `safe_ratio(4, 0) == 4` executes all four lines, so line coverage is $4/4 = 100\%$. But the `if` has two outcomes and only the true one was taken: branch coverage is $1/2 = 50\%$. The untested false branch is the ordinary case $b \neq 0$, so a typo such as `return a * b` would give $4 \cdot 1 = 4$ in the test and still pass.

:::

::: {#fig-testing-and-coverage-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.9cm]
\node[hl box] (if) at (0,2) {\texttt{if b == 0}};
\node[hl box] (set) at (-1.8,1) {\texttt{b = 1}};
\node[hl box] (ret) at (0,0) {\texttt{return a / b}};
\draw[->, emph] (if) -- node[tick, left] {true} (set);
\draw[->, emph] (set) -- (ret);
\draw[->, faint] (if) -- node[tick, right] {false (never taken)} (ret);
\node[tick, anchor=west] at (2.4,1.4) {lines: 100\%};
\node[tick, anchor=west] at (2.4,0.8) {branches: 50\%};
\end{tikzpicture}
\end{center}
```

The test `safe_ratio(4, 0)` runs every line (highlighted) but takes only one of the two outcomes of the `if`

:::

So coverage shows what was *not* tested; it cannot show that what was executed was checked well, since a test that runs code without asserting anything still counts as covering it. A high coverage target is a floor, not a proof of correctness. Tests pay off most when they run on every change, which continuous integration arranges (@sec-cs-build-and-release-formatting-linting-and-ci).
