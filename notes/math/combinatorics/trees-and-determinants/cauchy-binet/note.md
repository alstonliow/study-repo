---
title: "The Cauchy–Binet Formula and the Incidence Matrix"
sources: [mit18212-27, mit18212-28]
requires: [math/combinatorics/trees-and-determinants/matrix-tree-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 27-28, in our own wording; proofs written out in steps. This is the lecture's route to the matrix tree theorem. -->

::: {#thm-cauchy-binet .theorem name="Cauchy–Binet formula"}

Let $A$ be a $k\times m$ and $B$ an $m\times k$ matrix with $k\le m$. For a $k$-element set $S\subseteq[m]$ let $A^S$ be the $k\times k$ submatrix of $A$ with columns in $S$ and $B_S$ the one of $B$ with rows in $S$. Then
$$
\det(AB)=\sum_{S\subseteq[m],\ |S|=k}\det(A^S)\det(B_S).
$$

:::

::: {.proof}

1. Column $j$ of $AB$ is $\sum_{s}B_{sj}\,a_s$, where $a_s$ is column $s$ of $A$.

2. By multilinearity in the columns, $\det(AB)=\sum_{s_1,\dots,s_k}B_{s_11}\cdots B_{s_kk}\det(a_{s_1},\dots,a_{s_k})$, over all maps $j\mapsto s_j$ from $[k]$ to $[m]$.

3. Terms with a repeated $s_j$ vanish. Group the others by the set $S=\{s_1,\dots,s_k\}$: write $s_j=s_{\pi(j)}'$ with $s_1'<\dots<s_k'$ the elements of $S$ and $\pi\in S_k$. Then $\det(a_{s_1},\dots,a_{s_k})=\operatorname{sgn}(\pi)\det A^S$.

4. So the sum over $S$ is $\det A^S\sum_\pi\operatorname{sgn}(\pi)\prod_jB_{s'_{\pi(j)}j}=\det A^S\det B_S$. $\blacksquare$

:::

::: {#def-graph-incidence-matrix .definition name="Oriented incidence matrix"}

Orient each edge of a graph $G$ on $[n]$ with $m$ edges arbitrarily. The *incidence matrix* $B$ is $n\times m$ with $B_{v,e}=+1$ if $e$ starts at $v$, $-1$ if it ends at $v$, and $0$ otherwise. Then $L=BB^{\mathsf T}$ is the Laplacian of $G$ (the diagonal entry of $v$ counts the edges at $v$, and the entry $(u,v)$ is $-1$ for an edge $uv$).

:::

::: {#fig-cauchy-binet-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0.00,0.00) {$1$};
\node[small vertex] (b) at (2.00,0.00) {$2$};
\node[small vertex] (c) at (1.00,1.60) {$3$};
\draw[->] (a) -- node[lab,tick,below] {$e_1$} (b);
\draw[->] (b) -- node[lab,tick,right] {$e_2$} (c);
\draw[->] (a) -- node[lab,tick,left] {$e_3$} (c);
\node[lab] at (5.2,0.8) {$B=\begin{pmatrix}1&0&1\\-1&1&0\\0&-1&-1\end{pmatrix}$};
\end{tikzpicture}
\end{center}
```

An oriented triangle and its incidence matrix (rows $1,2,3$, columns $e_1,e_2,e_3$). Every column has one $+1$ and one $-1$; $BB^{\mathsf T}$ is the Laplacian of the triangle.

:::

::: {#lem-incidence-minor .lemma name="Minors of the reduced incidence matrix"}

Let $\tilde B$ be $B$ with the row of vertex $r$ removed, and $S$ a set of $n-1$ edges. Then $\det\tilde B^S=\pm1$ if $S$ is the edge set of a spanning tree and $0$ otherwise.

:::

::: {.proof}

1. Suppose $S$ is not a spanning tree. A graph with $n$ vertices and $n-1$ edges that is not a tree is disconnected, so some component $C$ does not contain $r$. In the rows of $\tilde B^S$ indexed by $C$ every column (edge of $S$) has either no non-zero entry or one $+1$ and one $-1$, so these rows sum to $0$ and $\det=0$.

2. Suppose $S$ is a tree. Induct on $n$. A tree with $n\ge2$ vertices has a leaf $v\ne r$. Its row contains a single non-zero entry $\pm1$, in the column of its edge. Expanding along this row leaves the reduced incidence matrix of the tree with $v$ removed, whose determinant is $\pm1$ by induction. $\blacksquare$

:::

::: {#cor-matrix-tree-cauchy-binet .corollary name="Second proof of the undirected matrix tree theorem"}

$\det L_{(r)}=\det(\tilde B\tilde B^{\mathsf T})=\sum_S(\det\tilde B^S)^2$ by Cauchy–Binet with $A=\tilde B$, $B=\tilde B^{\mathsf T}$; by @lem-incidence-minor this is the number of spanning trees. With weights, use $\tilde B\,\mathrm{diag}(w)\,\tilde B^{\mathsf T}$ instead. $\blacksquare$

:::
