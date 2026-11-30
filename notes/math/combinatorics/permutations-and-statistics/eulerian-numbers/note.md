---
title: "Eulerian Numbers and Increasing Binary Trees"
sources: [mit18212-12]
requires: [math/combinatorics/permutations-and-statistics/descents-and-major-index, math/combinatorics/foundations/catalan-interpretations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 12, in our own wording; proofs written out in steps. -->

::: {#def-eulerian-number .definition name="Eulerian number"}

$A(n,k)$ is the number of permutations of $[n]$ with exactly $k$ descents. (Do not confuse these with the Euler numbers.)

:::

::: {#def-increasing-binary-tree .definition name="Increasing binary tree"}

An *increasing binary tree* on $n$ nodes is a binary tree in which each node has an optional left child and an optional right child, with nodes labelled $1,\dots,n$ so that labels increase along every path away from the root.

:::

::: {#thm-increasing-trees .theorem name="Permutations and increasing binary trees"}

There is a bijection $w\mapsto T_w$ between $S_n$ and increasing binary trees on $n$ nodes, under which the descents of $w$ correspond to the nodes having a left child. Hence $A(n,k)$ is the number of increasing binary trees with $k$ nodes that have a left child.

:::

::: {.proof}

1. Given a sequence of distinct numbers, let its smallest entry $m$ be the root; the entries to the left of $m$ form the left subtree and those to the right the right subtree, built the same way. The labels increase downwards because the root is the minimum of its subtree.

2. The inverse: given a tree, write the left subtree's sequence, then the root, then the right subtree's sequence, recursively. So the map is a bijection, and counts $n!$ trees.

3. Let $w_p=m$ be a node. The entries of its subtree form the maximal interval of positions around $p$ with entries $\ge m$. The node has a left child iff $w_{p-1}$ belongs to this interval, i.e. iff $w_{p-1}>w_p$, i.e. iff $p-1$ is a descent. This identifies the descents with the nodes having a left child. $\blacksquare$

:::

::: {#fig-eulerian-numbers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (v4) at (0.000,-1.800) {$4$};
\node[small vertex, fill=accentLight, draw=accent] (v2) at (0.700,-0.900) {$2$};
\node[small vertex] (v8) at (1.400,-2.700) {$8$};
\node[small vertex, fill=accentLight, draw=accent] (v5) at (2.100,-1.800) {$5$};
\node[small vertex, fill=accentLight, draw=accent] (v1) at (2.800,0.000) {$1$};
\node[small vertex] (v3) at (3.500,-0.900) {$3$};
\node[small vertex] (v9) at (4.200,-2.700) {$9$};
\node[small vertex] (v10) at (4.900,-3.600) {$10$};
\node[small vertex, fill=accentLight, draw=accent] (v6) at (5.600,-1.800) {$6$};
\node[small vertex] (v7) at (6.300,-2.700) {$7$};
\draw (v5)--(v8);
\draw (v2)--(v4);
\draw (v2)--(v5);
\draw (v9)--(v10);
\draw (v6)--(v9);
\draw (v6)--(v7);
\draw (v3)--(v6);
\draw (v1)--(v2);
\draw (v1)--(v3);
\end{tikzpicture}
\end{center}
```

The increasing binary tree of $w=(4,2,8,5,1,3,9,10,6,7)$: the root is the smallest entry, the entries to its left form the left subtree and the entries to its right the right subtree. The highlighted nodes have a left child; they correspond to the descents of $w$.

:::

::: {#thm-eulerian-recurrence .theorem name="Recurrence for Eulerian numbers"}

For $n\ge1$,
$$
A(n+1,k)=(k+1)\,A(n,k)+(n-k+1)\,A(n,k-1).
$$

:::

::: {.proof}

1. Obtain a permutation of $[n+1]$ by inserting $n+1$ into one of the $n+1$ slots of some $w\in S_n$ with $d$ descents.

2. Inserting into a descent slot ($w_i>n+1>w_{i+1}$ replaces the descent $w_i>w_{i+1}$ by a new one) or at the end does not change the number of descents: $d+1$ slots.

3. Inserting into an ascent slot or at the beginning creates one new descent: $(n-1-d)+1=n-d$ slots.

4. A permutation with $k$ descents therefore comes from $w$ with $d=k$ (in $k+1$ ways) or $d=k-1$ (in $n-k+1$ ways). $\blacksquare$

:::

::: {#exm-eulerian-triangle .example name="The Eulerian triangle"}

Rows $n=1,\dots,5$: $1;\ 1,1;\ 1,4,1;\ 1,11,11,1;\ 1,26,66,26,1$. For instance $26=4\cdot1+2\cdot11$ in row $5$: $A(5,1)=(1+1)A(4,1)+(4-1+1)A(4,0)=2\cdot11+4\cdot1=26$. The rows are palindromic, $A(n,k)=A(n,n-1-k)$, since reversing a permutation turns descents into ascents.

:::
