<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q14 origin="external" source="missing26-1-q14"}

`xargs` converts lines from stdin into command arguments. Use `find` and
`xargs` together (not `find -exec`) to find all `.sh` files in a
directory and count the lines in each with `wc -l`. Bonus: make it
handle filenames with spaces. (Hint: `-print0` and `-0`). See `man
xargs`.

:::

::: {#prob-missing-newest-file-code .problem .coding origin="adapted" source="missing26-2-q8" tags="find,ls,mtime"}
Write a Bash function `newest_file DIR` that prints the path of the most recently modified regular file anywhere below the directory `DIR`, as `find` (@cmd-find) would print it, starting with `DIR/`. File names may contain spaces (but not newlines). If there is no file, it prints nothing.

```{.bash .starter}
newest_file() {
    return 1
}
```

```{.bash .tests}
test_finds_newest_in_subdirectory() {
    mkdir -p d/sub/deeper
    touch -t 202001010000 "d/old file.txt"
    touch -t 202301010000 "d/sub/new file.txt"
    touch -t 202101010000 d/sub/deeper/middle.txt
    local got
    got=$(newest_file d)
    [[ "$got" == "d/sub/new file.txt" ]] || { echo "got: $got" >&2; return 1; }
}

test_ignores_directories() {
    mkdir -p e
    touch -t 202001010000 e/only.txt
    mkdir e/fresh-dir
    local got
    got=$(newest_file e)
    [[ "$got" == "e/only.txt" ]] || { echo "got: $got" >&2; return 1; }
}
```
:::
