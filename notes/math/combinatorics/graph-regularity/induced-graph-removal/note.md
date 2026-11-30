---
title: "The Induced Graph Removal Lemma"
sources: [mit18225-2.8]
requires: [math/combinatorics/graph-regularity/strong-regularity-lemma, math/combinatorics/graph-regularity/graph-counting-and-removal]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 2.8, in our own wording; proofs written out in steps. History: Alon, Fischer, Krivelevich and Szegedy (2000); the infinite version is by Alon and Shapira (2008). -->

::: {#def-induced-free .definition name="Induced subgraphs and edit distance"}

$G$ is *induced $H$-free* if no induced subgraph of $G$ is isomorphic to $H$. The *edit distance* of two graphs on the same vertex set is the minimum number of edges to add or delete to turn one into the other.

:::

::: {#thm-induced-removal .theorem name="Induced graph removal lemma"}

For every graph $H$ and $\varepsilon>0$ there is $\delta>0$ such that every $n$-vertex graph with fewer than $\delta n^{v(H)}$ induced copies of $H$ can be made induced $H$-free by adding and/or deleting fewer than $\varepsilon n^2$ edges.

:::

::: {#rmk-induced-both-directions .remark name="Both additions and deletions are needed"}

The lemma is false if only deletions are allowed: let $G=K_n$ minus the three edges of one triangle and let $H$ be the empty graph on three vertices. Then $G$ has exactly one induced copy of $H$, but deleting edges never removes it. The proof of the ordinary removal lemma also breaks: irregular pairs were simply emptied there, which may create many new induced copies of $H$. Irregular pairs cannot be avoided (half graphs), which is why the strong regularity lemma is used.

:::

::: {.proof}

*Proof of @thm-induced-removal.*

1. Apply @thm-strong-regularity-subsets to get an equitable partition $V_1\cup\dots\cup V_k$ and subsets $W_i\subseteq V_i$ with: (a) $(W_i,W_j)$ is $\varepsilon'$-regular for all $i\le j$, with $\varepsilon'$ small in terms of $\varepsilon$ and $H$; (b) $|d(V_i,V_j)-d(W_i,W_j)|\le\varepsilon/8$ for all but fewer than $\varepsilon k^2/8$ pairs $(i,j)$; (c) $|W_i|\ge\delta_0n$ with $\delta_0=\delta_0(\varepsilon,H)>0$.

2. *Clean.* For each $i\le j$ (including $i=j$): if $d(W_i,W_j)\le\varepsilon/8$, delete all edges between $V_i$ and $V_j$; if $d(W_i,W_j)\ge1-\varepsilon/8$, add all edges between $V_i$ and $V_j$. (We change all of $V_i\times V_j$, not just $W_i\times W_j$.)

3. *Few changes.* If $d(W_i,W_j)\le\varepsilon/8$ and $|d(V_i,V_j)-d(W_i,W_j)|\le\varepsilon/8$, then $d(V_i,V_j)\le\varepsilon/4$, so these pairs involve at most $\varepsilon n^2/4$ edges in total; similarly for density at least $1-\varepsilon/8$ (adding at most $\varepsilon n^2/4$ edges). The fewer than $\varepsilon k^2/8$ exceptional pairs of parts contain at most $\varepsilon n^2/8$ vertex pairs (parts are equitable). In total fewer than $\varepsilon n^2$ changes are made; call the result $G'$.

4. *Count.* Suppose $G'$ contains an induced copy of $H$, with $v\in V(H)$ in part $V_{\phi(v)}$. If $uv\in E(H)$ there is an edge of $G'$ between $V_{\phi(u)}$ and $V_{\phi(v)}$, so these edges were not all deleted: $d_G(W_{\phi(u)},W_{\phi(v)})>\varepsilon/8$. If $uv\notin E(H)$, then similarly $d_G(W_{\phi(u)},W_{\phi(v)})<1-\varepsilon/8$.

5. All pairs $(W_i,W_j)$ are $\varepsilon'$-regular, so the counting lemma (@thm-graph-counting) applied to $G$ with $X_v=W_{\phi(v)}$ and with the complemented pairs for non-edges (see the remark on counting induced copies in @sec-math-combinatorics-graph-regularity-graph-counting-and-removal) gives at least $c\,n^{v(H)}$ induced copies of $H$ in $G$, with $c=c(\varepsilon,H)>0$ (the densities are at least $\varepsilon/8$, the sizes at least $\delta_0n$, and $\varepsilon'$ is small). Choose $\delta<c$ (after handling small $n$ as before); this contradicts the hypothesis. So $G'$ is induced $H$-free. $\blacksquare$

:::

::: {#def-template .definition name="Templates"}

A *template* $T$ on $[k]$ colours each pair $\{i,j\}$ (including loops $i=j$) black, white or gray. A graph $H$ is *compatible* with $T$ if there is a map $\phi:V(H)\to[k]$ such that for all distinct $u,v\in V(H)$: if $uv\in E(H)$ then $\phi(u)\phi(v)$ is black or gray, and if $uv\notin E(H)$ then $\phi(u)\phi(v)$ is white or gray. (Gray is a wildcard; every graph is compatible with the all-gray template.)

:::

::: {#thm-infinite-removal .theorem name="Infinite graph removal lemma"}

For every (possibly infinite) set $\mathcal H$ of graphs and $\varepsilon>0$ there are $h_0$ and $\delta>0$ such that if an $n$-vertex graph $G$ has fewer than $\delta n^{v(H)}$ induced copies of $H$ for every $H\in\mathcal H$ with at most $h_0$ vertices, then $G$ can be made induced $\mathcal H$-free by adding/removing fewer than $\varepsilon n^2$ edges.

:::

::: {.proof}

1. For each $k$ and each $k$-vertex template $T$ pick, if one exists, a graph $H_T\in\mathcal H$ compatible with $T$. Let $\mathcal H_k$ be the (finite) set of chosen graphs and $\varepsilon_k>0$ small enough for the counting lemma to apply to every graph in $\mathcal H_k$ in the proof of @thm-induced-removal. Let $h_0$ be the maximum number of vertices of a graph in any of the finitely many $\mathcal H_k$ arising.

2. Apply @thm-strong-regularity-subsets with this sequence $(\varepsilon_k)$, and clean as before but with threshold $\varepsilon/4$, recording a template $T$ on $[k]$: colour $ij$ white if $d(W_i,W_j)\le\varepsilon/4$ (delete all edges of $V_i\times V_j$), black if $d(W_i,W_j)\ge1-\varepsilon/4$ (add them all), gray otherwise.

3. If an induced copy of some $H\in\mathcal H$ remained in the cleaned graph, then $H$ would be compatible with $T$, so $H_T\in\mathcal H_k$ exists. By the counting lemma applied to $H_T$ (compatibility means the pairs involved are dense/co-dense or gray, and gray pairs have density in $[\varepsilon/4,1-\varepsilon/4]$), $G$ would contain at least $\delta n^{v(H_T)}$ induced copies of $H_T$ with $\delta=\delta(\varepsilon,\mathcal H)>0$, contradicting the hypothesis (as $v(H_T)\le h_0$). $\blacksquare$

:::

::: {#rmk-colored-removal .remark name="Colourings"}

The same argument gives a version for $r$-edge-colourings of the complete graph $K_n$ and a possibly infinite family of $r$-edge-coloured forbidden graphs: few copies of each small $H$ implies that recolouring fewer than $\varepsilon n^2$ edges removes all copies. The induced removal lemma is the case $r=2$ (edge/non-edge).

:::

::: {#fig-induced-graph-removal-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \foreach \i in {0,1,2} { \foreach \j in {0,1,2} {
    \draw[cell frame] (\i*0.9,-\j*0.9) rectangle (\i*0.9+0.9,-\j*0.9-0.9);
  } }
  \foreach \i/\j in {2/0,0/2} { \draw[hl cell] (\i*0.9,-\j*0.9) rectangle (\i*0.9+0.9,-\j*0.9-0.9); }
  \foreach \i/\j in {0/0,1/1,2/2} { \node[lab] at (\i*0.9+0.45,-\j*0.9-0.45) {w}; }
  \foreach \i/\j in {1/0,0/1,2/1,1/2} { \node[lab] at (\i*0.9+0.45,-\j*0.9-0.45) {g}; }
  \foreach \i/\j in {2/0,0/2} { \node[lab] at (\i*0.9+0.45,-\j*0.9-0.45) {b}; }
\end{tikzpicture}
\end{center}
```

A template on three parts: white (sparse, edges deleted), black (dense, edges added) and gray (wildcard) pairs

:::
