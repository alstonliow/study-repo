---
title: "Timing, Monitoring and Benchmarking"
sources: [missing26-4, missing20-7]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 4 "Debugging and Profiling", 2020 Lecture 7: time, monitoring tools, hyperfine); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-real-user-sys to cpt-real-user-sys, exm-time-sleep-loop to ses-timing-demo, def-benchmarking to cpt-benchmarking. -->

A program that works can still be too slow or use too many resources. Algorithms courses teach asymptotic bounds, not how to find where a real program spends its time; and since premature optimisation wastes effort, the first step is always to *measure*.

## Concepts

::: {#cpt-real-user-sys .concept name="Real, user and system time"}

For a command run under `time`, the shell reports three durations: *real* time, the wall-clock time from start to end, including waiting for the disk, the network, other processes or a timer; *user* time, the processor time spent executing the program's own code; and *sys* time, the processor time spent in the kernel on the program's behalf (system calls, page faults). On one processor, $\text{user} + \text{sys} \le \text{real}$ plus measurement noise; a program running on several cores at once can have $\text{user} + \text{sys} > \text{real}$.

:::

::: {#fig-timing-and-benchmarking-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.2cm,y=1cm]
\draw[->] (0,0) -- (8.3,0) node[lab, right] {time};
\foreach \a/\b/\s in {0/1.2/regionA, 1.2/1.6/regionB, 4.4/6.0/regionA, 6.0/6.3/regionB} { \draw[\s] (\a,0.15) rectangle (\b,0.75); }
\draw[faint] (1.6,0.45) -- (4.4,0.45); \node[tick] at (3.0,0.95) {waiting for the network};
\draw[faint] (6.3,0.45) -- (7.6,0.45); \node[tick] at (6.95,0.95) {waiting};
\draw[decorate, decoration={brace, amplitude=4pt, mirror}] (0,-0.1) -- (7.6,-0.1) node[midway, below=5pt, tick] {real};
\draw[regionA] (0.2,-1.3) rectangle (0.5,-1.0); \node[tick, anchor=west] at (0.55,-1.15) {user};
\draw[regionB] (1.6,-1.3) rectangle (1.9,-1.0); \node[tick, anchor=west] at (1.95,-1.15) {sys};
\end{tikzpicture}
\end{center}
```

Real time covers the whole run; user and sys time count only the stretches when the processor was working for the program

:::


Inside a program, the elapsed time between two points is measured with a *monotonic* clock (Python's `time.perf_counter()`), which never jumps backwards when the system clock is adjusted. The same split matters there: the time a function takes may be dominated by waiting rather than by its own work.

::: {#cpt-benchmarking .concept name="Benchmarking"}

A *benchmark* compares the running time of alternatives under controlled conditions. Since a single run is noisy (caches, other processes, frequency scaling), a benchmark tool runs each alternative several times, after some *warm-up* runs that fill caches, and reports the mean and standard deviation, the range, and the ratio between the alternatives with its uncertainty. Comparing two implementations by their means is only meaningful when the difference is large relative to the spread: $51.4\,\text{ms} \pm 2.9\,\text{ms}$ against $1.126\,\text{s} \pm 0.101\,\text{s}$ is a clear $21.9$-fold difference, since $1126/51.4 \approx 21.9$.

:::

## Commands

::: {#cmd-time .command name="time"}

`time <command>` runs the command and then prints its real, user and sys time. The Bash keyword also times a whole pipeline or a group in parentheses; `/usr/bin/time -l <command>` (macOS) or `-v` (GNU) adds the peak memory use, as the line `maximum resident set size`.

:::

::: {#cmd-hyperfine .command name="hyperfine"}

`hyperfine [--warmup <n>] '<cmd1>' '<cmd2>'` benchmarks the commands (@cpt-benchmarking): several timed runs of each after `n` warm-up runs, with mean, standard deviation, range and the relative speed. In Python, `python3 -m timeit -s '<setup>' '<statement>'` does the same for one statement.

:::

::: {#cmd-monitoring .command name="htop, lsof, ss"}

When a program is slow because the machine is short of something, these show which resource it is.

`htop`
: processes, their CPU and memory use

`iotop`, `free`
: disk input and output per process; memory

`lsof`, `ss -tlnp`
: which process has which file open; which process listens on which port

`nethogs`
: network use per process

:::

Numbers that are logged as plain `timestamp,value` lines can be plotted directly with `gnuplot` or `matplotlib`, and a plot reveals periodic slowdowns and outliers that averages hide.

## Walkthrough

::: {#ses-timing-demo .session name="Waiting versus computing"}

`sleep` waits; a counting loop computes. The loop only reaches 20 000 here, a tenth of a larger run in the lecture. Then `timeit` repeats one statement many times and reports the best of five rounds (@cpt-real-user-sys):

```
$ time sleep 0.5

real	0m0.512s
user	0m0.000s
sys	0m0.001s
$ time (n=0; while [ $n -lt 20000 ]; do n=$((n+1)); done)

real	0m0.076s
user	0m0.070s
sys	0m0.006s
$ python3 -m timeit -s 'import random; xs=[random.random() for _ in range(1000)]' 'sorted(xs)'
10000 loops, best of 5: 24 usec per loop
$ python3 -c "import time; t=time.perf_counter(); sum(range(10**6)); print(type(time.perf_counter()-t).__name__)"
float
```

`time sleep 0.5` took half a second of real time but almost no processor time: the process spent it waiting. For the loop user time dominates, real is about user plus sys. A slow program whose real time is far above user plus sys is waiting on something; one whose user time dominates is computing, and a CPU profiler (@sec-cs-debugging-profiling-cpu-profiling) shows where.

:::

## Pitfalls

::: {#pit-time-one-run .pitfall name="Timing one run"}

A single measurement mixes the program with caches, other processes and noise. Repeat it, discard warm-up runs and look at the spread.

:::

::: {#pit-wall-clock-jump .pitfall name="Measuring with the wall clock"}

`time.time()` can jump when the system clock is adjusted; use a monotonic clock for intervals.

:::

::: {#pit-premature-optimisation .pitfall name="Optimising before measuring"}

Time and profile first; the slow part is rarely where one expects it.

:::

::: {.callout-note collapse="true" title="Optional: percentiles"}

For services, the mean hides slow requests. Report percentiles (median, 95th, 99th) of the measured times instead.

:::
