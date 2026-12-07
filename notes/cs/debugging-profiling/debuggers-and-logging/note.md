---
title: "Logging and Debuggers"
sources: [missing26-4, missing20-7]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 4 "Debugging" (printf debugging and logging, debuggers, record-replay debugging, AI for debugging), with the 2020 Lecture 7 for third-party logs; in our own wording. -->

Code does not do what we expect, only what we told it to do; debugging closes that gap. The first tool is still careful thought plus well-placed print statements, but prints only help when we know what to print and can cheaply rerun the program, and the other tools cover the remaining cases.

::: {#def-logging .definition name="Logging"}

*Logging* is printing done with care, through a logging library instead of ad-hoc prints. Each log entry has a *severity level* (such as DEBUG, INFO, WARNING, ERROR), and the library can

- filter entries by level, so debugging detail can be switched on without code changes;
- send entries, or subsets of them, to different destinations (terminal, files, a log server);
- attach structured data (key–value fields, JSON) that can be searched and analysed afterwards.

:::

Log statements put in while writing the code mean the data for the next bug is already there; prints that helped find a bug are worth turning into log statements before they are deleted. Other programs log too: many take `-v` or `--verbose` (sometimes repeatable, `-vvv`) to explain what they are doing, and services write logs that `journalctl` (Linux) or `log show` (macOS) display.

::: {#def-debugger .definition name="Debugger"}

A *debugger* runs a program under its control and lets us interact with the execution: stop it at chosen points, execute it step by step, and inspect and change its state (variables, call stack, memory). General-purpose debuggers such as `gdb` and `lldb` handle any compiled program; languages have their own, such as Python's `pdb`.

:::

::: {#def-debugger-commands .definition name="Breakpoints, stepping and watchpoints"}

The core commands (named as in `gdb`):

| command | effect |
|---|---|
| `run` | start the program |
| `b f`, `b file:line` | set a *breakpoint*: stop when execution reaches function `f` or that line |
| `c` | continue until the next breakpoint |
| `next`, `step`, `finish` | run one line, stepping over calls; one line, stepping into calls; until the current function returns |
| `p expr` | print the value of an expression |
| `bt` | backtrace: the chain of calls that led to the current point |
| `watch expr` | *watchpoint*: stop whenever the value of `expr` changes |

A breakpoint may carry a condition (`b f if n == 0`), so it stops only in the interesting case.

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

::: {#def-record-replay .definition name="Record–replay debugging"}

A *record–replay* debugger such as `rr` (Linux) records one execution of a program, with every nondeterministic input (system call results, signals, thread scheduling), and then replays it *deterministically* as often as needed under a debugger. During replay it can also run *backwards*: `reverse-continue`, `reverse-step`, `reverse-next`, `reverse-finish`.

:::

Record–replay is the tool for *Heisenbugs*, bugs that vanish or change when observed: race conditions, flaky tests, rare crashes. Once one failing run is recorded, it can be studied at leisure. The typical pattern: run the replay to the crash, find a variable with a corrupted value, set a watchpoint on it, and `reverse-continue` to the instruction that wrote the bad value.

Debuggers and stack traces need *debug symbols*, the map from machine code to source lines and variable names: compile with `-g` (and `-fno-omit-frame-pointer` for reliable stack traces). Language models help with a different part of the job, explaining cryptic compiler errors or stack traces and suggesting likely causes for vague symptoms; their explanations can be plausible and wrong, so they are checked with the tools above.
