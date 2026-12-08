---
title: "CPU Profiling and Flame Graphs"
sources: [missing26-4, missing20-7]
requires: [cs/debugging-profiling/timing-and-benchmarking]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 4 "Debugging and Profiling", 2020 Lecture 7: tracing and sampling profilers, perf, flame graphs, Callgrind); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-cpu-profiler to cpt-cpu-profiler, def-perf to cmd-perf, def-flame-graph to cpt-flame-graph. The session ses-cprofile-demo is real output of Python's cProfile (a tracing profiler); perf, flame graphs and Callgrind need Linux and are described only. TODO: a perf session when it can be run on Linux. The proposition and its proof are kept. -->

Timing a whole program says *that* it is slow, not *where*. A CPU profiler answers where: which functions, and which call paths, account for the processor time, so that optimisation effort goes to the few places that matter.

## Concepts

::: {#cpt-cpu-profiler .concept name="Tracing and sampling profilers"}

A *tracing* profiler records every function call and return (or every instruction), giving exact call counts and times. A *sampling* profiler interrupts the program at regular intervals, for example every millisecond, and records the current call stack; the share of samples in which a function appears estimates the share of time spent in it.

:::

Tracing is exact but slows the program a lot and can distort what it measures; sampling has low overhead, so it can run on realistic workloads and in production, at the price of statistical error.

::: {#prp-sampling-error .proposition name="Accuracy of a sampling profile"}

If a function is on the stack during a fraction $p$ of the running time and the profiler takes $n$ samples at independent, uniformly random moments, the observed fraction $\hat p$ of samples containing it satisfies
$$
\mathbb{E}[\hat p] = p, \qquad \operatorname{sd}(\hat p) = \sqrt{\frac{p(1-p)}{n}}.
$$

:::

::: {.proof}

1. Each sample contains the function with probability $p$, independently of the others, so the number $X$ of samples containing it is binomial with parameters $n$ and $p$, and $\hat p = X/n$.
2. Hence $\mathbb{E}[\hat p] = \mathbb{E}[X]/n = np/n = p$.
3. And $\operatorname{Var}(\hat p) = \operatorname{Var}(X)/n^2 = np(1-p)/n^2 = p(1-p)/n$; take the square root.

:::

For a function that takes $30\%$ of the time, $1000$ samples (one second at $1$ kHz) give a standard deviation of $\sqrt{0.3 \cdot 0.7 / 1000} \approx 0.0145$, about $1.5$ percentage points: plenty for finding hot spots, though not for comparing two functions within a few percent of each other. Real profilers sample at regular, not random, moments, which can bias the estimate for code with exactly periodic behaviour.

::: {#cpt-flame-graph .concept name="Flame graph"}

A *flame graph* draws the sampled call stacks as stacked bars: the bottom bar is the entry function, each bar's children are the functions it called, and each bar's *width* is the share of samples in which that call path was on the stack. Order along the horizontal axis is alphabetical, not time. The widest bars near the top are where time is actually spent, *self time*; a wide bar with equally wide children only passes the time on.

:::

::: {#fig-cpu-profiling-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.1cm,y=0.55cm]
\draw[regionA] (0,0) rectangle (100,1); \node[tick] at (50,0.5) {\texttt{main} 100\%};
\draw[regionB] (0,1) rectangle (60,2); \node[tick] at (30,1.5) {\texttt{compute} 60\%};
\draw[regionB] (60,1) rectangle (90,2); \node[tick] at (75,1.5) {\texttt{parse} 30\%};
\draw[regionB] (90,1) rectangle (100,2); \node[tick] at (95,1.5) {\texttt{out}};
\draw[regionC] (0,2) rectangle (25,3); \node[tick] at (12.5,2.5) {\texttt{cos} 25\%};
\draw[regionC] (25,2) rectangle (50,3); \node[tick] at (37.5,2.5) {\texttt{sin} 25\%};
\draw[regionC] (60,2) rectangle (80,3); \node[tick] at (70,2.5) {\texttt{read} 20\%};
\draw[regionC] (80,2) rectangle (90,3); \node[tick] at (85,2.5) {\texttt{lex}};
\end{tikzpicture}
\end{center}
```

A flame graph of $1000$ samples: `compute` is on the stack in $60\%$ of them, and $50\%$ of all time goes to `sin` and `cos` inside it; the remaining $10\%$ of `compute` is its own code (no bar above it)

:::


## Commands

::: {#cmd-perf .command name="perf"}

`perf` is the standard Linux profiler.

`perf stat <prog>`
: run `prog` and report hardware counters: processor time, context switches, page faults, cycles, instructions (and their ratio, *instructions per cycle*), branches and branch misses

`perf record -g <prog>`
: sample the call stacks of `prog`

`perf report`
: list functions by their share of samples

`perf script | stackcollapse-perf.pl | flamegraph.pl > out.svg`
: turn the data into an interactive flame graph (@cpt-flame-graph); Speedscope and Perfetto read many profilers' formats

:::

With $9\,876\,543\,210$ instructions in $12\,345\,678\,901$ cycles the ratio is $0.80$ instructions per cycle, and $12\,345\,678$ misses among $1\,234\,567\,890$ branches is a miss rate of $1\%$. A low instructions-per-cycle value suggests the processor is stalling, for example on cache misses (@sec-cs-memory-hierarchy-cache-performance).

::: {#cmd-cprofile .command name="python3 -m cProfile"}

`python3 -m cProfile [-s <key>] <script.py>` profiles a Python script as a tracing profiler of function calls and prints a table; `line_profiler` gives the time per source line. Go has `pprof`.

`-s tottime`
: sort by the time spent in the function itself; `cumtime` sorts by time including callees

:::

Valgrind's *Callgrind* (`valgrind --tool=callgrind <prog>`) is a tracing profiler of machine instructions: it counts the instructions executed in every function and the calls between functions, exactly, at the cost of a large slowdown; `callgrind_annotate` or KCachegrind display the result.

## Walkthrough

::: {#ses-cprofile-demo .session name="Which function is hot?"}

The script `slow.py` calls a recursive `fib(22)` and a loop in `work`. `cProfile` lists the functions by the time spent in each, excluding the functions they call (@cpt-cpu-profiler):

```
$ python3 -m cProfile -s tottime slow.py | head -12
         57318 function calls (6 primitive calls) in 0.011 seconds

   Ordered by: internal time

   ncalls  tottime  percall  cumtime  percall filename:lineno(function)
        1    0.008    0.008    0.008    0.008 slow.py:3(work)
  57313/1    0.004    0.000    0.004    0.004 slow.py:1(fib)
        1    0.000    0.000    0.011    0.011 slow.py:8(main)
        1    0.000    0.000    0.011    0.011 slow.py:1(<module>)
        1    0.000    0.000    0.011    0.011 {built-in method builtins.exec}
        1    0.000    0.000    0.000    0.000 {method 'disable' of '_lsprof.Profiler' objects}
```

`fib` was called 57 313 times (the first number counts all calls, the second the calls that are not recursive) but each is cheap; `work` is a single call whose loop takes the larger share. The cumulative time of `main` is the sum of the two. A tracing profiler counts every call exactly, which is why even this tiny program is slowed down by the measurement.

:::

## Pitfalls

::: {#pit-profile-debug-build .pitfall name="Profiling an unoptimised build"}

A profile of a `-O0` build points at costs the release build does not have. Profile the optimised build, with debug symbols (`-O2 -g`).

:::

::: {#pit-profile-short-run .pitfall name="Too few samples"}

A run of a few milliseconds gives a handful of samples. Run a longer workload or repeat it (@prp-sampling-error).

:::

::: {#pit-profile-self-vs-cumulative .pitfall name="Cumulative time is not self time"}

A function with a large cumulative time may only call a slow function. Look at self time first, then at its callers.

:::

::: {.callout-note collapse="true" title="Optional: sampling in Python"}

`py-spy record -o profile.svg -- python3 script.py` samples a running Python program without changing it and writes a flame graph.

:::
