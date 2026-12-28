## 6. Problems and solutions

### 6.1 `exercise.md`

```markdown
::: {.problem #prob-induction-03 origin="external" source="fit1058-tut6-q3" level="medium" tags="induction,divisibility"}
...full problem statement...
:::
```

| Attribute | Required | Rule |
|---|---|---|
| id (`#prob-...`) | yes | Unique across the repository |
| `origin` | yes | `self` (written by the owner) or `external` (textbook, unit, open course); a coding exercise also allows `adapted` (§6.4) |
| `source` | yes | Source key. If unknown: empty value plus a TODO comment; never guessed. A problem with `origin="self"` has no source: empty value, no TODO |
| `level` | no | `easy`, `medium` or `hard`, filled in by the owner only; omitted if unknown |
| `tags` | no | Comma-separated, lowercase, hyphenated |

1. Problem statements are copied verbatim. They are never paraphrased,
   shortened or "improved". (A coding exercise is never `external`; its
   statement is our own, §6.4 item 3.)
2. `origin="external"` must be accurate, so that external statements can be
   replaced by citations in bulk if a takedown is ever needed.

### 6.2 `solution.md`

```markdown
::: {.solution for="prob-induction-03"}
1. ...

2. ...
:::
```

1. Every `solution` has a `for` attribute naming an existing problem id.
2. A solution lives in the `solution.md` of the same folder as its problem.
3. Problems without a solution yet are allowed; `make check` reports them as
   warnings. An empty stub (only a `<!-- TODO: solution -->` comment) counts as
   no solution.
4. `status="draft"` marks a solution that the owner has not reviewed yet (for
   example one written by Claude). The website labels it "Draft solution".
   The owner removes the attribute after review.
5. Source keys for course-note exercises: `fit1058-cn-<exercise section>-q<n>`,
   e.g. `fit1058-cn-8.10-q5`. Note sources: `fit1058-cn-<section>`.
6. A problem marked `solution="withheld"` has no solution in this repository
   on purpose, because its source's licence forbids publishing solutions
   (§10). `make check` does not warn about it, and a `solution` for it is an
   error.
7. Online review (owner decision, 2026-12-08). The owner may review from the
   website: mark a solution reviewed (remove `status="draft"`), edit a
   solution's body, or change a note's `status` (`draft`/`done`). The page
   sends the change with the sync key to the Worker in `sync/` (`POST
   /review`), which commits it to `main` through the GitHub Contents API with a
   fine-grained token (contents: write on this repository only, a Worker secret
   the owner sets). It is the only automated committer, an exception to the
   rule that only the owner commits. It edits text, not the model: it touches
   only the targeted block (by `for=`) or the front-matter `status` line, and
   rejects a change to any other line, an unbalanced `:::` fence or a changed
   id. It refuses when the file's sha has changed since the page read it, and
   writes the message `docs(review): <id> …` without a trailer. CI's `make
   check` still guards the result before deploy. After online edits the owner
   runs `git pull` before committing locally.

### 6.3 Synthesis problems (`review/`)

Problems that combine several knowledge points of a branch live in
`notes/<branch>/review/exercise.md` (and `solution.md`), with the same rules as
§6.1–6.2. A review folder holds nothing else and is not a knowledge point: it is
not listed in `meta/taxonomy.yml`. Its problems belong to a course when some
note of the branch does, unless the course excludes them.

### 6.4 Coding exercises

Approved by the owner on 2026-11-19. Replaces coursework projects
(§17.13.1 item 4).

A **coding exercise** is a problem whose answer is a short program. It is how
the programming parts of homework enter the notes: each algorithm of a
homework becomes a coding exercise in the note it practises, next to that
note's written exercises.

````markdown
::: {#prob-ucs-code .problem .coding origin="adapted" source="res-stanford-cs221-hw-route" packages="numpy"}
Statement in our own words: what the function takes, returns and must do.

```{.python .starter}
def ucs(start, succ, is_goal):
    """Return (cost, path) of a cheapest path from start to a goal state."""
    ...
```

```{.python .tests}
assert ucs("A", succ_small, lambda s: s == "C") == (2, ["A", "B", "C"])
assert ucs("A", succ_small, lambda s: s == "A") == (0, ["A"])
```
:::
````

1. **Form.** A `problem` block with the extra class `.coding`. It holds the
   statement, then exactly one `{.python .starter}` fence and one
   `{.python .tests}` fence, in that order. `packages` (optional) names the
   Pyodide packages the code needs, as for `.runnable` (§5.9). All §6.1
   attributes apply (`level`, `tags`).
2. **Size and placement.** One exercise is one function or one small class
   that carries one idea: an algorithm, an update rule, an estimator. The
   solution is about 40 lines at most. It goes in the `exercise.md` of the
   note whose knowledge it practises, numbered with that note's other
   exercises. A homework that touches several notes gives several exercises.
   A course's frameworks, graphical interfaces, data loading and glue code
   are left out; the exercise must run on its own in Pyodide with tiny data
   written inline.
3. **Origin and statement.** `origin` is `self` (our own task) or `adapted`
   (a task taken from a homework or a course project and restated as one
   self-contained function). `adapted` needs a `source` that resolves to the
   handout's resource node. The statement is written in our own words, never
   copied from the handout: the handout speaks of the course's framework and
   files, which the exercise does not have, and handouts often state no
   licence (§10).
4. **Starter.** Our own signature and docstring, with `...` or `pass` for
   the body, plus small helpers the tests need. A course's skeleton code is
   never copied unless its licence is permissive (§10); then the exercise is
   `adapted` and the resource records the licence.
5. **Tests.** Our own: plain `assert` statements or `test_*` functions on
   small, deterministic inputs, including edge cases. They print nothing
   when they pass. Names follow `meta/notation.md` where it does not hurt
   the code (§5.9).
6. **Solution.** In `solution.md`, as for every problem (§6.2): one
   `{.python}` fence with the complete code that replaces the starter,
   optionally followed by numbered steps that explain the approach.
   `status="draft"` until the owner reviews it. When the source forbids
   published solutions, the problem is `solution="withheld"` (§6.2 item 6)
   and the owner's code stays in a private repository.
7. **Website.** The exercise shows a **Code** badge. Its editor opens with
   the starter; **Run tests** runs the editor's code and then the tests in
   Pyodide and shows each test as passed or failed; **Reset** restores the
   starter. The reader's code is kept in the browser (localStorage, per
   exercise) so it is still there on the next visit; it is a convenience,
   not a record. Done is marked with the usual progress marks (§17.9.4),
   never automatically. The solution is collapsed like every other; when
   opened it shows the numbered steps first (the approach) and folds the
   code under **Show the code**, with **Run tests on it** and **Load into
   editor** (which asks before replacing the reader's own code). The
   Exercises section of a page gets a filter: **All**, **Written**, **Code**.
   The `source` link leads to the handout, so the full assignment is one
   click away.
8. **Checks.** `make check` parses the starter, tests and solution (syntax
   errors are errors), then runs each solution followed by its tests in a
   fresh CPython process with a time limit of 10 seconds: a failing test is
   an error. It also runs the starter followed by the tests, which must fail,
   so that tests that test nothing are caught. Only packages on a fixed
   list (NumPy for now) are allowed. CI runs the same check. This is the
   only code that builds and CI run (§5.9); it is always our own code.
9. **PDF.** The statement and the starter are printed; the tests are not.
   The solution code is printed with the other solutions.
10. **C exercises** (approved by the owner on 2026-11-22, for systems courses
    such as CMU 15-213). A coding exercise may be in C instead of Python: the
    fences are `{.c .starter}` and `{.c .tests}`, and the solution is one
    `{.c}` fence. Items 1 to 9 apply, with these differences:
    1. *Form.* Starter and tests are in the same language. `packages` is
       for Python only.
    2. *Code.* The starter is our own declarations with a stub body that
       compiles (for example `return 0;`). Code may include only the C11
       standard library headers and a fixed list of POSIX headers
       (`unistd.h`, `fcntl.h`, `pthread.h`, `sys/types.h`, `sys/wait.h`,
       `sys/stat.h`, `sys/mman.h`); a quoted `#include "..."` is not allowed.
       `assert.h`, `limits.h`, `stdbool.h`, `stddef.h`, `stdint.h`,
       `stdio.h`, `stdlib.h` and `string.h` are included before the code, so
       short exercises need no includes.
    3. *Tests.* Functions `void test_name(void)` that use `assert`. Each test
       runs in its own child process with a time limit of 5 seconds, so a
       failed assert or a crash fails that test only.
    4. *Checks.* `make check` compiles prelude, code, tests and a generated
       driver in one file with the local C compiler (`cc`, `-std=c11 -O1
       -Wall`) and runs it, within the 10-second limit of item 8, for the
       solution (must pass) and the starter (must fail). With no C compiler
       a C exercise is an error. CI uses the compiler of its Ubuntu image.
    5. *Website.* C is not run in the browser. The starter is shown as code
       to copy; the tests fold under **Tests**; the solution opens on the
       approach with its code folded, without **Run tests on it** or **Load
       into editor**. The exercise still counts as **Code** in the filter.
    6. *PDF.* As item 9, with the code printed as C.
11. **Bash exercises** (approved by the owner on 2026-12-07, for MIT Missing
    Semester and other shell material). A coding exercise may be in Bash: the
    fences are `{.bash .starter}` and `{.bash .tests}`, and the solution is one
    `{.bash}` fence. Items 1 to 9 apply, with these differences:
    1. *Starter.* Our own Bash functions with a stub body (`return 1`); no
       top-level commands besides definitions.
    2. *Tests.* Functions `test_name() { ...; }` (or `function test_name`)
       without arguments that return 0 on pass, built from `[[ ... ]]` and
       command output compared with expected strings; a test may print a
       short reason to stderr when it fails. Each test runs in its own
       `bash --norc --noprofile` process with a time limit of 5 seconds, in a
       fresh empty temporary directory that is also `HOME` and `TMPDIR`, with
       `PATH=/usr/bin:/bin:/usr/sbin:/sbin` and `LC_ALL=C`. Tests create the
       files they need.
    3. *Portability.* Code must pass with Bash 3.2 (macOS) and Bash 5 (CI): no
       `mapfile`, associative arrays or other Bash 4 features; coreutils,
       `grep`, `sed`, `awk`, `sort`, `uniq`, `find`, `xargs`, `wc`, `tr` and
       `cut` are used with POSIX options only. No network, privileges or
       paths outside the temporary directory: a word list (`curl`, `wget`,
       `ssh`, `sudo`, `dd`, `rm -r /`, `/dev/tcp/` and others) is an error.
    4. *Checks.* `make check` first checks the syntax (`bash -n`) of code and
       tests together, then runs code, tests and each test function, for the
       solution (must pass) and the starter (must fail), within the
       10-second limit of item 8. CI uses the Bash of its Ubuntu image.
    5. *Website and PDF.* As C (item 10.5–10.6): not run in the browser; the
       starter is shown as code to copy and the tests fold under **Tests**.
