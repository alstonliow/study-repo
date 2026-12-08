<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-run-until-fail-code" status="draft"}
```{.bash}
run_until_fail() {
    local n=0 out
    out=$(mktemp) || return 1
    # Each run overwrites the file, so after the loop it holds the failing run.
    while "$@" > "$out" 2>&1; do
        n=$((n + 1))
    done
    n=$((n + 1))           # count the failing run too
    cat "$out"
    rm -f "$out"
    echo "failed after $n runs"
}
```

`> "$out" 2>&1` sends both streams into one file (@cpt-redirection): first standard output is redirected, then standard error is made a copy of it. The `while` loop runs as long as its condition command succeeds (@cpt-shell-conditionals).
:::
