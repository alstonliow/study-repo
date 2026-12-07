---
title: "Memory Profiling"
sources: [missing26-4, missing20-7]
requires: [cs/debugging-profiling/cpu-profiling, cs/debugging-profiling/memory-debugging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 4 "Memory Profilers" (Valgrind's Massif, Python's memory-profiler), with the 2020 Lecture 7 "Memory" for leaks in garbage-collected languages; in our own wording, the heap profile our own. -->

Even a correct, fast program can fail by running out of memory, or slow down the whole machine by using more than it should. A memory profiler shows how much memory a program holds over time and which allocations hold it, which is what a leak hunt or a reduction in footprint needs.

::: {#def-memory-profiler .definition name="Memory profiler"}

A *heap profiler* records the program's heap allocations and frees, with the call stack of each allocation, and reports

- the heap size over time, as a graph of snapshots;
- at the *peak*, and at chosen snapshots, which call stacks are responsible for the memory in use.

:::

::: {#def-memory-leak-pattern .definition name="Leak and growth"}

A *leak* in C or C++ is memory that is no longer reachable but was never freed. In a garbage-collected language memory is freed automatically once it is unreachable, so the analogue is memory that is still *reachable* but no longer needed: a cache that never evicts, a list that only grows, a global that keeps old objects alive. In a heap profile both appear as heap size that grows with running time although the workload does not.

:::

::: {#fig-memory-profiling-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.5cm]
\draw[->] (0,0) -- (10.5,0) node[lab, right] {time};
\draw[->] (0,0) -- (0,5.5) node[lab, above] {heap};
\draw[emph] (0,0) -- (1,2) -- (2,1) -- (3,2.3) -- (4,1.3) -- (5,2.6) -- (6,1.6) -- (7,2.9) -- (8,1.9) -- (9,3.2) -- (10,2.2);
\draw[hl] (0,0.8) -- (10,4.4);
\node[tick, anchor=west] at (10.1,4.4) {trend: leak};
\node[tick] at (5,4.7) {each request allocates and frees,};
\node[tick] at (5,4.2) {but leaves $\approx 0.1$ units behind};
\end{tikzpicture}
\end{center}
```

A heap profile of a server handling one request per time unit. Within each request memory rises and falls, but the low points creep upwards: something allocated per request is never released

:::

::: {#def-massif .definition name="Massif"}

Valgrind's *Massif* tool, `valgrind --tool=massif prog`, takes regular snapshots of the heap while `prog` runs and writes them to `massif.out.pid`; `ms_print massif.out.pid` draws the heap size over time as a text graph and lists, for the peak and other detailed snapshots, the tree of allocation call stacks with the bytes each one holds.

:::

Massif shows *where* memory is held; to find out whether it is leaked in the C sense, Memcheck's `--leak-check=full` reports blocks that are unreachable at exit (@def-valgrind). For Python, `memory-profiler` reports memory use per source line, and `tracemalloc` in the standard library compares snapshots of allocations by line.
