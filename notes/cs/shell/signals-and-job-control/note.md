---
title: "Signals and Job Control"
sources: [missing26-2]
requires: [cs/shell/shell-scripts-and-functions]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 "Signals" (Ctrl-C, SIGQUIT, SIGTERM, job control, nohup, SIGKILL, trap); in our own wording, examples our own and checked in Bash. -->

Pressing Ctrl-C usually stops a running program, but not always. The reason is that Ctrl-C does not stop anything by itself: it makes the shell send the program a message, and the program decides how to react.

::: {#def-signals-from-the-shell .definition name="Signals, as the shell user sees them" related="def-signal"}

A *signal* is a small numbered message sent to a process, a software interrupt. When a process receives one it stops what it is doing and, depending on the signal and on the handlers it installed, ignores it, runs a handler and continues, stops, or terminates. `kill -SIG pid` sends signal `SIG` to the process `pid`; `kill -l` lists the signals. How the kernel delivers signals and how a C program handles them is the subject of @sec-cs-exceptional-control-flow-signals.

:::

::: {#def-common-signals .definition name="Common signals"}

| signal | number | sent by | default action | catchable |
|---|---|---|---|---|
| `SIGINT` | 2 | Ctrl-C | terminate | yes |
| `SIGQUIT` | 3 | Ctrl-\\ | terminate (with core dump) | yes |
| `SIGTERM` | 15 | `kill pid` | terminate | yes |
| `SIGHUP` | 1 | closing the terminal | terminate | yes |
| `SIGTSTP` | | Ctrl-Z | stop (pause) | yes |
| `SIGSTOP` | | `kill -STOP pid` | stop | no |
| `SIGCONT` | | `fg`, `bg` | continue a stopped process | yes |
| `SIGKILL` | 9 | `kill -KILL pid` | terminate | no |

:::

A program that installs a handler for `SIGINT`, for example to save its state, will not stop on Ctrl-C; Ctrl-\\ (`SIGQUIT`) or `kill` may still end it. `SIGTERM` is the polite request to exit, letting the program clean up. `SIGKILL` cannot be caught or ignored and always ends the process at once, which can leave temporary files and child processes behind, so it is the last resort. A process killed by signal $n$ reports the exit status $128+n$: after `kill -TERM`, `wait` returns $143$.

::: {#def-job-control .definition name="Jobs and job control"}

A *job* is a pipeline started from an interactive shell. `cmd &` starts it in the *background* and returns the prompt at once; `$!` is its process id. Ctrl-Z stops the foreground job. Then

- `jobs` lists the jobs with their numbers;
- `fg %n` continues job `n` in the foreground, `bg %n` in the background;
- `kill %n` signals job `n` without knowing its process id;
- `wait [pid]` waits until a child process (by default every background child) finishes.

:::

::: {#fig-signals-and-job-control-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (fg) at (0,0) {foreground};
\node[box] (st) at (4,1.2) {stopped};
\node[box] (bg) at (4,-1.2) {background};
\node[hl box] (dead) at (8,0) {terminated};
\draw[->] (fg) -- node[lab, above left] {Ctrl-Z} (st);
\draw[->] (st) -- node[lab, right] {\texttt{bg}} (bg);
\draw[->] (st.west) .. controls (2.2,0.7) .. node[lab, below] {\texttt{fg}} (fg.north east);
\draw[->] (bg.west) .. controls (2.2,-0.7) .. node[lab, above] {\texttt{fg}} (fg.south east);
\draw[->] (fg.south) .. controls (0,-2.2) and (6.5,-2.2) .. node[lab, below] {Ctrl-C, exit} (dead.south);
\draw[->] (bg) -- node[lab, below right] {\texttt{kill \%n}} (dead);
\draw[->] (st) -- node[lab, above right] {\texttt{kill -KILL}} (dead);
\node[tick] at (0,-0.75) {\texttt{cmd}};
\node[tick] at (4,-1.95) {\texttt{cmd \&}};
\end{tikzpicture}
\end{center}
```

The states of a job and the keys and commands that move it between them

:::

Background jobs are still children of the shell: closing the terminal sends them `SIGHUP`, which ends them. `nohup cmd &` starts a command that ignores `SIGHUP` (its output goes to `nohup.out`), and `disown` detaches a job that is already running; a terminal multiplexer is the more convenient solution (@def-tmux).

`kill -0 pid` sends no signal but still reports, through its exit status, whether the process exists and may be signalled, which a script can use to wait for a process that is not its own child.

::: {#def-trap .definition name="trap"}

`trap 'commands' SIG...` makes a script run `commands` when it receives one of the listed signals; the pseudo-signal `EXIT` stands for the script's end, however it ends. The usual use is cleanup:

```bash
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
```

removes the temporary file whether the script finishes, fails under `set -e` or is interrupted with Ctrl-C.

:::
