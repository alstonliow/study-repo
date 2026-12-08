---
title: "Tracing System Calls"
sources: [missing26-4, missing20-7]
requires: [cs/debugging-profiling/debuggers-and-logging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 4 "Debugging and Profiling": strace, eBPF; 2020 Lecture 7); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-traced-system-call to cpt-traced-system-call, def-strace to cmd-strace, exm-strace-config to pit-strace-config-path, def-ebpf to cmd-bpftrace. TODO: a session with real strace output; strace and bpftrace exist only on Linux and the note was written on macOS (dtruss needs root and is disabled by system integrity protection). -->

Sometimes the question is not what the program computes but what it asks the operating system to do: which files it tries to open, why it hangs, where its configuration is read from. Every such request is a system call, so watching the system calls shows the program's interaction with the outside world without reading its source.

## Concepts

::: {#cpt-traced-system-call .concept name="System call, as seen by a tracer" related="def-system-call"}

A *system call* is a request from a program to the operating system kernel for a service the program cannot perform itself: opening, reading and writing files (`openat`, `read`, `write`), creating processes (`fork`, `execve`), allocating memory (`mmap`), network communication. The library functions a program calls (`fopen`, `printf`) are implemented on top of them.

:::

::: {#fig-system-call-tracing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionA] (0,0.6) rectangle (9.6,2.0); \node[lab, anchor=west] at (0.1,1.75) {user space};
\draw[regionB] (0,-1.4) rectangle (9.6,0.0); \node[lab, anchor=west] at (0.1,-1.15) {kernel};
\node[box] (p) at (2,1.2) {program};
\node[box] (k) at (2,-0.7) {file system, processes, network};
\draw[->, emph] (p) -- node[lab, right] {\texttt{openat("conf.toml") = -1 ENOENT}} (k);
\node[hl box] (s) at (7.6,1.2) {\texttt{strace}};
\draw[->, faint] (4.6,0.3) -- (s.south);
\node[tick] at (7.6,0.35) {sees each call and result};
\end{tikzpicture}
\end{center}
```

`strace` observes the boundary between a program and the kernel: every request the program makes and every answer it receives

:::


## Commands

::: {#cmd-strace .command name="strace"}

`strace <cmd>` runs `cmd` and prints every system call it makes, with arguments and return value, one per line, to stderr. On macOS and the BSDs, `dtruss` (built on `dtrace`) plays the same role.

`-e trace=file`
: only calls that take file names (`-e trace=network`, `-e trace=openat`, ...)

`-f`
: follow child processes too

`-p <pid>`
: attach to a running process

`-T`
: show the time spent in each call

`-c`
: print a summary table: count and time per system call

:::

::: {#cmd-bpftrace .command name="bpftrace"}

`sudo bpftrace -e '<program>'` runs a small program inside the Linux kernel when chosen events happen (a system call, a kernel function, a network packet): *eBPF*, verified before it is loaded. The scripting language can aggregate with maps, for example counting system calls by name for one command:

`sudo bpftrace -e 'tracepoint:syscalls:sys_enter_* /pid == cpid/ { @[probe] = count(); }' -c 'ls -la'`
: count the system calls of `ls -la` by name

:::

`strace` is simple to start with but slows the traced program considerably, since every call is stopped and reported. `bpftrace` runs inside the kernel with low overhead, can aggregate (counts, histograms) instead of printing every event, and can watch the whole system or kernel functions; it needs root. For network problems, `tcpdump` and Wireshark capture packets; encrypted HTTPS traffic is easier to inspect in a browser's developer tools or through an intercepting proxy.

## Pitfalls

::: {#pit-strace-config-path .pitfall name="Where does a program look for its configuration?"}

When a program ignores a configuration file, `strace -e trace=openat prog 2>&1 | grep -v ENOENT` lists the files it actually opened, and `... | grep ENOENT` the ones it looked for but did not find, often revealing a different path than we assumed.

:::

::: {#pit-strace-hang .pitfall name="A hanging program"}

Attach with `strace -p <pid>`. If the last line is a `read` on a network socket, the program is waiting for a reply that never comes.

:::

::: {#pit-strace-slow .pitfall name="strace slows the program down"}

Timings measured under `strace` are inflated, and a race may disappear. Use `-c` for counts and `bpftrace` for low-overhead measurements.

:::

::: {.callout-note collapse="true" title="Optional: library calls"}

`ltrace` does the same for calls into shared libraries instead of the kernel.

:::
