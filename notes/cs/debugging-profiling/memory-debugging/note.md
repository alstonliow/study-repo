---
title: "Memory Debugging: Sanitizers and Valgrind"
sources: [missing26-4]
requires: [cs/debugging-profiling/debuggers-and-logging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 4 "Memory Debugging" (sanitizers, Valgrind); in our own wording, the example our own and checked with clang's AddressSanitizer. -->

Memory bugs in C and C++ (buffer overflows, use after free, leaks) are among the most dangerous bugs: they rarely crash at the faulty instruction, but silently corrupt data that something else uses much later, far from the cause. Tools that check every memory access turn such delayed symptoms into an immediate, precise report.

::: {#def-memory-errors .definition name="Kinds of memory errors"}

- a *buffer overflow* reads or writes past the end (or before the start) of an array, on the stack, the heap or in global data;
- a *use after free* accesses heap memory after it was freed (*use after return*: stack memory of a function that has returned);
- a *memory leak* loses the last pointer to heap memory that was never freed;
- an *uninitialised read* uses memory before anything was stored in it.

:::

::: {#def-sanitizer .definition name="Sanitizer"}

A *sanitizer* is a compiler option that adds checks to the compiled program, which then reports the first violation with a stack trace and stops. The main ones, for `gcc` and `clang`:

| option | sanitizer | detects |
|---|---|---|
| `-fsanitize=address` | AddressSanitizer (ASan) | overflows, use after free and return, leaks |
| `-fsanitize=thread` | ThreadSanitizer (TSan) | data races between threads |
| `-fsanitize=memory` | MemorySanitizer (MSan, clang) | reads of uninitialised memory |
| `-fsanitize=undefined` | UndefinedBehaviorSanitizer (UBSan) | undefined behaviour such as signed overflow |

:::

AddressSanitizer surrounds every allocated block with *red zones* of forbidden bytes and keeps, in a compact *shadow memory*, one record per $8$ bytes of program memory saying which bytes may be accessed. Every load and store first consults the shadow; freed blocks are marked forbidden and held back from reuse for a while, so a use after free also lands on forbidden bytes. The cost is a slowdown of roughly two times, small enough to keep sanitizers on in tests and continuous integration.

::: {#fig-memory-debugging-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.75cm,y=1cm]
\foreach \i in {0,...,3} { \draw[regionC] (\i,0) rectangle (\i+1,0.8); }
\foreach \i in {4,...,7} { \draw[cell frame] (\i,0) rectangle (\i+1,0.8); \node[tick] at (\i+0.5,0.4) {\texttt{a[\the\numexpr\i-4\relax]}}; }
\foreach \i in {8,...,11} { \draw[regionC] (\i,0) rectangle (\i+1,0.8); }
\node[tick] at (2,1.1) {forbidden}; \node[tick] at (6,1.1) {\texttt{malloc(4*sizeof(int))}}; \node[tick] at (10,1.1) {forbidden};
\draw[->, emph] (8.5,-0.9) -- (8.5,-0.05); \node[tick] at (8.5,-1.15) {\texttt{a[4] = 4}: report};
\end{tikzpicture}
\end{center}
```

An array of four `int`s between AddressSanitizer's red zones. Writing `a[4]` touches the first red-zone byte, and the check before the store reports a heap buffer overflow

:::

::: {#exm-asan-overflow .example name="An off-by-one loop"}

A program allocates `int *a = malloc(4 * sizeof *a)` and fills it with `for (int i = 0; i <= 4; i++) a[i] = i;`. Compiled normally it usually runs without complaint, overwriting whatever follows the block. Compiled with `-fsanitize=address -g`, it stops at the fifth iteration with `heap-buffer-overflow` and `WRITE of size 4`, followed by the stack trace of the write and of the `malloc` that allocated the block: the loop bound should be `i < 4`.

:::

::: {#def-valgrind .definition name="Valgrind"}

*Valgrind* runs an unmodified program on a simulated processor and checks every memory access in software. Its default tool, Memcheck, reports invalid reads and writes, uses of uninitialised values and, with `valgrind --leak-check=full prog`, every leaked block with the stack trace of its allocation.

:::

Valgrind needs no recompilation, so it works on programs and libraries without source code, but it is much slower than a sanitizer (often twenty to fifty times). Its simulated processor supports other tools as well, among them the profilers of @sec-cs-debugging-profiling-cpu-profiling and @sec-cs-debugging-profiling-memory-profiling. How heap allocators lay out blocks, and how these bugs look in C code, is covered in @sec-cs-virtual-memory-dynamic-memory-allocation and @sec-cs-virtual-memory-memory-bugs.
