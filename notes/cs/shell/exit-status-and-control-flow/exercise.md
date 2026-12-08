<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q6 origin="external" source="missing26-1-q6"}

`$?` holds the exit status of the last command (0 = success). `&&` runs
the next command only if the previous succeeded; `||` runs it only if
the previous failed. Write a one-liner that creates `/tmp/mydir` only if
it doesn't already exist. See [Exit
Status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html).

:::

::: {#prob-missing-run-until-fail-code .problem .coding origin="adapted" source="missing26-2-q5" tags="exit-status,loops,redirection"}
A command fails only rarely, and to debug it we want the output of a failing run. Write a Bash function `run_until_fail` that takes a command with its arguments, `run_until_fail CMD ARGS...`, and runs it again and again until it exits with a nonzero status (@cpt-exit-status). It then prints everything the failing run wrote, standard output and standard error together in the order written, followed by the line `failed after N runs`, where `N` counts all runs including the failing one.

```{.bash .starter}
run_until_fail() {
    return 1
}
```

```{.bash .tests}
# Fails on its third call; keeps its count in a file so that it works however it is run.
flaky() {
    local n
    n=$(( $(cat count 2>/dev/null || echo 0) + 1 ))
    echo "$n" > count
    echo "run $n"
    if [ "$n" -eq 3 ]; then
        echo "oops" >&2
        return 1
    fi
}

test_reports_failing_run() {
    local got want
    got=$(run_until_fail flaky)
    want=$'run 3\noops\nfailed after 3 runs'
    [[ "$got" == "$want" ]] || { echo "got: $got" >&2; return 1; }
}

test_first_run_fails() {
    local got
    got=$(run_until_fail false)
    [[ "$got" == "failed after 1 runs" ]] || { echo "got: $got" >&2; return 1; }
}
```
:::
