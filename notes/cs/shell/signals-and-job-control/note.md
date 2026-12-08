---
title: "Signals and Job Control"
sources: [missing26-2]
requires: [cs/shell/shell-scripts-and-functions]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 (signals, job control, `trap`); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-signals-from-the-shell to cpt-signals-from-the-shell, def-common-signals to cpt-common-signals, def-job-control to cpt-job-control, def-trap to cmd-trap. -->

Pressing Ctrl-C usually stops a running program, but not always. The reason is that Ctrl-C does not stop anything by itself: it makes the shell send the program a message, and the program decides how to react.

## Signals and jobs

::: {#cpt-signals-from-the-shell .concept name="Signals, as the shell user sees them" related="def-signal"}

A *signal* is a small numbered message sent to a process, a software interrupt. When a process receives one it stops what it is doing and, depending on the signal and on the handlers it installed, ignores it, runs a handler and continues, stops, or terminates. How the kernel delivers signals and how a C program handles them is the subject of @sec-cs-exceptional-control-flow-signals.

:::

::: {#cpt-common-signals .concept name="Common signals"}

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

`SIGTERM` is the polite request to exit, letting the program clean up. `SIGKILL` cannot be caught or ignored and always ends the process at once, which can leave temporary files and child processes behind, so it is the last resort. A process killed by signal $n$ reports the exit status $128+n$ (@cpt-exit-status).

:::

::: {#cpt-job-control .concept name="Jobs and job control"}

A *job* is a pipeline started from an interactive shell. `cmd &` starts it in the *background* and returns the prompt at once; `$!` is its process id. Ctrl-Z stops the foreground job, and `fg` and `bg` continue it in the foreground or background.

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


## Commands

::: {#cmd-kill .command name="kill"}

`kill [-<SIG>] <pid | %n>...` sends a signal (default `SIGTERM`) to a process, or to job `n` without knowing its process id.

`-l`
: list the signals

`-0`
: send no signal, but report through the exit status whether the process exists and may be signalled

`-KILL`, `-STOP`, `-INT`
: send that signal instead

:::

::: {#cmd-jobs .command name="jobs, fg, bg, wait"}

`jobs` lists the jobs with their numbers. `fg %<n>` continues job `n` in the foreground, `bg %<n>` in the background, and `wait [<pid>]` waits until a child process (by default every background child) finishes and returns its status.

:::

::: {#cmd-trap .command name="trap"}

`trap '<commands>' <SIG>...` makes a script run `commands` when it receives one of the listed signals; the pseudo-signal `EXIT` stands for the script's end, however it ends. The usual use is cleanup:

`trap 'rm -f "$tmp"' EXIT`
: removes the temporary file whether the script finishes, fails under `set -e` or is interrupted with Ctrl-C

:::

::: {#cmd-nohup .command name="nohup, disown"}

`nohup <cmd> &` starts a command that ignores `SIGHUP`, so it survives closing the terminal (its output goes to `nohup.out`); `disown` detaches a job that is already running. A terminal multiplexer is the more convenient solution (@cpt-tmux).

:::

## Walkthrough

::: {#ses-signals-demo .session name="Stopping a background job, and cleaning up"}

A background `sleep` is started, checked and killed; `wait` returns its status as $128+15$ (@cpt-common-signals). Afterwards `kill -0` finds no such process:

```
$ sleep 100 & pid=$!; jobs
[1]+  Running                 sleep 100 &
$ kill -0 $pid; echo $?
0
$ { kill $pid; wait $pid; } 2>/dev/null; echo $?
143
$ kill -0 $pid 2>/dev/null; echo $?
1
$ cat t.sh
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
test -e "$tmp" && echo "temp file exists"
$ bash t.sh
temp file exists
$ bash -c 'trap "echo caught" INT; kill -INT $$; echo after'
caught
after
$ { bash -c 'kill -KILL $$'; } 2>/dev/null; echo $?
137
$ kill -l | head -3
 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 4) SIGILL
 5) SIGTRAP	 6) SIGABRT	 7) SIGEMT	 8) SIGFPE
 9) SIGKILL	10) SIGBUS	11) SIGSEGV	12) SIGSYS
```

The script `t.sh` created a temporary file, registered its removal with `trap ... EXIT` and ended; the file was removed by the trap. The last commands show that a handler for `SIGINT` keeps the program alive (`caught`, then `after`), that `SIGKILL` ends a shell with status $137 = 128+9$, and the beginning of the list of signals of this system (numbers differ between systems).

:::

## Pitfalls

::: {#pit-sigkill-first .pitfall name="kill -9 as the first move"}

`SIGKILL` gives the program no chance to clean up and can leave lock files and child processes behind. Try `SIGTERM`, then `SIGINT`, and `-KILL` last.

:::

::: {#pit-background-hangup .pitfall name="Background jobs die with the terminal"}

Closing the terminal sends `SIGHUP` to its jobs. Use `nohup`, `disown` or a multiplexer for anything long.

:::

::: {#pit-trap-single-quotes .pitfall name="Double quotes in trap"}

`trap "rm $tmp" EXIT` expands `$tmp` when the trap is set, not when it runs; with single quotes the command is expanded at the time of the signal.

:::

::: {.callout-note collapse="true" title="Optional: the number 128 + n"}

Shells report a process killed by signal $n$ as status $128+n$, so a status of 130 usually means Ctrl-C and 143 `SIGTERM`.

:::
