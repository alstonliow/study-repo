<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q7 origin="external" source="missing26-1-q7"}

Why does `cd` have to be built into the shell itself rather than a
standalone program? (Hint: think about what a child process can and
cannot affect in its parent.)

:::

::: {.problem #prob-missing26-2-q3 origin="external" source="missing26-2-q3"}

Process substitution `<(command)` lets you use a command's output as if it were a file. Use `diff` with process substitution to compare the output of `printenv` and `export`. Why are they different? (Hint: try `diff <(printenv | sort) <(export | sort)`).

:::

::: {#prob-missing-marco-polo-code .problem .coding origin="adapted" source="missing26-2-q4" tags="shell-functions,cd"}
Write two Bash functions. `marco` saves the current working directory (@cpt-working-directory); `polo` then changes back to the directory saved by the last `marco`, wherever it is run from. Both must work for directory names containing spaces.

```{.bash .starter}
marco() {
    return 1
}

polo() {
    return 1
}
```

```{.bash .tests}
test_polo_returns() {
    mkdir -p "first dir" second
    cd "first dir" && marco
    local want
    want=$(pwd -P)
    cd ../second && polo
    [[ "$(pwd -P)" == "$want" ]] || { echo "after polo: $(pwd -P)" >&2; return 1; }
}

test_last_marco_wins() {
    mkdir -p a b c
    cd a && marco
    cd ../b && marco
    local want
    want=$(pwd -P)
    cd ../c && polo
    [[ "$(pwd -P)" == "$want" ]] || { echo "after polo: $(pwd -P)" >&2; return 1; }
}
```
:::
