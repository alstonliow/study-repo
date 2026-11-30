---
title: "The Lindström–Gessel–Viennot Lemma"
sources: [mit18212-35, mit18212-36]
requires: [math/combinatorics/foundations/combinations, math/combinatorics/permutations-and-statistics/inversions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 35-36, in our own wording; proofs written out in steps. Totally positive matrices (Lecture 36) are not covered. -->

::: {#def-path-matrix .definition name="Path matrix"}

Let $G$ be a finite acyclic digraph with edge weights $w_e$ (numbers or indeterminates), the weight of a path being the product of its edge weights. Choose sources $A_1,\dots,A_k$ and sinks $B_1,\dots,B_k$. The *path matrix* $M=(M_{ij})$ has $M_{ij}=\sum_{P\colon A_i\to B_j}w(P)$, the total weight of the paths from $A_i$ to $B_j$.

:::

::: {#thm-lgv .theorem name="Lindström–Gessel–Viennot lemma"}

$$
\det M=\sum_{(\sigma;P_1,\dots,P_k)}\operatorname{sgn}(\sigma)\prod_{i=1}^kw(P_i),
$$
summed over all permutations $\sigma\in S_k$ and all families of pairwise vertex-disjoint paths $P_i\colon A_i\to B_{\sigma(i)}$.

:::

::: {.proof}

1. Expanding the determinant, $\det M=\sum_\sigma\operatorname{sgn}(\sigma)\prod_iM_{i\sigma(i)}$ equals the signed weighted sum over *all* pairs $(\sigma;P_1,\dots,P_k)$ with $P_i\colon A_i\to B_{\sigma(i)}$, disjoint or not.

2. We define a weight- and sign-reversing involution on the families that are *not* vertex-disjoint. Let $i$ be the smallest index such that $P_i$ meets another path; let $v$ be the first vertex of $P_i$ lying on another path, and $j\ne i$ the smallest index with $v\in P_j$.

3. Swap the parts of $P_i$ and $P_j$ after $v$. The new family has the same edges, so the same weight, and its permutation is $\sigma\circ(i\ j)$, so the sign is reversed.

4. The same $i$, $v$ and $j$ are selected in the new family. The paths $P_k$, $k\ne i,j$, are unchanged, and the union of the vertices of $P_i,P_j$ is unchanged, so no earlier index starts to meet another path; $P_i$ and $P_j$ still meet at $v$, and the part of $P_i$ before $v$ is unchanged and meets no other path (a path of an acyclic digraph does not meet itself). So the map is an involution without fixed points on non-disjoint families.

5. These families cancel in pairs, leaving the disjoint ones. $\blacksquare$

:::

::: {#cor-lgv-planar .corollary name="Non-crossing lattice paths"}

If the paths can only connect $A_i$ to $B_i$ without meeting when $\sigma=\mathrm{id}$ (for instance in the planar lattice with unit steps right and up, with sources and sinks arranged so that this holds), then $\det M$ is the weighted number of families of vertex-disjoint paths with $P_i\colon A_i\to B_i$.

:::

::: {#exm-lgv .example name="Two non-crossing paths"}

Take lattice paths with steps $(1,0)$ and $(0,1)$, $A_1=(0,1)$, $A_2=(1,0)$, $B_1=(2,3)$, $B_2=(3,3)$. The numbers of paths are $M_{11}=\binom42=6$, $M_{12}=\binom52=10$, $M_{21}=\binom41=4$, $M_{22}=\binom52=10$. Hence $\det M=6\cdot10-10\cdot4=20$ pairs of disjoint paths $A_1\to B_1$, $A_2\to B_2$ (confirmed by direct enumeration).

:::

::: {#fig-lindstrom-gessel-viennot-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[gridline] (0.0,0) -- (0.0,2.40);
\draw[gridline] (0.8,0) -- (0.8,2.40);
\draw[gridline] (1.6,0) -- (1.6,2.40);
\draw[gridline] (2.40,0) -- (2.40,2.40);
\draw[gridline] (0,0.0) -- (2.40,0.0);
\draw[gridline] (0,0.8) -- (2.40,0.8);
\draw[gridline] (0,1.6) -- (2.40,1.6);
\draw[gridline] (0,2.40) -- (2.40,2.40);
\draw[hl] (0.0,0.8) -- (0.0,1.6) -- (0.8,1.6) -- (1.6,1.6) -- (1.6,2.40);
\draw[emph] (0.8,0.0) -- (1.6,0.0) -- (2.40,0.0) -- (2.40,0.8) -- (2.40,1.6) -- (2.40,2.40);
\node[dot] at (0.0,0.8) {}; \node[lab,tick,above left] at (0.0,0.8) {$A_1$};
\node[dot] at (0.8,0.0) {}; \node[lab,tick,above left] at (0.8,0.0) {$A_2$};
\node[dot] at (1.6,2.40) {}; \node[lab,tick,above left] at (1.6,2.40) {$B_1$};
\node[dot] at (2.40,2.40) {}; \node[lab,tick,above left] at (2.40,2.40) {$B_2$};
\end{tikzpicture}
\end{center}
```

One of the $20$ pairs of vertex-disjoint lattice paths $A_1\to B_1$ (highlighted) and $A_2\to B_2$.

:::
