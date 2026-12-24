---
title: "Interactive Problems"
sources: []
requires: [cs/sorting/binary-search]
aliases: [cs/algorithm-patterns/interactive-problems]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

An *interactive* problem hides the input: the program asks queries, reads answers and must identify the hidden object within a query budget $q$. Output must be flushed after every query.

The budget fixes the method, so it is the first thing to read. A budget of $\lceil\log_2 N\rceil$ points to binary search on the answer; about $N$ queries point to learning one element per query; $2N$ points to two passes. Information-theoretically, $q$ yes/no answers distinguish at most $2^q$ objects, so a budget below $\log_2(\text{number of candidates})$ is impossible.

::: {#prp-interactive-binary .proposition name="Search with a monotone oracle"}

If a query "is the answer at most $x$?" is monotone in $x$, the hidden value in $[1,N]$ is found with $\lceil\log_2N\rceil$ queries by the usual halving.

:::

::: {#exm-interactive-bits .example name="Learning a hidden bit string"}

To find an unknown $n$-bit string $s$ when a query returns a number computed from a chosen string $t$ (for example how many positions agree), query $t=0\dots0$ and then change one position at a time: the answer changes by $\pm1$ exactly according to $s_i$. This uses $n+1$ queries. A comparison oracle on a hidden permutation is handled the same way, by inserting elements one by one with a binary search among those already placed, for $O(n\log n)$ queries.

:::

Test with a local judge that holds the hidden object, counts queries and rejects any beyond the limit.
