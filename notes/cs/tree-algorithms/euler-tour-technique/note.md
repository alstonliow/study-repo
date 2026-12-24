---
title: "Euler Tour Technique"
sources: []
requires: [cs/graph-algorithms/depth-first-search, cs/range-queries/fenwick-trees]
aliases: [cs/range-queries/euler-tour-technique]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES tree-query problems, in our own wording. TODO: add a source. This note is about flattening a tree by a DFS; see cs/advanced-data-structures/euler-tour-trees for the dynamic data structure. -->

A depth-first search of a rooted tree writes its vertices in a line so that every subtree becomes a contiguous interval. Subtree questions then become *range* questions on an array, which a Fenwick tree or segment tree answers.

::: {#def-euler-tin-tout .definition name="Entry and exit times"}

Run a DFS from the root and keep a counter. Let $\mathrm{tin}(v)$ be the counter value when $v$ is entered (counter then increased) and $\mathrm{tout}(v)$ the counter value when $v$ is left, so that the vertices of the subtree of $v$ are exactly those with $\mathrm{tin}(v)\le \mathrm{tin}(u)<\mathrm{tout}(v)$.

:::

::: {#thm-euler-ancestor .theorem name="Ancestor test"}

Vertex $u$ lies in the subtree of $v$ if and only if
$$\mathrm{tin}(v)\le\mathrm{tin}(u)<\mathrm{tout}(v).$$

:::

::: {.proof}

1. A DFS enters the vertices of the subtree of $v$ after entering $v$ and before leaving $v$, and nothing else is entered in between.

2. So the subtree gets the consecutive numbers $\mathrm{tin}(v),\dots,\mathrm{tout}(v)-1$.

3. A vertex outside the subtree is entered before $v$ or after $v$ is left, so its number lies outside the interval. $\square$

:::

::: {#exm-euler-subtree .example name="Subtree sum with point updates"}

Store $a_v$ at index $\mathrm{tin}(v)$ of a Fenwick tree. The sum of the subtree of $v$ is the range sum over $[\mathrm{tin}(v),\mathrm{tout}(v))$, and changing $a_v$ is a point update, each in $O(\log n)$.

:::

::: {#exm-euler-path .example name="Root-to-vertex path sums with point updates"}

Let $d(u)$ be the sum of values on the path from the root to $u$. Changing $a_v$ by $\delta$ adds $\delta$ to $d(u)$ for every $u$ in the subtree of $v$, a *range update* over $[\mathrm{tin}(v),\mathrm{tout}(v))$. Use a Fenwick tree over the difference array: the query $d(u)$ is then a prefix sum at $\mathrm{tin}(u)$. Both operations take $O(\log n)$.

:::

The two steps are a DFS that fills $\mathrm{tin}$, $\mathrm{tout}$ and the array $B$ with $B[\mathrm{tin}(v)]=a_v$, and a range sum.

```{=latex}
\begin{algorithm}
\caption{Euler tour and subtree sum}
\begin{algorithmic}
\INPUT Rooted tree with values $a_v$, a global counter $c\gets 0$, an array $B$
\PROCEDURE{DFS}{$v$}
    \STATE $\mathrm{tin}(v)\gets c$; $B[c]\gets a_v$; $c\gets c+1$
    \FORALL{child $u$ of $v$}
        \STATE DFS$(u)$
    \ENDFOR
    \STATE $\mathrm{tout}(v)\gets c$
\ENDPROCEDURE
\PROCEDURE{SubtreeSum}{$v$}
    \RETURN $B[\mathrm{tin}(v)]+\dots+B[\mathrm{tout}(v)-1]$
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
```

::: {#fig-euler-tour-technique-1 .animation}
The tree of @exm-euler-tour-1: the DFS writes every vertex into $B$ and closes its interval, then the sum over the subtree of $5$ is one range.
:::

Writing each vertex twice (once on entry, once on exit, with $\pm$ signs) turns a root-to-vertex path into a prefix of the array, which allows a path between two vertices to be handled with the lowest common ancestor (@sec-cs-tree-algorithms-lowest-common-ancestor). Ordering children heavy-first gives the layout of heavy-light decomposition (@sec-cs-range-queries-heavy-light-decomposition). The DFS must be iterative on deep trees.
