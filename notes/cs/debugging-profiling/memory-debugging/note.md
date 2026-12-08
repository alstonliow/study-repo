---
title: "Memory Debugging: Sanitizers and Valgrind"
sources: [missing26-4]
requires: [cs/debugging-profiling/debuggers-and-logging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 4 "Debugging and Profiling": sanitizers, Valgrind); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-memory-errors to cpt-memory-errors, def-sanitizer to cpt-sanitizer, exm-asan-overflow to ses-asan-demo, def-valgrind to cmd-valgrind. Valgrind is not available on this macOS version and is only described. -->

Memory bugs in C and C++ (buffer overflows, use after free, leaks) are among the most dangerous bugs: they rarely crash at the faulty instruction, but silently corrupt data that something else uses much later, far from the cause. Tools that check every memory access turn such delayed symptoms into an immediate, precise report.

## Concepts

::: {#cpt-memory-errors .concept name="Kinds of memory errors"}

- a *buffer overflow* reads or writes past the end (or before the start) of an array, on the stack, the heap or in global data;
- a *use after free* accesses heap memory after it was freed (*use after return*: stack memory of a function that has returned);
- a *memory leak* loses the last pointer to heap memory that was never freed;
- an *uninitialised read* uses memory before anything was stored in it.

:::

::: {#cpt-sanitizer .concept name="Sanitizer"}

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


## Commands

::: {#cmd-sanitizer-flags .command name="cc -fsanitize"}

`cc -g -fsanitize=address <file.c> -o <prog>` compiles with AddressSanitizer (@cpt-sanitizer); running `<prog>` then reports the first error.

`-g`
: keep debug symbols, so the report names source lines

`-fsanitize=address,undefined`
: several sanitizers at once (not `address` with `thread`)

`ASAN_OPTIONS=detect_leaks=1`
: report leaked blocks at exit (on by default on Linux, off on macOS)

:::

::: {#cmd-valgrind .command name="valgrind"}

`valgrind [--leak-check=full] <prog>` runs an unmodified program on a simulated processor and checks every memory access in software. Its default tool, Memcheck, reports invalid reads and writes, uses of uninitialised values and, with `--leak-check=full`, every leaked block with the stack trace of its allocation. It needs no recompilation, so it works on programs and libraries without source code, but it is much slower than a sanitizer (often twenty to fifty times). The same simulated processor supports other tools, among them the profilers of @sec-cs-debugging-profiling-cpu-profiling and @sec-cs-debugging-profiling-memory-profiling.

:::

How heap allocators lay out blocks, and how these bugs look in C code, is covered in @sec-cs-virtual-memory-dynamic-memory-allocation and @sec-cs-virtual-memory-memory-bugs.

## Walkthrough

::: {#ses-asan-demo .session name="An off-by-one loop"}

The program allocates room for four `int`s and fills five (`i <= 4`). Compiled normally it runs without complaint, overwriting whatever follows the block; with AddressSanitizer it stops at the fifth iteration (@cpt-memory-errors):

```
$ cat -n overflow.c
     1	#include <stdlib.h>
     2	int main(void) {
     3	    int *a = malloc(4 * sizeof *a);
     4	    for (int i = 0; i <= 4; i++)
     5	        a[i] = i;
     6	    free(a);
     7	    return 0;
     8	}
$ cc -g -o plain overflow.c && ./plain; echo "status $?"
status 0
$ cc -g -fsanitize=address -o asan overflow.c && ./asan 2>&1 | grep -v "^    #[3-9]" | sed -e "s/==[0-9]*==/==PID==/" -e "s/0x[0-9a-f]*/ADDR/g" | head -24
==PID===============================================================
==PID==ERROR: AddressSanitizer: heap-buffer-overflow on address ADDR at pc ADDR bp ADDR sp ADDR
WRITE of size 4 at ADDR thread T0
    #0 ADDR in main overflow.c:5
    #1 ADDR in start+ADDR (dyld:arm64e+ADDR)

ADDR is located 0 bytes after 16-byte region [ADDR,ADDR)
allocated by thread T0 here:
    #0 ADDR in malloc+ADDR (libclang_rt.asan_osx_dynamic.dylib:arm64e+ADDR)
    #1 ADDR in main overflow.c:3
    #2 ADDR in start+ADDR (dyld:arm64e+ADDR)

SUMMARY: AddressSanitizer: heap-buffer-overflow overflow.c:5 in main
Shadow bytes around the buggy address:
  ADDR: 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
  ADDR: 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
  ADDR: 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
  ADDR: fa fa fd fa fa fa fd fd fa fa fd fd fa fa 00 07
  ADDR: fa fa 00 06 fa fa 00 06 fa fa 00 fa fa fa 00 00
=>ADDR: fa fa 00 00[fa]fa fa fa fa fa fa fa fa fa fa fa
  ADDR: fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa
  ADDR: fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa
  ADDR: fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa
  ADDR: fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa fa
```

The report names the bug (`heap-buffer-overflow`), the access (`WRITE of size 4`), the stack of the write and the `malloc` that allocated the block: the loop bound should be `i < 4`. The plain build exited with status 0 and no message.

:::

## Pitfalls

::: {#pit-sanitizer-slow-prod .pitfall name="Sanitizers in production builds"}

A sanitized binary is about twice as slow and larger. Use it in tests and continuous integration (@sec-cs-build-and-release-formatting-linting-and-ci), not in releases.

:::

::: {#pit-sanitizer-silent-pass .pitfall name="No report is not a proof"}

A sanitizer only checks the accesses that actually happen in a run. Run it with tests that exercise the code, including edge cases.

:::

::: {#pit-sanitizer-mix .pitfall name="Mixing incompatible sanitizers"}

AddressSanitizer and ThreadSanitizer cannot be used in one binary; build twice.

:::

::: {.callout-note collapse="true" title="Optional: leaks on macOS"}

`leaks --atExit -- ./prog` lists leaked blocks of a running program on macOS, where Valgrind is not supported.

:::
