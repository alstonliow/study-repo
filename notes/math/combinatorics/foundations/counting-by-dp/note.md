---
title: "Counting by Dynamic Programming"
sources: []
requires: [math/combinatorics/foundations/sum-and-product-rules]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Many "count the objects" tasks are answered by a table indexed by a small state, where each entry counts the partial objects reaching that state.

::: {#prp-count-dp .proposition name="Counting recurrence"}

Let $f(S)$ be the number of ways to complete a partial object in state $S$. If every complete object arises from a unique sequence of choices, so that the sets of completions after different choices are disjoint, then by the sum rule $f(S)=\sum_{c}f(\delta(S,c))$ over the choices $c$, with $f=1$ on terminal states. The table is filled in an order where $\delta(S,c)$ comes before $S$.

:::

The design question is the state: it must record exactly what later choices depend on, and nothing more.

::: {#exm-count-dp-games .example name="Distribution of outcomes of a game"}

For a tournament where each of $\binom n2$ matches is won by either side, the number of tournaments in which player $i$ has $w_i$ wins is counted by processing players in order and tracking the vector of remaining wins; sorting the score sequence and tracking how many players have each remaining count makes the state small. For a game with $n$ rounds and two outcomes per round, the count of histories with a given total is $\sum$ over the previous total, as in the recurrence $f(r,t)=f(r-1,t)+f(r-1,t-1)$.

:::

::: {#exm-count-dp-permutations .example name="Collecting-numbers style statistics of permutations"}

The number of permutations of $n$ with a given number of "rounds" (maximal runs where $k+1$ comes after $k$) is found by inserting the values $n,n-1,\dots$ one at a time: inserting a value either lies to the left of its successor, which keeps the count, or to the right, which adds one. The state is (values inserted, rounds so far), giving an $O(n^2)$ table.

:::

When the answer is huge, compute modulo a prime; when the recurrence is linear with fixed order, a transfer matrix (`math/combinatorics/foundations/transfer-matrix-method`) or generating function gives a faster closed form.
