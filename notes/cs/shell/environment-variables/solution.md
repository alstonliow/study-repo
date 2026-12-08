<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-marco-polo-code" status="draft"}
```{.bash}
# A function runs in the current shell, so it may change its directory and
# set a variable that the next function call still sees.
marco() {
    MARCO_DIR=$(pwd)
}

polo() {
    cd "$MARCO_DIR"
}
```

The quotes in `cd "$MARCO_DIR"` keep a name with spaces as one argument (@cpt-quoting). A script could not do this: run as a separate process, its `cd` would change only its own directory.
:::
