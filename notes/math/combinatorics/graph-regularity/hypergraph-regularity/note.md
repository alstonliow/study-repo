---
title: "Hypergraph Regularity: Key Ideas"
sources: [mit18225-2.11]
requires: [math/combinatorics/graph-regularity/hypergraph-removal]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.11, in our own wording. This is a sketch note: the lecture notes only outline the ideas of hypergraph regularity, so nothing here is proved except the counterexample computation. -->

::: {#def-naive-hypergraph-regular .definition name="A first attempt at $3$-graph regularity"}

Let $G$ be a $3$-graph, with $d(X,Y,Z)$ the fraction of triples in $X\times Y\times Z$ that are edges. A triple $(V_1,V_2,V_3)$ of vertex subsets is *$\varepsilon$-regular* if for all $A_i\subseteq V_i$ with $|A_i|\ge\varepsilon|V_i|$, $|d(V_1,V_2,V_3)-d(A_1,A_2,A_3)|\le\varepsilon$.

:::

::: {#prp-naive-hypergraph-partition .proposition name="Regularity partitions for the naive notion"}

For every $\varepsilon>0$ there is $M$ such that every $3$-graph has a vertex partition into at most $M$ parts in which all but an $\varepsilon$-fraction of triples of vertices lie in $\varepsilon$-regular triples of parts.

:::

<!-- Follows by the energy-increment proof of the graph regularity lemma nearly verbatim; not repeated here. -->

::: {#exm-naive-no-counting .example name="No counting lemma for the naive notion"}

Fix $p,q\in[0,1]$ and consider two random $3$-graphs on $n$ vertices.

- $X$: first draw $G^{(2)}=G(n,p)$, then keep each triangle of $G^{(2)}$ as an edge of the $3$-graph independently with probability $q$.
- $Y$: include every triple independently with probability $p^3q$.

Both have edge density about $p^3q$, also when restricted to linear-size subsets, so both are $\varepsilon$-regular in the naive sense with high probability. But the tetrahedron density in $X$ is about $q^4\cdot p^6$ ($K_4$ density $p^6$ in $G^{(2)}$ times $q^4$), while in $Y$ it is about $(p^3q)^4=p^{12}q^4$. These differ for $p<1$, so no counting lemma can hold for this notion of regularity (except for linear hypergraphs, where any two edges share at most one vertex).

:::

::: {#fig-hypergraph-regularity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[box] (g2) at (0,1.2) {$G^{(2)}$ random graph};
  \node[box] (g3) at (0,0) {$3$-graph on its triangles};
  \draw[->] (g2)--(g3);
  \node[hl box] at (4.5,0.6) {tetrahedron density $p^6q^4$ versus $p^{12}q^4$};
\end{tikzpicture}
\end{center}
```

Two $3$-graphs with the same edge density, even on all large subsets, can have different tetrahedron densities: the first remembers an underlying graph

:::

::: {#rmk-hypergraph-regularity-decomposition .remark name="What a useful regularity must contain"}

The example shows that hypergraph regularity must involve not only subsets of vertices but also an underlying partition of the *vertex pairs* into $2$-graphs $G_1^{(2)}\cup\dots\cup G_l^{(2)}$, so that the $3$-graph sits in a random-like way on top of most triples of these $2$-graphs, together with a vertex partition that is extremely regular for all the $G_i^{(2)}$ (reminiscent of the strong regularity lemma). Such a decomposition must come with a counting lemma. Several formulations exist, trading an easier partition lemma for a harder counting lemma or vice versa (Rödl et al. 2005; Gowers 2007; Tao 2006).

:::

::: {#rmk-hypergraph-regularity-bounds .remark name="Quantitative bounds"}

The graph regularity lemma has tower-type bounds; the $3$-graph regularity lemma has wowzer-type bounds; each further uniformity moves one more step up the Ackermann hierarchy, and such bounds are necessary (Moshkovitz–Shapira 2019).

:::
