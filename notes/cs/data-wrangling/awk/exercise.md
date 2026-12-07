<!-- Exercises from MIT Missing Semester (CC BY-NC-SA 4.0), statements verbatim; solutions deferred. -->

::: {.problem #prob-missing26-1-q17 origin="external" source="missing26-1-q17"}

`awk` can filter lines based on column values and manipulate output.
For example, `awk '$3 ~ /pattern/ {$4=""; print}'` prints only lines
where the third column matches `pattern`, while omitting the fourth
column. Write an `awk` command that prints only lines where the second
column is greater than 100, and swaps the first and third columns. Test
with: `printf 'a 50 x\nb 150 y\nc 200 z\n'`

:::
