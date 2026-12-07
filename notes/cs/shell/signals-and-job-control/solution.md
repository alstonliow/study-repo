<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-pidwait-code" status="draft"}
```{.bash}
pidwait() {
    # kill -0 only checks that the process exists (and may be signalled).
    while kill -0 "$1" 2>/dev/null; do
        sleep 0.1
    done
}
```

Each check costs one system call, and between checks the shell sleeps, so a long wait uses almost no CPU time; the price is that `pidwait` may return up to $0.1$ s after the process ends. A finished child of the calling shell counts as gone only once the shell has collected its status, which Bash does by itself when the child exits (@def-job-control).
:::
