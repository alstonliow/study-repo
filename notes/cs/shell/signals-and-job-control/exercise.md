<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-2-q6 origin="external" source="missing26-2-q6"}

Start a `sleep 10000` job in a terminal, background it with `Ctrl-Z` and continue its execution with `bg`. Now use [`pgrep`](https://www.man7.org/linux/man-pages/man1/pgrep.1.html) to find its pid and [`pkill`](https://man7.org/linux/man-pages/man1/pgrep.1.html) to kill it without ever typing the pid itself. (Hint: use the `-lf` flags).

:::

::: {#prob-missing-pidwait-code .problem .coding origin="adapted" source="missing26-2-q7" tags="kill,processes,polling"}
The builtin `wait` only waits for children of the current shell. Write a Bash function `pidwait PID` that waits until the process with that id has finished, for any process. Use `kill -0 PID`, which sends no signal but exits with a nonzero status when no such process exists, and `sleep` between checks so as not to waste CPU time. If there is no such process, `pidwait` returns at once.

```{.bash .starter}
pidwait() {
    return 1
}
```

```{.bash .tests}
test_waits_for_process() {
    sleep 1 &
    local pid=$!
    pidwait "$pid"
    if kill -0 "$pid" 2>/dev/null; then
        echo "process $pid still running" >&2
        return 1
    fi
}

test_waits_for_whole_process() {
    ( sleep 1; echo done > marker ) &
    pidwait $!
    [[ -f marker ]] || { echo "returned before the process finished" >&2; return 1; }
}
```
:::
