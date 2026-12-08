---
title: "Logging and Debuggers"
sources: [missing26-4, missing20-7]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 4 "Debugging and Profiling", 2020 Lecture 7); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-logging to cpt-logging, def-debugger to cpt-debugger, def-debugger-commands to cmd-debugger-commands, def-record-replay to cpt-record-replay. The session ses-debugger-demo is real output of lldb (Xcode command line tools, arm64 macOS), run by the owner from the script owner-debug.sh because lldb cannot start a program inside the tool sandbox; the commands are lldb's names for the gdb commands of the table. -->

Code does not do what we expect, only what we told it to do; debugging closes that gap. The first tool is still careful thought plus well-placed print statements, but prints only help when we know what to print and can cheaply rerun the program, and the other tools cover the remaining cases.

## Concepts

::: {#cpt-logging .concept name="Logging"}

*Logging* is printing done with care, through a logging library instead of ad-hoc prints. Each log entry has a *severity level* (such as DEBUG, INFO, WARNING, ERROR), and the library can filter entries by level, so debugging detail can be switched on without code changes; send entries, or subsets of them, to different destinations (terminal, files, a log server); and attach structured data (key-value fields, JSON) that can be searched and analysed afterwards.

:::

Log statements put in while writing the code mean the data for the next bug is already there; prints that helped find a bug are worth turning into log statements before they are deleted. Other programs log too: many take `-v` or `--verbose` (sometimes repeatable, `-vvv`) to explain what they are doing, and services write logs that `journalctl` (Linux) or `log show` (macOS) display.

::: {#cpt-debugger .concept name="Debugger"}

A *debugger* runs a program under its control and lets us interact with the execution: stop it at chosen points, execute it step by step, and inspect and change its state (variables, call stack, memory). General-purpose debuggers such as `gdb` and `lldb` handle any compiled program; languages have their own, such as Python's `pdb`. Debuggers and stack traces need *debug symbols*, the map from machine code to source lines and variable names: compile with `-g` (and `-fno-omit-frame-pointer` for reliable stack traces).

:::

::: {#fig-debuggers-and-logging-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (m) at (0,0) {\texttt{main}: line 7 \texttt{x = f(3)}};
\node[box] (f) at (4.6,-1.4) {\texttt{f}: line 2 \texttt{y = g(n)}};
\node[box] (g) at (9.0,-2.8) {\texttt{g}: line 12};
\node[hl box] (m8) at (0,-2.8) {\texttt{main}: line 8};
\draw[->, emph] (m) -- node[lab, above right] {\texttt{step}} (f);
\draw[->, emph] (f) -- node[lab, above right] {\texttt{step}} (g);
\draw[->] (m) -- node[lab, left] {\texttt{next}} (m8);
\draw[->] (f.west) to[bend right=20] node[lab, below left] {\texttt{finish}} (m8.north east);
\end{tikzpicture}
\end{center}
```

Stepping commands from line 7 of `main`: `step` enters the call to `f` (and from there `g`), `next` runs the whole call and stops at line 8, and `finish` inside `f` runs to the end of `f` and returns to its caller

:::


::: {#cpt-record-replay .concept name="Record-replay debugging"}

A *record-replay* debugger such as `rr` (Linux) records one execution of a program, with every nondeterministic input (system call results, signals, thread scheduling), and then replays it *deterministically* as often as needed under a debugger. During replay it can also run *backwards*: `reverse-continue`, `reverse-step`, `reverse-next`, `reverse-finish`.

It is the tool for *Heisenbugs*, bugs that vanish or change when observed: race conditions, flaky tests, rare crashes. The typical pattern: replay to the crash, find a variable with a corrupted value, set a watchpoint on it, and `reverse-continue` to the instruction that wrote the bad value.

:::

## Commands

::: {#cmd-debugger-commands .command name="gdb / lldb"}

The core commands, named as in `gdb` (`lldb` spells them `breakpoint set`, `process continue`, `frame variable`, `thread backtrace`, `watchpoint set variable`; the short forms `b`, `c`, `n`, `s`, `bt`, `finish` work in both). A breakpoint may carry a condition (`b f if n == 0`), so it stops only in the interesting case.

`run`
: start the program

`b f`, `b file:line`
: set a *breakpoint*: stop when execution reaches function `f` or that line

`c`
: continue until the next breakpoint

`next`, `step`, `finish`
: run one line, stepping over calls; one line, stepping into calls; until the current function returns

`p expr`
: print the value of an expression

`bt`
: backtrace: the chain of calls that led to the current point

`watch expr`
: *watchpoint*: stop whenever the value of `expr` changes

:::

::: {#cmd-python-logging .command name="logging (Python)"}

`logging.basicConfig(level=logging.INFO, format='%(levelname)s:%(name)s:%(message)s')` sets the threshold and the layout once; `log = logging.getLogger(name)` then gives `log.debug`, `log.info`, `log.warning` and `log.error`, and entries below the threshold are dropped.

:::

## Walkthrough

::: {#ses-debugger-demo .session name="Stepping through a function and watching a variable"}

First logging: the script `app.py` writes one entry per level, and the threshold given on the command line decides which are shown (@cpt-logging):

```
$ python3 app.py WARNING
WARNING:app:disk almost full
ERROR:app:query failed
$ python3 app.py DEBUG
DEBUG:app:connecting to db
INFO:app:started
WARNING:app:disk almost full
ERROR:app:query failed
```

Then a C program that computes $4! = 24$, compiled with `-g -O0` so that the debugger sees lines and variables. The commands follow the table: a breakpoint on `fact`, the variables, two `next` lines, a watchpoint on `r`, `continue` until it changes, a backtrace and `finish` back to the caller (@cpt-debugger):

```
$ cc -g -O0 -o fact fact.c
$ cat -n fact.c
     1	#include <stdio.h>
     2	int fact(int n) {
     3	    int r = 1;
     4	    for (int i = 2; i <= n; i++)
     5	        r = r * i;
     6	    return r;
     7	}
     8	int main(void) {
     9	    int x = fact(4);
    10	    printf("%d\n", x);
    11	    return 0;
    12	}
$ lldb -b -o 'breakpoint set -n fact' -o run -o 'frame variable' -o 'next' -o 'next' -o 'watchpoint set variable r' -o continue -o 'bt' -o 'finish' -o 'kill' fact 2>&1 | sed -e '/^(lldb) target create/d' -e 's/0x[0-9a-f]\{16\}/ADDR/g'
Current executable set to '/tmp/demo/d/fact' (arm64).
(lldb) breakpoint set -n fact
Breakpoint 1: where = fact`fact + 8 at fact.c:3:9, address = ADDR
(lldb) run
Process 65455 launched: '/tmp/demo/d/fact' (arm64)
Process 65455 stopped
* thread #1, queue = 'com.apple.main-thread', stop reason = breakpoint 1.1
    frame #0: ADDR fact`fact(n=4) at fact.c:3:9
   1   	#include <stdio.h>
   2   	int fact(int n) {
-> 3   	    int r = 1;
    	        ^
   4   	    for (int i = 2; i <= n; i++)
   5   	        r = r * i;
   6   	    return r;
   7   	}
Target 0: (fact) stopped.
(lldb) frame variable
(int) n = 4
(int) r = -91736480
(lldb) next
Process 65455 stopped
* thread #1, queue = 'com.apple.main-thread', stop reason = step over
    frame #0: ADDR fact`fact(n=4) at fact.c:4:14
   1   	#include <stdio.h>
   2   	int fact(int n) {
   3   	    int r = 1;
-> 4   	    for (int i = 2; i <= n; i++)
    	             ^
   5   	        r = r * i;
   6   	    return r;
   7   	}
Target 0: (fact) stopped.
(lldb) next
Process 65455 stopped
* thread #1, queue = 'com.apple.main-thread', stop reason = step over
    frame #0: ADDR fact`fact(n=4) at fact.c:5:13
   2   	int fact(int n) {
   3   	    int r = 1;
   4   	    for (int i = 2; i <= n; i++)
-> 5   	        r = r * i;
    	            ^
   6   	    return r;
   7   	}
   8   	int main(void) {
Target 0: (fact) stopped.
(lldb) watchpoint set variable r
Watchpoint created: Watchpoint 1: addr = 0x16fdfef58 size = 4 state = enabled type = m
    declare @ '/tmp/demo/d/fact.c:3'
    watchpoint spec = 'r'
    watchpoint resources:
       #0: addr = 0x16fdfef58 size = 4
Watchpoint 1 hit:
    
new value: 1
(lldb) continue

Watchpoint 1 hit:
old value: 1
new value: 2
Process 65455 resuming
Process 65455 stopped
* thread #1, queue = 'com.apple.main-thread', stop reason = watchpoint 1
    frame #0: ADDR fact`fact(n=4) at fact.c:5:9
   2   	int fact(int n) {
   3   	    int r = 1;
   4   	    for (int i = 2; i <= n; i++)
-> 5   	        r = r * i;
    	        ^
   6   	    return r;
   7   	}
   8   	int main(void) {
Target 0: (fact) stopped.
(lldb) bt
* thread #1, queue = 'com.apple.main-thread', stop reason = watchpoint 1
  * frame #0: ADDR fact`fact(n=4) at fact.c:5:9
    frame #1: ADDR fact`main at fact.c:9:13
    frame #2: ADDR dyld`start + 6992
(lldb) finish

Watchpoint 1 hit:
old value: 2
new value: 6
Process 65455 stopped
* thread #1, queue = 'com.apple.main-thread', stop reason = watchpoint 1
    frame #0: ADDR fact`fact(n=4) at fact.c:5:9
   2   	int fact(int n) {
   3   	    int r = 1;
   4   	    for (int i = 2; i <= n; i++)
-> 5   	        r = r * i;
    	        ^
   6   	    return r;
   7   	}
   8   	int main(void) {
Target 0: (fact) stopped.
(lldb) kill
Process 65455 exited with status = 9 (0x00000009) killed
```

`r` held a leftover value before line 3 ran, then `1`, `2` and `6` as the loop multiplied; the watchpoint stopped the program at each change. `finish` was itself interrupted by the next change of `r` (old value 2, new value 6), so the program did not yet return to `main`. The backtrace shows the call chain `fact` called from `main`.

:::

## Pitfalls

::: {#pit-debug-optimised .pitfall name="Debugging an optimised build"}

With `-O2` variables vanish into registers and lines run out of order. Debug a build with `-g -O0`.

:::

::: {#pit-debug-prints-left .pitfall name="Prints that stay in the code"}

Ad-hoc prints reach the output of the program and of tests. Turn the useful ones into log statements and delete the rest.

:::

::: {#pit-heisenbug-print .pitfall name="Observing changes the bug"}

A print or a breakpoint changes timing and may hide a race. Use a record-replay debugger or a logger that writes to memory.

:::

::: {.callout-note collapse="true" title="Optional: Python's pdb and language models"}

`python3 -m pdb script.py` offers the same commands (`b`, `c`, `n`, `s`, `p`, `bt`) for Python, and `breakpoint()` in the code starts it at that line. A language model can explain a cryptic compiler error or stack trace and suggest causes for a vague symptom; its explanation can be plausible and wrong, so it is checked with the tools above.

:::
