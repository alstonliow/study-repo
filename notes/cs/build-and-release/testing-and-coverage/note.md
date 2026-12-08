---
title: "Testing and Code Coverage"
sources: [missing26-9, missing20-8]
requires: [cs/shell/exit-status-and-control-flow]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 9 "Code quality", 2020 Lecture 8: tests, mocks, coverage); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-test to cpt-test, def-kinds-of-tests to cpt-kinds-of-tests, def-mock to cpt-mock, def-code-coverage to cpt-code-coverage, exm-coverage-gap to pit-coverage-gap. The session ses-test-demo is real output of pytest on macOS; coverage.py is not installed on that machine, so the coverage numbers are not shown by a tool. TODO: add a `coverage run` session. -->

Code changes all the time, and every change may break something that used to work. Tests are code that checks other code automatically, so that a mistake is found the moment it is made rather than by a user.

## Concepts

::: {#cpt-test .concept name="Test and test suite"}

A *test* runs a piece of code on chosen inputs and checks the result against what is expected, failing loudly (in the shell: a nonzero exit status, @cpt-exit-status) when they differ. A *test suite* is the set of all a project's tests, run together by one command (`pytest`, `cargo test`, `make test`).

:::

::: {#cpt-kinds-of-tests .concept name="Kinds of tests"}

- A *unit test* checks one small piece, such as one function, on its own.
- An *integration test* checks that several components work correctly together.
- A *functional* or *end-to-end test* runs the whole program the way a user would.
- A *regression test* reproduces a bug that was once fixed, so that it cannot silently return.

:::

Unit tests are fast and point at the broken piece; tests of larger scope catch mistakes in how pieces fit together but are slower and say less about where the fault is. In *test-driven development* the test is written first, from the specification, and then the code is written until it passes. *Property-based testing* (Hypothesis for Python) generates many random inputs and checks a property that must hold for all of them, such as `sorted(sorted(xs)) == sorted(xs)`.

::: {#cpt-mock .concept name="Mock"}

A *mock* (or *fake*) is a stand-in for a component a test should not use for real, such as a network service, a database, a clock or a random source. The test replaces the real component by the mock, which returns fixed answers and records how it was called, so the test is fast, repeatable and independent of the outside world.

:::

::: {#cpt-code-coverage .concept name="Code coverage"}

*Code coverage* measures which parts of the code the test suite executes. *Line coverage* is the fraction of lines executed by at least one test; *branch coverage* the fraction of branch outcomes (each side of every `if`, every loop entered and skipped) taken by at least one test.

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

## Commands

::: {#cmd-pytest .command name="pytest"}

`pytest [<path>]` finds the functions named `test_*` in files named `test_*.py`, runs them and reports each failed `assert` with the values involved. Its exit status is 0 only if every test passed.

`-q`
: short output

`-k <expr>`
: run only the tests whose name matches

`-x`
: stop at the first failure

`--cov` (pytest-cov), `coverage run -m pytest`
: record code coverage while the tests run (@cpt-code-coverage); `coverage report -m` lists the lines not executed, and `--branch` adds branch coverage

:::

## Walkthrough

::: {#ses-test-demo .session name="A test that catches a typo"}

The function `safe_ratio` should divide `a` by `b`, using 1 instead of 0. It contains the typo `a * b`; the first test, `safe_ratio(4, 0) == 4`, still passes, since $4\cdot 1 = 4/1$. The second test, on an ordinary divisor, fails (@cpt-test):

```
$ cat ratio.py
def safe_ratio(a, b):
    if b == 0:
        b = 1
    return a * b
$ PYTHONDONTWRITEBYTECODE=1 python3 -m pytest -q -p no:cacheprovider 2>&1 | sed -e "/^platform/d" -e "s/ in [0-9.]*s/ in Ns/"
.F                                                                       [100%]
=================================== FAILURES ===================================
_________________________________ test_normal __________________________________

    def test_normal():
>       assert safe_ratio(6, 3) == 2
E       assert 18 == 2
E        +  where 18 = safe_ratio(6, 3)

test_ratio.py:7: AssertionError
=========================== short test summary info ============================
FAILED test_ratio.py::test_normal - assert 18 == 2
1 failed, 1 passed in Ns
$ sed -i '' 's/a \* b/a \/ b/' ratio.py; cat ratio.py
def safe_ratio(a, b):
    if b == 0:
        b = 1
    return a / b
$ PYTHONDONTWRITEBYTECODE=1 python3 -m pytest -q -p no:cacheprovider 2>&1 | sed "s/ in [0-9.]*s/ in Ns/"
..                                                                       [100%]
2 passed in Ns
$ echo $?
0
```

pytest printed the failing assertion with the value it computed (`18 == 2`) and the line of the test. After the fix, both tests pass and the exit status is 0, which is what a CI job checks (@cpt-exit-status).

:::

## Pitfalls

::: {#pit-coverage-gap .pitfall name="Full line coverage, missed branch"}

For the function above, the single test `safe_ratio(4, 0) == 4` executes all four lines, so line coverage is $4/4 = 100\%$. But the `if` has two outcomes and only the true one was taken: branch coverage is $1/2 = 50\%$. The untested false branch is the ordinary case $b \neq 0$, so the typo `a * b` still passes.

:::

::: {#pit-test-no-assert .pitfall name="A test without an assertion"}

Code that runs without checking anything counts as covered. Every test needs an `assert` on a result that the specification fixes.

:::

::: {#pit-test-real-world .pitfall name="Tests that use the real network or clock"}

They fail at random and slowly. Replace the outside component by a mock (@cpt-mock).

:::

::: {.callout-note collapse="true" title="Optional: fixtures and parametrisation"}

`@pytest.fixture` builds shared setup once per test, and `@pytest.mark.parametrize("a,b,r", [...])` runs one test function on many inputs, each reported separately.

:::
