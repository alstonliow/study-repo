<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing20-8-q3 origin="external" source="missing20-8-q3"}

Git can act as a simple CI system all by itself. In `.git/hooks`
inside any git repository, you will find (currently inactive) files
that are run as scripts when a particular action happens. Write a
[`pre-commit`](https://git-scm.com/docs/githooks#_pre_commit) hook
that runs `make paper.pdf` and refuses the commit if the `make`
command fails. This should prevent any commit from having an
unbuildable version of the paper.

:::
