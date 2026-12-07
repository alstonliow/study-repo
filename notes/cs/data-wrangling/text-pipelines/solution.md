<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-top-extensions-code" status="draft"}
```{.bash}
top_extensions() {
    find "$1" -type f |
        awk -F/ '{
            name = $NF                      # the last path component
            if (name ~ /^\./) name = substr(name, 2)
            i = match(name, /\.[^.]*$/)     # the last dot and what follows
            if (i > 0 && i < length(name)) print substr(name, i + 1)
        }' |
        sort | uniq -c |
        sort -k1,1nr -k2,2 |
        head -n "$2" |
        awk '{ print $1, $2 }'
}
```

This is the top-$k$ idiom (@def-top-k-idiom): `sort | uniq -c` counts equal lines, the second `sort` orders by count descending (`-k1,1nr`) and breaks ties by the extension (`-k2,2`), and the last `awk` removes the padding `uniq -c` puts before the counts. Dropping one leading dot makes `.bashrc` a name without a dot, while `.cache/i.md` still counts as `md`.
:::
