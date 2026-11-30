---
title: "The Matrix Tree Theorem"
sources: [mit18212-26, mit18212-28, mit18212-29, mit18212-30]
requires: [math/combinatorics/trees-and-determinants/cayley-formula]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 26 and 28-30, in our own wording. The proof (expanding the determinant row by row) is ours; the lecture proves the undirected theorem via Cauchy-Binet and the directed one by induction and by an involution. -->

::: {#def-weighted-laplacian .definition name="Laplacian of a weighted digraph"}

Let $G$ be a digraph on a vertex set $V$ with a positive weight $w_e$ on every edge $e$ (loops are ignored, multiple edges allowed). Its *out-Laplacian* is the matrix $L=(L_{uv})$ with $L_{uu}=\sum_{e\colon u\to\cdot}w_e$ (total weight leaving $u$) and $L_{uv}=-\sum_{e\colon u\to v}w_e$ for $u\ne v$. For an undirected graph replace each edge by two opposite edges of the same weight; then $L=D-A$ is the usual Laplacian (degrees minus adjacency).

:::

::: {#def-in-forest .definition name="Rooted in-forests"}

Let $S\subseteq V$ be non-empty. An *in-forest rooted at $S$* is a set $F$ of edges containing exactly one edge leaving each vertex $v\notin S$ and none leaving a vertex of $S$, such that following the edges from any vertex ends in $S$. Its weight is $w(F)=\prod_{e\in F}w_e$. For $S=\{r\}$ it is an *in-tree* with root $r$ (a spanning tree with all edges directed towards $r$).

:::

::: {#thm-matrix-tree .theorem name="Matrix tree theorem (directed, weighted)"}

Let $L_{(S)}$ be $L$ with the rows and columns indexed by $S$ deleted. Then
$$
\det L_{(S)}=\sum_{F}w(F),
$$
the sum over all in-forests rooted at $S$. In particular $\det L_{(r)}$ is the weighted number of in-trees with root $r$.

:::

::: {.proof}

1. Row $v\notin S$ of $L_{(S)}$ is $\sum_{e\colon v\to u}w_e(\varepsilon_v-\varepsilon_u)$, where $\varepsilon_x$ is the unit row vector of $x$ and we put $\varepsilon_s=0$ for $s\in S$.

2. The determinant is linear in each row, so $\det L_{(S)}=\sum_f\bigl(\prod_{v\notin S}w_{f(v)}\bigr)\det M_f$, where $f$ chooses one edge $f(v)$ leaving each $v\notin S$ and $M_f$ has rows $\varepsilon_v-\varepsilon_{\mathrm{head}(f(v))}$.

3. If the chosen edges contain a directed cycle, the rows of $M_f$ belonging to the cycle sum to zero, so $\det M_f=0$.

4. Otherwise every path of chosen edges ends in $S$, i.e. $f$ is an in-forest rooted at $S$. Then $M_f=I-P$ where $P_{v,u}=1$ if $f(v)$ goes to a non-root $u$; $P$ is nilpotent (order the vertices by their distance to $S$ along $f$: it becomes strictly triangular), so $\det M_f=1$. $\blacksquare$

:::

::: {#cor-matrix-tree-undirected .corollary name="Matrix tree theorem (undirected)"}

For a graph $G$ with $n$ vertices, the number of spanning trees is $\tau(G)=\det L_{(i)}$ for any vertex $i$, where $L=D-A$ and $L_{(i)}$ is the *reduced Laplacian*. For weights $w_e>0$, $\det L_{(i)}=\sum_Tw(T)$ over all spanning trees.

:::

::: {.proof}

Replace every edge by two opposite edges. An in-tree with root $i$ is a spanning tree with a unique orientation towards $i$, so in-trees correspond to spanning trees and carry the same weight. $\blacksquare$

:::

::: {#exm-matrix-tree .example name="Small graphs"}

The cycle $C_4$ has $L_{(1)}=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ with determinant $4$: removing any one of the $4$ edges gives a spanning tree. For $K_n$, $L_{(n)}=nI_{n-1}-J$ has eigenvalues $n$ (multiplicity $n-2$) and $1$, so $\tau(K_n)=n^{n-2}$, which is Cayley's formula (@thm-cayley).

:::

::: {#fig-matrix-tree-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[dot] (c00) at (0.0,1) {};
\node[dot] (c01) at (1.2,1) {};
\node[dot] (c02) at (1.2,0) {};
\node[dot] (c03) at (0.0,0) {};
\draw[faint, dashed] (c00) -- (c01);
\draw[emph] (c01) -- (c02);
\draw[emph] (c02) -- (c03);
\draw[emph] (c03) -- (c00);
\node[dot] (c10) at (2.4,1) {};
\node[dot] (c11) at (3.60,1) {};
\node[dot] (c12) at (3.60,0) {};
\node[dot] (c13) at (2.4,0) {};
\draw[emph] (c10) -- (c11);
\draw[faint, dashed] (c11) -- (c12);
\draw[emph] (c12) -- (c13);
\draw[emph] (c13) -- (c10);
\node[dot] (c20) at (4.8,1) {};
\node[dot] (c21) at (6.0,1) {};
\node[dot] (c22) at (6.0,0) {};
\node[dot] (c23) at (4.8,0) {};
\draw[emph] (c20) -- (c21);
\draw[emph] (c21) -- (c22);
\draw[faint, dashed] (c22) -- (c23);
\draw[emph] (c23) -- (c20);
\node[dot] (c30) at (7.20,1) {};
\node[dot] (c31) at (8.40,1) {};
\node[dot] (c32) at (8.40,0) {};
\node[dot] (c33) at (7.20,0) {};
\draw[emph] (c30) -- (c31);
\draw[emph] (c31) -- (c32);
\draw[emph] (c32) -- (c33);
\draw[faint, dashed] (c33) -- (c30);
\end{tikzpicture}
\end{center}
```

The four spanning trees of the $4$-cycle: delete one of the four edges (dashed). This agrees with $\det L_{(1)}=4$.

:::
