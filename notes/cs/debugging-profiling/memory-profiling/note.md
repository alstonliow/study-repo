---
title: "Memory Profiling"
sources: [missing26-4, missing20-7]
requires: [cs/debugging-profiling/cpu-profiling, cs/debugging-profiling/memory-debugging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 4 "Debugging and Profiling": heap profiling, Massif); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-memory-profiler to cpt-memory-profiler, def-memory-leak-pattern to cpt-memory-leak-pattern, def-massif to cmd-massif. The session ses-memory-demo is real output of Python's tracemalloc and of /usr/bin/time on macOS; Massif needs Valgrind (Linux) and is only described. -->

Even a correct, fast program can fail by running out of memory, or slow down the whole machine by using more than it should. A memory profiler shows how much memory a program holds over time and which allocations hold it, which is what a leak hunt or a reduction in footprint needs.

## Concepts

::: {#cpt-memory-profiler .concept name="Memory profiler"}

A *heap profiler* records the program's heap allocations and frees, with the call stack of each allocation, and reports the heap size over time, as a graph of snapshots, and, at the *peak* and at chosen snapshots, which call stacks are responsible for the memory in use.

:::

::: {#cpt-memory-leak-pattern .concept name="Leak and growth"}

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


## Commands

::: {#cmd-massif .command name="valgrind --tool=massif"}

`valgrind --tool=massif <prog>` takes regular snapshots of the heap while `prog` runs and writes them to `massif.out.<pid>`.

`ms_print massif.out.<pid>`
: draw the heap size over time as a text graph and list, for the peak and other detailed snapshots, the tree of allocation call stacks with the bytes each one holds

:::

Massif shows *where* memory is held; to find out whether it is leaked in the C sense, Memcheck's `--leak-check=full` reports blocks that are unreachable at exit (@cmd-valgrind).

::: {#cmd-tracemalloc .command name="tracemalloc"}

For Python, `tracemalloc.start()` begins recording, `tracemalloc.take_snapshot()` returns the allocations, and `snapshot.statistics('lineno')` lists the source lines that hold the most memory; two snapshots can be compared with `snapshot.compare_to`. `memory-profiler` reports memory use per source line.

:::

::: {#cmd-time-l .command name="/usr/bin/time -l"}

`/usr/bin/time -l <cmd>` (macOS; `-v` for GNU time) prints the peak memory of a whole run as `maximum resident set size`, the measure to check first when a program may use too much memory.

:::

## Walkthrough

::: {#ses-memory-demo .session name="Where does the memory sit?"}

The function `handle` builds a temporary list, which is freed on return, and appends a string to the global list `cache`, which never shrinks. After 2000 calls the snapshot lists the lines that hold the most memory; the second program shows the peak memory of a process that makes one big list (@cpt-memory-leak-pattern):

```
$ python3 grow.py | sed "s|^[^ ]*/grow.py|grow.py|"
grow.py:5: size=179 KiB, count=2001, average=91 B
grow.py:3: size=114 B, count=2, average=57 B
$ /usr/bin/time -l python3 big.py 2>&1 | grep -E 'maximum resident|real'
        0.03 real         0.02 user         0.00 sys
            51445760  maximum resident set size
```

Line 5, the append to `cache`, holds 179 KiB in about 2000 objects, one per call: growth proportional to the workload, a leak in the sense of the section. Line 3 holds almost nothing, since each temporary list was freed. Five million list entries of 8 bytes each give a peak of about 51 MB.

:::

## Pitfalls

::: {#pit-profile-gc-leak .pitfall name="A leak in a garbage-collected language"}

Memory held by a cache or a global is reachable, so the collector will not free it. Look for containers that only grow.

:::

::: {#pit-rss-vs-heap .pitfall name="Resident size is not heap size"}

The peak resident size includes code, libraries and memory the allocator did not return to the system; use a heap profiler for the program's own allocations.

:::

::: {#pit-profiler-overhead .pitfall name="Profiling changes the memory use"}

`tracemalloc` and Valgrind store a call stack per allocation and use extra memory themselves; compare the profile, not the process size.

:::

::: {.callout-note collapse="true" title="Optional: comparing two snapshots"}

`snap2.compare_to(snap1, 'lineno')` lists the lines whose memory grew between two moments, which isolates a leak from the permanent footprint.

:::
