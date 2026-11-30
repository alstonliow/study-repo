---
title: "Small-to-Large Merging"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
status: draft
---

<!-- Added 2026-12-01 for the CSES tree problems (also known as DSU on tree), in our own wording. TODO: add a source. -->

Questions such as "how many distinct colours does each subtree contain?" ask for a set per subtree. Building each set from scratch costs $O(n^2)$ on a path; reusing the largest child's set avoids this.

::: {#def-small-to-large .definition name="Small-to-large merge"}

To merge two containers $A,B$ with $|A|\ge|B|$, insert the elements of $B$ into $A$ one by one and discard $B$. The cost is $|B|$ insertions, that is, the size of the *smaller* container.

:::

::: {#thm-small-to-large .theorem name="Total merging cost"}

If $n$ elements start in singletons and containers are merged only by small-to-large merging, the total number of insertions is at most $n\log_2 n$. With $O(\log n)$-time insertions (an ordered set) the total time is $O(n\log^2 n)$; with hash tables it is $O(n\log n)$ expected.

:::

::: {.proof}

1. Charge each insertion to the element being moved.

2. When an element is moved, the container that holds it at least doubles in size, because it is merged into one of size at least as large.

3. Container sizes never exceed $n$, so an element is moved at most $\log_2 n$ times, and the total is at most $n\log_2 n$. $\square$

:::

::: {#exm-small-to-large-1 .example name="Distinct colours in every subtree"}

Process the vertices in post-order. The set of $v$ starts as $\{\mathrm{colour}(v)\}$, and each child's set is merged in, always moving the smaller into the larger. After the merges the answer for $v$ is the size of its set. Only one set is kept per vertex and children's sets are consumed, so memory stays $O(n)$.

:::

::: {#rmk-small-to-large-1 .remark name="Sack form"}

The same bound holds if one keeps a global array of counters instead of sets: process the light children first and clear their effects, process the heavy child last and *keep* its effects, then add the light subtrees' vertices once more (using the Euler tour of @sec-cs-range-queries-euler-tour-technique to list them). Each vertex is re-added once per light edge above it, so at most $\log_2 n$ times by the doubling argument of Theorem @thm-small-to-large. The structure also works for maps from key to count, to merge multisets, or for merging sorted sequences when answering offline queries.

:::
