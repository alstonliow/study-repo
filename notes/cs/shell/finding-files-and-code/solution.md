<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-missing-newest-file-code" status="draft"}
```{.bash}
newest_file() {
    # ls -t sorts its arguments by modification time, newest first.
    find "$1" -type f -exec ls -1t {} + | head -n 1
}
```

`-type f` keeps only regular files, and `-exec ... {} +` passes the names to `ls` as arguments, so names with spaces arrive intact (@cmd-xargs explains the same problem for `xargs`). With very many files `find` splits them over several `ls` calls, each sorted on its own; then the newest file of each batch would have to be compared again. Listing all files by recency is the same command without `head`.
:::
