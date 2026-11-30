---
title: "Hypergraph Removal and Szemerédi's Theorem"
sources: [mit18225-2.10]
requires: [math/combinatorics/graph-regularity/graph-counting-and-removal, math/combinatorics/fourier-and-roth/progressions-and-szemeredi]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.10, in our own wording; proofs written out in steps. The hypergraph removal lemma is quoted without proof (it needs hypergraph regularity, see the next note); the deduction is done for 4-term progressions. The exercises of the section (3-dimensional corners, squares, the multidimensional theorem) are not added here. -->

::: {#thm-hypergraph-removal .theorem name="Hypergraph removal lemma"}

For every $r$-uniform hypergraph $H$ and $\varepsilon>0$ there is $\delta>0$ such that every $n$-vertex $r$-graph with fewer than $\delta n^{v(H)}$ copies of $H$ can be made $H$-free by removing fewer than $\varepsilon n^r$ edges.

:::

<!-- Quoted without proof (Rödl–Nagle–Skokan–Schacht–Kohayakawa 2005, Gowers 2007; the tetrahedron case is due to Frankl and Rödl 2002). -->

::: {#cor-tetrahedron-free .corollary name="Tetrahedra"}

If $G$ is a $3$-graph in which every edge lies in exactly one tetrahedron (a clique $K^{(3)}_4$ on four vertices), then $G$ has $o(n^3)$ edges.

:::

::: {.proof}

1. If $G$ has $e$ edges, each edge lying in exactly one tetrahedron and each tetrahedron containing four edges, then $G$ has $e/4=O(n^3)=o(n^4)$ tetrahedra.

2. By @thm-hypergraph-removal we can delete $o(n^3)$ edges to make $G$ tetrahedron-free; but each deleted edge destroys at most one tetrahedron, so at least $e/4$ edges must be deleted. Hence $e=o(n^3)$. $\blacksquare$

:::

::: {#thm-szemeredi-four .theorem name="Szemerédi's theorem for 4-term progressions"}

Every $4$-AP-free subset of $[N]$ has size $o(N)$.

:::

::: {.proof}

1. Let $A\subseteq[N]$ be $4$-AP-free and $M=6N+1$. Then $A$ is also $4$-AP-free in $\mathbb Z/M\mathbb Z$ (no wrap-around).

2. Build a $4$-partite $3$-graph $G$ with parts $W,X,Y,Z$, each a copy of $\mathbb Z/M\mathbb Z$, and edges
$$
wxy\in E\iff 3w+2x+y\in A,\quad wxz\in E\iff2w+x-z\in A,
$$
$$
wyz\in E\iff w-y-2z\in A,\quad xyz\in E\iff-x-2y-3z\in A.
$$
The $i$-th expression omits the $i$-th variable.

3. The vertices $w,x,y,z$ form a tetrahedron iff the four numbers $3w+2x+y$, $2w+x-z$, $w-y-2z$, $-x-2y-3z$ all lie in $A$. They form a $4$-term progression with common difference $-(w+x+y+z)$, since consecutive differences are all equal to this value.

4. As $A$ is $4$-AP-free the progression is trivial, so $w+x+y+z=0$. Given an edge $wxy$, the vertex $z=-(w+x+y)$ is the only possible fourth vertex, and then all four expressions equal $3w+2x+y\in A$. So every edge of $G$ lies in exactly one tetrahedron.

5. For each $a\in A$ and each of the four types, there are $M^2$ triples with the expression equal to $a$. So $G$ has $4M^2|A|$ edges. By @cor-tetrahedron-free, $4M^2|A|=o(M^3)$, so $|A|=o(M)=o(N)$. $\blacksquare$

:::

::: {#rmk-szemeredi-general .remark name="General $k$"}

For general $k$ the same construction uses the $(k-1)$-graph on $k$ parts and the complete $(k-1)$-graph $K_k^{(k-1)}$ (a simplex), giving Szemerédi's theorem (@thm-szemeredi). Replacing the single equation by systems of linear forms gives the multidimensional Szemerédi theorem from the hypergraph removal lemma.

:::

::: {#fig-hypergraph-removal-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[small vertex] (w) at (0,1.6) {$w$};
  \node[small vertex] (x) at (-1.6,-0.5) {$x$};
  \node[small vertex] (y) at (1.6,-0.5) {$y$};
  \node[small vertex] (z) at (0,0.2) {$z$};
  \draw[hl] (w)--(x)--(y)--(w);
  \draw[emph] (z)--(w) (z)--(x) (z)--(y);
\end{tikzpicture}
\end{center}
```

A tetrahedron $K_4^{(3)}$: four vertices and all four triples; the four edges encode the four terms of a $4$-AP

:::
