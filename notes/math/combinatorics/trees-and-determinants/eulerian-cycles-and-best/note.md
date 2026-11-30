---
title: "Eulerian Cycles and the BEST Theorem"
sources: [mit18212-32]
requires: [math/combinatorics/trees-and-determinants/matrix-tree-theorem, math/discrete/graph/euler-and-hamilton]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 32, in our own wording; proofs written out in steps. -->

Throughout, $G$ is a connected digraph in which every vertex $v$ has in-degree equal to out-degree $d(v)$. An *Eulerian cycle* is a cyclic sequence of all edges in which each edge ends where the next one starts; two sequences that differ by a rotation are the same cycle.

::: {#thm-best .theorem name="BEST theorem (de Bruijn, van Aardenne-Ehrenfest, Smith, Tutte)"}

Let $t_r(G)$ be the number of in-trees of $G$ rooted at a vertex $r$ (it does not depend on $r$). The number of Eulerian cycles of $G$ is
$$
\operatorname{ec}(G)=t_r(G)\prod_{v}(d(v)-1)!.
$$

:::

::: {.proof}

1. Fix an edge $e_0$ leaving $r$. Every Eulerian cycle is rotated in exactly one way to start with $e_0$, so $\operatorname{ec}(G)$ is the number of Eulerian sequences that start with $e_0$.

2. For such a sequence and $v\ne r$ let $\ell(v)$ be the last edge leaving $v$. These edges form an in-tree to $r$. Indeed each $v\ne r$ has one; if they contained a cycle $v_1\to v_2\to\dots\to v_1$, then after the last departure from $v_1$ (to $v_2$) the sequence reaches $v_2\ne r$ and must leave it again (it ends at $r$), so the last departure from $v_2$ is later, and so on around the cycle, a contradiction.

3. *Data.* For an in-tree $T$, choose for each $v\ne r$ an ordering of the edges leaving $v$ with $\ell(v)$ the tree edge of $v$ last ($(d(v)-1)!$ choices), and for $r$ an ordering of its edges starting with $e_0$ ($(d(r)-1)!$ choices). Such data determine a walk from $r$: leave each vertex along the next unused edge in its ordering.

4. This walk is Eulerian. It can only get stuck at $r$ (balanced degrees), so it ends there. Suppose some edge is unused and let $v$ have an unused exit. Then the last exit of $v$, the tree edge $v\to u$, is unused. If $u\ne r$, fewer than $d(u)$ edges entered $u$, so fewer than $d(u)$ left it, and the tree edge of $u$ is unused; continuing along the tree we reach $r$ with an unused edge entering $r$. But the walk ended at $r$, after using all $d(r)$ exits and hence all $d(r)$ entries, a contradiction.

5. By steps 2–4, Eulerian sequences starting with $e_0$ correspond exactly to the pairs (tree, orderings). Counting them gives the formula. $\blacksquare$

:::

::: {#cor-euler-digraph .corollary name="Euler's theorem for digraphs"}

A connected digraph with in-degree equal to out-degree at every vertex has an Eulerian cycle.

:::

::: {.proof}

A connected balanced digraph is strongly connected, so for every $r$ there is an in-tree rooted at $r$. Hence $\operatorname{ec}(G)\ge1$ by @thm-best. $\blacksquare$

:::

::: {#exm-best-k3 .example name="The complete digraph on 3 vertices"}

Take $K_3$ with every edge in both directions: $d(v)=2$ for all $v$ and $t_r=\tau(K_3)=3$, so $\operatorname{ec}=3\cdot(1!)^3=3$ Eulerian cycles. A directed cycle has $d=1$, $t_r=1$ and a single Eulerian cycle.

:::

::: {#fig-eulerian-cycles-and-best-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0.00,0.00) {$1$};
\node[small vertex] (b) at (3.00,0.00) {$2$};
\node[small vertex] (c) at (1.50,2.40) {$3$};
\draw[->] (a) to[bend right=15] node[lab,tick,below] {$1$} (b);
\draw[->] (b) to[bend right=15] node[lab,tick,right] {$2$} (c);
\draw[->] (c) to[bend right=15] node[lab,tick,left] {$3$} (a);
\draw[->,faint] (b) to[bend right=15] (a);
\draw[->,faint] (c) to[bend right=15] (b);
\draw[->,faint] (a) to[bend right=15] (c);
\end{tikzpicture}
\end{center}
```

The complete digraph on $3$ vertices (every edge in both directions). The numbered edges are the first three steps of one of its $3$ Eulerian cycles; the faint edges complete it by going around the other way.

:::
