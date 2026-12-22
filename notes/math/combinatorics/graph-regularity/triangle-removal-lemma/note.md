---
title: "The Triangle Removal Lemma"
sources: [mit18225-2.3]
requires: [math/combinatorics/graph-regularity/triangle-counting-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.3, in our own wording; proofs written out in steps. -->

::: {#thm-triangle-removal .theorem name="Triangle removal lemma"}

For every $\varepsilon>0$ there is $\delta>0$ such that every $n$-vertex graph with fewer than $\delta n^3$ triangles can be made triangle-free by removing fewer than $\varepsilon n^2$ edges. Equivalently, a graph with $o(n^3)$ triangles can be made triangle-free by deleting $o(n^2)$ edges.

:::

::: {#rmk-regularity-recipe .remark name="The regularity method recipe"}

Applications of the regularity lemma usually follow three steps. (1) Partition the vertices by the regularity lemma. (2) *Clean* the graph by deleting all edges between pairs of parts that are irregular, of low density, or involve a very small part; few edges are deleted in total. (3) Count the pattern in the cleaned graph by a counting lemma. For triangle removal the cleaned graph must be triangle-free, or the counting lemma would produce cubically many triangles.

:::

::: {.proof}

*Proof of @thm-triangle-removal.*

1. Let $G$ have $n$ vertices and fewer than $\delta n^3$ triangles, with $\delta$ chosen below. Apply @thm-regularity-lemma with parameter $\varepsilon/4$ to get an $\varepsilon/4$-regular partition $V_1,\dots,V_m$ with $m\le M(\varepsilon/4)$.

2. For each pair $(i,j)\in[m]^2$ delete all edges between $V_i$ and $V_j$ if (a) $(V_i,V_j)$ is not $\varepsilon/4$-regular, or (b) $d(V_i,V_j)<\varepsilon/2$, or (c) $\min(|V_i|,|V_j|)<\varepsilon n/(4m)$.

3. Edges deleted in (a): at most $\sum_{(i,j)\text{ irregular}}|V_i||V_j|\le\frac\varepsilon4n^2$ by the definition of a regular partition. In (b): at most $\sum d(V_i,V_j)|V_i||V_j|\le\frac\varepsilon2\sum_{i,j}|V_i||V_j|=\frac\varepsilon2n^2$. In (c): every such edge has an endpoint in a part of size less than $\varepsilon n/(4m)$; these parts contain fewer than $m\cdot\varepsilon n/(4m)=\varepsilon n/4$ vertices, each in at most $n$ edges, giving fewer than $\frac\varepsilon4n^2$. In total fewer than $\varepsilon n^2$ edges are deleted.

4. Suppose a triangle remains, with vertices in parts $V_i,V_j,V_k$ (not necessarily distinct). All three pairs were not deleted, so they are $\varepsilon/4$-regular, have densities at least $\varepsilon/2=2(\varepsilon/4)$, and the parts have at least $\varepsilon n/(4m)$ vertices.

5. By @thm-triangle-counting the number of triples in $V_i\times V_j\times V_k$ forming triangles is at least $(1-\frac\varepsilon2)(\frac\varepsilon4)^3(\frac{\varepsilon n}{4m})^3$.

6. Each triangle of $G$ is counted at most $6$ times as an ordered triple. So $G$ has at least $\frac16(1-\frac\varepsilon2)(\frac\varepsilon4)^3(\frac{\varepsilon}{4m})^3n^3$ triangles. Choose $\delta$ below this constant (it depends only on $\varepsilon$, because $m\le M(\varepsilon/4)$), and we get a contradiction. So the cleaned graph is triangle-free. $\blacksquare$

:::

::: {#fig-triangle-removal-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i in {0,...,3} { \foreach \j in {0,...,3} { \draw[cell frame] (\i*0.9,-\j*0.9) rectangle (\i*0.9+0.9,-\j*0.9-0.9); } }
  \foreach \i/\j in {0/0,1/1,2/2,3/3,0/3,3/0} { \draw[hl cell] (\i*0.9,-\j*0.9) rectangle (\i*0.9+0.9,-\j*0.9-0.9); }
  \node[lab, anchor=west] at (4.0,-1.35) {highlighted pairs: irregular, sparse,};
  \node[lab, anchor=west] at (4.0,-1.85) {or involving a tiny part: delete their edges};
\end{tikzpicture}
\end{center}
```

Cleaning step: all edges between the highlighted pairs of parts are removed; only a small fraction of the edges is lost

:::

::: {#cor-diamond-free .corollary name="Diamond-free lemma"}

If every edge of an $n$-vertex graph $G$ lies in exactly one triangle, then $G$ has $o(n^2)$ edges.

:::

::: {.proof}

1. If $G$ has $m$ edges and each edge lies in exactly one triangle, then $G$ has $m/3=O(n^2)=o(n^3)$ triangles, since the triangles are edge-disjoint.

2. By @thm-triangle-removal we can delete $o(n^2)$ edges to make $G$ triangle-free.

3. Deleting one edge destroys at most one triangle (an edge lies in just one), so at least $m/3$ edges must be deleted. Hence $m/3=o(n^2)$. $\blacksquare$

:::

::: {#thm-six-three .theorem name="The $(6,3)$-theorem"}

A $3$-uniform hypergraph on $n$ vertices with no six vertices spanning three edges has $o(n^2)$ edges. It is equivalent to @cor-diamond-free.

:::

<!-- The equivalence is an exercise in the lecture notes; this proof is our own. -->

::: {.proof}

1. *From @cor-diamond-free to the theorem.* Let $H$ be a $3$-graph with no six vertices spanning three edges. If two edges of $H$ share two vertices, their union has $4$ vertices, and a third edge meeting it would give three edges on at most $6$ vertices. So such pairs of edges are disjoint from all other edges, and there are at most $n/4$ of them. Delete them; this loses at most $n/2$ edges.

2. Now any two edges of $H$ share at most one vertex. Let $G$ be the graph whose edges are the pairs contained in an edge of $H$. Each edge of $G$ lies in exactly one edge of $H$, so $G$ has $3|H|$ edges.

3. Every triangle of $G$ is an edge of $H$. Otherwise its three sides come from three different edges of $H$, which together have at most $3+3=6$ vertices, a contradiction. So every edge of $G$ lies in exactly one triangle, and $3|H|=o(n^2)$ by @cor-diamond-free. With the at most $n/2$ deleted edges, the original $H$ also has $o(n^2)$ edges.

4. *From the theorem to @cor-diamond-free.* Let every edge of $G$ lie in exactly one triangle, and let $H$ be the $3$-graph of the triangles of $G$. Two triangles share at most one vertex, because a shared edge would lie in both.

5. Suppose three triangles of $G$ span at most $6$ vertices. Their union has $9-s+c$ vertices, where $s\le3$ is the sum of the sizes of the pairwise intersections and $c$ is the number of vertices common to all three. So $9-s+c\le6$ forces $s=3$ and $c=0$: each pair shares exactly one vertex, and the three shared vertices $x,y,z$ are different. Then $xyz$ is a triangle of $G$ other than the three, and its side $xy$ lies in two triangles, a contradiction.

6. So the theorem applies to $H$, and $G$ has $3|H|=o(n^2)$ edges. $\blacksquare$

:::

::: {#rmk-triangle-removal-1 .remark name="Quantitative bounds and conjectures"}

The proof gives $\delta=1/\operatorname{tower}(\varepsilon^{-O(1)})$. Fox (2011) improved this to $1/\operatorname{tower}(O(\log1/\varepsilon))$. In the other direction $\delta=\varepsilon^{c\log(1/\varepsilon)}$ is impossible for a small constant $c$ (Behrend's construction, see the next sections). The $(7,4)$-conjecture of Brown, Erdős and Sós, that a $3$-graph with no seven vertices spanning four edges has $o(n^2)$ edges, is open.

:::
