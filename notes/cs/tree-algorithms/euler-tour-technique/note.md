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

Let $d(u)$ be the sum of values on the path from the root to $u$. Changing $a_v$ by $\delta$ adds $\delta$ to $d(u)$ for every $u$ in the subtree of $v$, a *range update* over $[\mathrm{tin}(v),\mathrm{tout}(v))$. A Fenwick tree over the difference array does it, and $d(u)$ is a prefix sum. Both operations take $O(\log n)$.

:::

**Indices in the program.** A Fenwick tree (@sec-cs-range-queries-fenwick-trees) counts from $1$, and $\operatorname{add}(0,\delta)$ never ends; $\mathrm{tin}$ counts from $0$. So vertex $v$ sits at index $\mathrm{tin}(v)+1$.

- Point add at $v$, subtree sum of $v$: $\operatorname{add}(\mathrm{tin}(v)+1,\delta)$, and the sum is $\operatorname{prefix}(\mathrm{tout}(v))-\operatorname{prefix}(\mathrm{tin}(v))$.
- Add to the subtree of $v$, value at $u$: $\operatorname{add}(\mathrm{tin}(v)+1,\delta)$ and $\operatorname{add}(\mathrm{tout}(v)+1,-\delta)$, and the value is $\operatorname{prefix}(\mathrm{tin}(u)+1)$.

The second add does nothing when $\mathrm{tout}(v)=n$. The point value is the sum of all $\delta$ added to subtrees that contain $u$. For path sums, start by adding every $a_v$ in this way.

In pseudocode, one DFS fills $\mathrm{tin}$, $\mathrm{tout}$ and the array $B$ with $B[\mathrm{tin}(v)]=a_v$, and a subtree sum is a range sum of $B$.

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

Writing each vertex twice (once on entry, once on exit, with $\pm$ signs) turns a root-to-vertex path into a prefix of the array, which allows a path between two vertices to be handled with the lowest common ancestor (@sec-cs-tree-algorithms-lowest-common-ancestor). Ordering children heavy-first gives the layout of heavy-light decomposition (@sec-cs-tree-algorithms-heavy-light-decomposition). The DFS must be iterative on deep trees.
