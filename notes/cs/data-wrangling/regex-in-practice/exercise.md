<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-9-q5 origin="external" source="missing26-9-q5"}

Practice regex search-and-replace in your IDE or text editor by replacing the `-` [Markdown bullet markers](https://spec.commonmark.org/0.31.2/#bullet-list-marker) with `*` bullet markers in [these lecture notes](https://raw.githubusercontent.com/missing-semester/missing-semester/refs/heads/master/_2026/code-quality.md). Note that just replacing all the "-" characters in the file would be incorrect, as there are many uses of that character that are not bullet markers.

:::

::: {.problem #prob-missing26-9-q6 origin="external" source="missing26-9-q6"}

Write a regex to capture from JSON structures of the form `{"name": "Alyssa P. Hacker", "college": "MIT"}` the name (e.g., `Alyssa P. Hacker`, in this example). Hint: in your first attempt, you might end up writing a regex that extracts `Alyssa P. Hacker", "college": "MIT`; read about greedy quantifiers in the [Python regex docs](https://docs.python.org/3/library/re.html) to figure out how to fix it.

1. Make the regex pattern work even in situations where the name has a `"` character in it (double quotes can be escaped in JSON with `\"`).

1. We do **not** recommend using regular expressions for sophisticated parsing problems in practice. Figure out how to use your programming language's JSON parser for this task. Write a command-line program that takes as input, on stdin, a JSON structure of the form described above, and output, on stdout, the name. You should only need a couple lines of code to do this. In Python, you can do it easily in one line of code beyond `import json`.

:::

::: {#prob-missing-aaa-endings-code .problem .coding origin="adapted" source="missing20-4-q2" tags="grep,sed,regex,pipelines"}
A word list has one word per line. Write a Bash function `aaa_endings FILE K` that considers the words containing at least three letters `a`, upper or lower case, and not ending in `'s`, and prints the `K` most common *endings* among them, an ending being the last two letters in lower case. Print one ending per line as `COUNT ENDING`, by count, largest first, and equal counts in byte order of the ending.

```{.bash .starter}
aaa_endings() {
    return 1
}
```

```{.bash .tests}
make_words() {
    printf '%s\n' banana Alabama "Alabama's" caravan Canada Panama lasagna Bahamas apple salsa alfalfa > words
}

test_top_two() {
    make_words
    local got want
    got=$(aaa_endings words 2)
    want=$'2 ma\n2 na'
    [[ "$got" == "$want" ]] || { echo "got: $got" >&2; return 1; }
}

test_all_endings() {
    make_words
    local got want
    got=$(aaa_endings words 10)
    want=$'2 ma\n2 na\n1 an\n1 as\n1 da\n1 fa'
    [[ "$got" == "$want" ]] || { echo "got: $got" >&2; return 1; }
}
```
:::
