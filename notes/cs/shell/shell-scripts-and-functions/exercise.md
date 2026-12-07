<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q10 origin="external" source="missing26-1-q10"}

What happens if you add `-x` to the `set` flags in a script? Try it with
a simple script and observe the output. See [The Set
Builtin](https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html).

:::

::: {.problem #prob-missing26-2-q1 origin="external" source="missing26-2-q1"}

You might see commands like `cmd --flag -- --notaflag`. The `--` is a special argument that tells the program to stop parsing flags. Everything after `--` is treated as a positional argument. Why might this be useful? Try running `touch -- -myfile` and then removing it without `--`.

:::

::: {#prob-missing-describe-path-code .problem .coding origin="adapted" source="missing26-1-q8" tags="test,conditionals"}
Write a Bash function `describe PATH` that tests its argument (@def-shell-conditionals) and prints one word: `file` for a regular file, `directory` for a directory, `missing` if nothing exists at that path, and `other` for anything else. It returns status $0$, except $1$ for `missing`. The path may contain spaces.

```{.bash .starter}
describe() {
    return 1
}
```

```{.bash .tests}
test_file_and_directory() {
    touch "a file"
    mkdir "a dir"
    [[ "$(describe "a file")" == file ]] || { echo "a file: $(describe "a file")" >&2; return 1; }
    [[ "$(describe "a dir")" == directory ]] || { echo "a dir: $(describe "a dir")" >&2; return 1; }
}

test_missing() {
    local got
    got=$(describe "no such thing")
    local status=$?
    [[ "$got" == missing && $status -eq 1 ]] || { echo "got: $got, status $status" >&2; return 1; }
}

test_other() {
    mkfifo pipe
    [[ "$(describe pipe)" == other ]] || { echo "pipe: $(describe pipe)" >&2; return 1; }
}
```
:::
