<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-describe-path-code" status="draft"}
```{.bash}
describe() {
    if [ -f "$1" ]; then
        echo file
    elif [ -d "$1" ]; then
        echo directory
    elif [ -e "$1" ]; then
        echo other            # exists, but neither: a pipe, a socket, a device
    else
        echo missing
        return 1
    fi
}
```

The order matters: `-e` is true for every kind of file, so it is tested last. Without the quotes in `"$1"` a path with a space would split into two words and `[` would report an error.
:::
