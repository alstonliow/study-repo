---
title: "Forbidding a Cycle"
sources: [mit18225-1.6]
requires: [math/combinatorics/extremal-graph-theory/erdos-stone-simonovits]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.6, in our own wording; proofs written out in steps. The exact results for odd cycles and the Bondy–Simonovits theorem are quoted without proof, as in the lecture notes. -->

::: {#thm-odd-cycle-extremal .theorem name="Odd cycles"}

For every $k\ge1$ and all sufficiently large $n\ge n_0(k)$, $\operatorname{ex}(n,C_{2k+1})=\lfloor n^2/4\rfloor$, attained by $K_{\lfloor n/2\rfloor,\lceil n/2\rceil}$.

:::

<!-- TODO: quoted without proof (Füredi–Gunderson give a recent proof). By the Erdős–Stone–Simonovits theorem the asymptotic statement ex(n, C_{2k+1}) = (1+o(1)) n^2/4 follows because chi(C_{2k+1}) = 3. -->

::: {#thm-colour-edge-critical .theorem name="Colour-edge-critical graphs (Simonovits)"}

A graph $F$ is *colour-edge-critical* if deleting any edge lowers its chromatic number. If $\chi(F)=r+1\ge3$ and $F$ is colour-edge-critical, then for large $n\ge n_0(F)$ the Turán graph $T_{n,r}$ is the unique $n$-vertex $F$-free graph with the most edges.

:::

<!-- TODO: quoted without proof (stability method of Simonovits, 1974). -->

::: {#thm-even-cycle-extremal .theorem name="Even cycles (Bondy–Simonovits)"}

For every $k\ge2$ there is $C$ with $\operatorname{ex}(n,C_{2k})\le C\,n^{1+1/k}$.

:::

<!-- TODO: quoted without proof. The bound is known to be tight for k = 2, 3, 5 (see even-cycle-constructions) and open for other k. -->

::: {#lem-large-bipartite-subgraph .lemma name="A large bipartite subgraph"}

Every graph $G$ has a bipartite subgraph with at least $e(G)/2$ edges.

:::

::: {.proof}

1. Colour each vertex red or blue independently and uniformly at random.

2. An edge is bichromatic with probability $1/2$, so the expected number of bichromatic edges is $e(G)/2$. Some colouring achieves at least this many.

3. The bichromatic edges form a bipartite subgraph. $\blacksquare$

:::

::: {#lem-min-degree-subgraph .lemma name="A subgraph of large minimum degree"}

Let $t>0$. Every graph with average degree at least $2t$ has a subgraph with minimum degree greater than $t$.

:::

::: {.proof}

1. Suppose a graph $G'$ has average degree $d\ge2t$ and a vertex $v$ of degree at most $t$. Deleting $v$ leaves at least $e(G')-t$ edges and $v(G')-1$ vertices, so the new average degree is at least $\frac{2e(G')-2t}{v(G')-1}\ge\frac{2e(G')}{v(G')}$, because $2e(G')/v(G')\ge2t$. Thus the average degree does not decrease.

2. Repeat while some vertex has degree at most $t$. The average degree stays at least $2t$, so a graph with fewer than $2t$ vertices (average degree $<2t$) is never reached; the process stops at a non-empty graph, in which every degree exceeds $t$. $\blacksquare$

:::

::: {#thm-short-even-cycles .theorem name="Short even cycles"}

For every $k\ge2$ every graph $G$ with $n$ vertices and $e(G)\ge2n^{1+1/k}+2n$ edges contains an even cycle of length at most $2k$. Equivalently $\operatorname{ex}(n,\{C_4,C_6,\dots,C_{2k}\})\le2n^{1+1/k}+2n$.

:::

::: {.proof}

1. Suppose $G$ has no even cycle of length at most $2k$. By @lem-large-bipartite-subgraph there is a bipartite subgraph with at least $e(G)/2$ edges, whose average degree is at least $e(G)/n=2t$ with $t=e(G)/(2n)$.

2. By @lem-min-degree-subgraph, it has a bipartite subgraph $G'$ with minimum degree greater than $t$. Fix a vertex $u$ of $G'$ and let $A_i$ be the set of vertices at distance exactly $i$ from $u$ in $G'$, $0\le i\le k$.

3. For $1\le i\le k$, each vertex of $A_i$ has exactly one neighbour in $A_{i-1}$: two neighbours would give two paths back to $u$, which together contain an even cycle (as $G'$ is bipartite) of length at most $2i\le2k$. It has no neighbour in $A_i$ because $G'$ is bipartite.

4. Hence for $1\le i\le k-1$ every vertex of $A_i$ has more than $t-1$ neighbours in $A_{i+1}$, and every vertex of $A_{i+1}$ is counted once. So $|A_{i+1}|>(t-1)|A_i|$, and $|A_1|>t$. Therefore $n\ge|A_k|>(t-1)^{k-1}t\ge(t-1)^k$.

5. So $t\le n^{1/k}+1$, i.e. $e(G)=2nt\le2n^{1+1/k}+2n$. $\blacksquare$

:::

::: {#fig-forbidding-cycles-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[small vertex] (u) at (0,0) {$u$};
  \foreach \y [count=\k] in {0.9,0,-0.9} { \node[dot] (a\k) at (1.8,\y) {}; \draw (u)--(a\k); }
  \foreach \y [count=\k] in {1.4,1,0.4,0,-0.4,-1,-1.4} { \node[dot] (b\k) at (3.6,\y) {}; }
  \draw (a1)--(b1) (a1)--(b2) (a1)--(b3) (a2)--(b4) (a2)--(b5) (a3)--(b6) (a3)--(b7);
  \foreach \x/\t in {0/{$A_0$},1.8/{$A_1$},3.6/{$A_2$}} { \node[lab] at (\x,-2) {\t}; }
\end{tikzpicture}
\end{center}
```

Breadth-first layers from $u$: without a short even cycle each vertex has a unique parent, so the layers grow by a factor of about $t$

:::
