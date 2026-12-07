---
title: "Tracing System Calls"
sources: [missing26-4, missing20-7]
requires: [cs/debugging-profiling/debuggers-and-logging]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 4 "System Call Tracing" (strace, dtruss, bpftrace and eBPF, network debugging), with the 2020 Lecture 7 "Specialized Tools"; in our own wording. -->

Sometimes the question is not what the program computes but what it asks the operating system to do: which files it tries to open, why it hangs, where its configuration is read from. Every such request is a system call, so watching the system calls shows the program's interaction with the outside world without reading its source.

::: {#def-traced-system-call .definition name="System call, as seen by a tracer" related="def-system-call"}

A *system call* is a request from a program to the operating system kernel for a service the program cannot perform itself: opening, reading and writing files (`openat`, `read`, `write`), creating processes (`fork`, `execve`), allocating memory (`mmap`), network communication. The library functions a program calls (`fopen`, `printf`) are implemented on top of them.

:::

::: {#def-strace .definition name="strace"}

`strace cmd` runs `cmd` and prints every system call it makes, with arguments and return value, one per line, to stderr. Useful options:

| option | effect |
|---|---|
| `-e trace=file` | only calls that take file names (`-e trace=network`, `-e trace=openat`, …) |
| `-f` | follow child processes too |
| `-p pid` | attach to a running process |
| `-T` | show the time spent in each call |
| `-c` | print a summary table: count and time per system call |

On macOS and the BSDs, `dtruss` (built on `dtrace`) plays the same role.

:::

::: {#exm-strace-config .example name="Where does a program look for its configuration?"}

When a program ignores a configuration file, `strace -e trace=openat prog 2>&1 | grep -v ENOENT` lists the files it actually opened, and `strace -e trace=openat prog 2>&1 | grep ENOENT` the ones it looked for but did not find, often revealing that it reads a different path than we assumed. A program that hangs can be attached with `strace -p pid`: if the last line is a `read` on a network socket, it is waiting for a reply that never comes.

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

::: {#def-ebpf .definition name="eBPF and bpftrace"}

*eBPF* lets small, verified programs run inside the Linux kernel when chosen events happen (a system call, a kernel function, a network packet). `bpftrace` writes such programs in a short scripting language, for example counting system calls by name for one command:

```bash
sudo bpftrace -e 'tracepoint:syscalls:sys_enter_* /pid == cpid/ { @[probe] = count(); }' -c 'ls -la'
```

:::

`strace` is simple to start with but slows the traced program considerably, since every call is stopped and reported. `bpftrace` runs inside the kernel with low overhead, can aggregate (counts, histograms) instead of printing every event, and can watch the whole system or kernel functions; it needs root. For network problems, `tcpdump` and Wireshark capture packets; encrypted HTTPS traffic is easier to inspect in a browser's developer tools or through an intercepting proxy.
