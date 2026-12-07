<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q3 origin="external" source="missing26-1-q3"}

In the command `find ~/Downloads -type f -name "*.zip" -mtime +30`, the
`*.zip` is a "glob". What is a glob? Create a test directory with some
files and experiment with patterns like `ls *.txt`, `ls file?.txt`, and
`ls {a,b,c}.txt`. See [Pattern
Matching](https://www.gnu.org/software/bash/manual/html_node/Pattern-Matching.html)
in the Bash manual.

:::

::: {.problem #prob-missing26-1-q4 origin="external" source="missing26-1-q4"}

What's the difference between `'single quotes'`, `"double quotes"`, and
`$'ANSI quotes'`? Write a command that echoes a string containing a
literal `$`, a `!`, and a newline character. See
[Quoting](https://www.gnu.org/software/bash/manual/html_node/Quoting.html).

:::

::: {.problem #prob-missing26-1-q11 origin="external" source="missing26-1-q11"}

Write a command that copies a file to a backup with today's date in the
filename (e.g., `notes.txt` → `notes_2026-01-12.txt`). (Hint: `$(date
+%Y-%m-%d)`). See [Command
Substitution](https://www.gnu.org/software/bash/manual/html_node/Command-Substitution.html).

:::
