<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q18 origin="external" source="missing26-1-q18"}

Dissect the SSH log pipeline from the lecture: what does each step do?
Then build something similar to find your most-used shell commands from
`~/.bash_history` (or `~/.zsh_history`).

:::

::: {#prob-missing-top-extensions-code .problem .coding origin="adapted" source="missing26-1-q13" tags="pipelines,awk,sort,uniq"}
Write a Bash function `top_extensions DIR K` that prints the `K` most common file extensions among the regular files below `DIR`, one per line as `COUNT EXT` with a single space. The extension of a file is the part of its name after the last dot; a name without a dot, a name whose only dot is its first character (such as `.bashrc`) and a name ending in a dot have none and are not counted. Order by count, largest first, and equal counts by extension in byte order.

```{.bash .starter}
top_extensions() {
    return 1
}
```

```{.bash .tests}
make_tree() {
    mkdir -p t/sub t/.cache
    touch t/a.txt t/b.txt t/sub/c.md t/sub/d.txt t/e.md t/f.py t/g t/.hidden t/h.tar.gz t/.cache/i.md
}

test_top_three() {
    make_tree
    local got want
    got=$(top_extensions t 3)
    want=$'3 md\n3 txt\n1 gz'
    [[ "$got" == "$want" ]] || { echo "got: $got" >&2; return 1; }
}

test_all() {
    make_tree
    local got want
    got=$(top_extensions t 10)
    want=$'3 md\n3 txt\n1 gz\n1 py'
    [[ "$got" == "$want" ]] || { echo "got: $got" >&2; return 1; }
}
```
:::
