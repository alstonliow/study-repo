---
title: "Dominator Trees"
sources: []
requires: [cs/graph-algorithms/depth-first-search]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

In a directed graph with a root $r$, vertex $u$ *dominates* $v$ if every path from $r$ to $v$ passes through $u$. Dominators answer "which single vertex failure cuts $v$ off from the root".

::: {#def-dominator-tree .definition name="Dominator tree"}

Let every vertex be reachable from $r$. The *immediate dominator* $\operatorname{idom}(v)$ of $v\ne r$ is the dominator of $v$ other than $v$ that is dominated by all other dominators of $v$. The edges $\operatorname{idom}(v)\to v$ form a tree rooted at $r$, the *dominator tree*; $u$ dominates $v$ exactly when $u$ is an ancestor of $v$ in it.

:::

::: {#prp-dominator-semi .proposition name="Computing the tree"}

Number the vertices in DFS preorder from $r$. The *semidominator* $\operatorname{sdom}(v)$ is the smallest-numbered $u$ having a path $u\to\dots\to v$ whose inner vertices are all numbered above $v$. Then $\operatorname{idom}(v)$ is $\operatorname{sdom}(v)$ or $\operatorname{idom}(w)$ for a suitable $w$ on the tree path below it, and all values are computed in $O((n+m)\log n)$ time by processing vertices in decreasing preorder with a union-find that stores path minima (Lengauer–Tarjan).

:::

::: {#exm-dominator-critical .example name="Critical vertices on every route"}

To list every vertex that lies on all paths from $s$ to $t$, build the dominator tree rooted at $s$ and output the ancestors of $t$ (including $s$ and $t$). Vertex $u$ is on every route exactly when it dominates $t$.

:::

For a DAG a shorter method exists: process vertices in topological order and set $\operatorname{idom}(v)$ to the lowest common ancestor, in the tree built so far, of all predecessors of $v$.
