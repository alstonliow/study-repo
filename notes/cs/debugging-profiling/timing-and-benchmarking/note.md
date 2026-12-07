---
title: "Timing, Monitoring and Benchmarking"
sources: [missing26-4, missing20-7]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 4 "Profiling" (timing, resource monitoring, visualising performance data, benchmarking), with the 2020 Lecture 7 for timing inside a program; in our own wording, the timings our own (macOS, Bash). -->

A program that works can still be too slow or use too many resources. Algorithms courses teach asymptotic bounds, not how to find where a real program spends its time; and since premature optimisation wastes effort, the first step is always to *measure*.

::: {#def-real-user-sys .definition name="Real, user and system time"}

For a command run under `time`, the shell reports three durations:

- *real* time: wall-clock time from start to end, including waiting for the disk, the network, other processes or a timer;
- *user* time: processor time spent executing the program's own code;
- *sys* time: processor time spent in the kernel on the program's behalf (system calls, page faults).

On one processor, $\text{user} + \text{sys} \le \text{real}$ plus measurement noise; a program running on several cores at once can have $\text{user} + \text{sys} > \text{real}$.

:::

::: {#exm-time-sleep-loop .example name="Waiting versus computing"}

`time sleep 0.5` reported `real 0.513s`, `user 0.001s`, `sys 0.001s`: half a second passed, but the process spent it waiting. A Bash loop counting to $200\,000$ reported `real 0.445s`, `user 0.407s`, `sys 0.037s`: nearly all the time was computation, $0.407 + 0.037 = 0.444$ seconds of processor time. A slow program whose real time is far above user + sys is waiting on something; one whose user time dominates is computing, and a CPU profiler (@sec-cs-debugging-profiling-cpu-profiling) shows where.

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

When a program is slow because the machine is short of something, monitoring tools show which resource it is: `htop` (processes, their CPU and memory use), `iotop` (disk input and output per process), `free` (memory), `lsof` (which process has which file open), `ss -tlnp` (which process listens on which port) and `nethogs` (network use per process). Numbers that are logged as plain `timestamp,value` lines can be plotted directly with `gnuplot` or `matplotlib`, and a plot reveals periodic slowdowns and outliers that averages hide.

::: {#def-benchmarking .definition name="Benchmarking"}

A *benchmark* compares the running time of alternatives under controlled conditions. Since a single run is noisy (caches, other processes, frequency scaling), a benchmark tool such as `hyperfine` runs each command several times, after some *warm-up* runs that fill caches, and reports the mean and standard deviation, the range, and the ratio between the alternatives with its uncertainty.

:::

`hyperfine --warmup 3 'cmd1' 'cmd2'` is the command-line form. Comparing two implementations by their means is only meaningful when the difference is large relative to the spread; a mean of $51.4\,\text{ms} \pm 2.9\,\text{ms}$ against $1.126\,\text{s} \pm 0.101\,\text{s}$ is a clear $21.9$-fold difference, since $1126/51.4 \approx 21.9$.
