<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing20-8-q1 origin="external" source="missing20-8-q1"}

Most makefiles provide a target called `clean`. This isn't intended
to produce a file called `clean`, but instead to clean up any files
that can be re-built by make. Think of it as a way to "undo" all of
the build steps. Implement a `clean` target for the `paper.pdf`
`Makefile` above. You will have to make the target
[phony](https://www.gnu.org/software/make/manual/html_node/Phony-Targets.html).
You may find the [`git
ls-files`](https://git-scm.com/docs/git-ls-files) subcommand useful.
A number of other very common make targets are listed
[here](https://www.gnu.org/software/make/manual/html_node/Standard-Targets.html#Standard-Targets).

:::
