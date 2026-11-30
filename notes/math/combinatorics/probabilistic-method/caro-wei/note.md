---
title: "The Caro–Wei Bound on Independent Sets"
sources: [mit18226-2]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/discrete/graph/degree]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 2, Section 2.3, in our own wording; proofs written out in steps. -->
<!-- Turán's theorem belongs to math/combinatorics/extremal-graph-theory/turan-theorem (MIT 18.225 session), which already has the random-ordering proof of the weak form; this note keeps Caro–Wei and its clique form, and the weak Turán bound is only referenced. -->

::: {#thm-caro-wei .theorem name="Caro 1979, Wei 1981"}

Every graph $G$ has an independent set of size at least
$$
\sum_{v\in V(G)}\frac1{d_v+1},
$$
where $d_v$ is the degree of $v$.

:::

::: {.proof}

1. Take a uniformly random ordering of $V(G)$, and let $I$ be the set of vertices that precede all their neighbours. If $u,v\in I$ were adjacent, each would precede the other, so $I$ is independent.

2. A vertex $v$ lies in $I$ iff it is first among the $d_v+1$ vertices of $\{v\}\cup N(v)$, which has probability $1/(d_v+1)$.

3. By linearity of expectation $E|I|=\sum_v1/(d_v+1)$, and by @prp-averaging-principle some ordering gives an $I$ at least this large. $\blacksquare$

:::

::: {#rmk-caro-wei-1 .remark name="Equality and a greedy proof"}

Equality holds when $G$ is a disjoint union of cliques. The bound also follows from a deterministic greedy algorithm: repeatedly take a vertex of minimum degree into the set and delete it with its neighbours. Each step removes total weight $\sum1/(d_u+1)$ at most $1$, so there are at least $\sum_v1/(d_v+1)$ steps. Probabilistic proofs by linearity of expectation can often be derandomised like this; the Ramsey lower bounds cannot, so far.

:::

::: {#cor-caro-wei-clique .corollary name="Cliques in the complement"}

Every $n$-vertex graph $G$ has a clique of size at least $\sum_v\frac1{n-d_v}$.

:::

::: {.proof}

Apply @thm-caro-wei to the complement, in which $v$ has degree $n-1-d_v$. $\blacksquare$

:::

::: {#rmk-caro-wei-turan .remark name="Weak Turán theorem" related="prp-turan-random-ordering"}

@cor-caro-wei-clique together with Jensen's inequality for $x\mapsto1/(n-x)$ gives that an $n$-vertex $K_{r+1}$-free graph has at most $(1-\frac1r)\frac{n^2}2$ edges. This is exactly the random-ordering proof in the note on Turán's theorem (@prp-turan-random-ordering, proved there in the form for cliques directly), where the full theorem with the Turán graph as extremal example is also proved.

:::

::: {#fig-caro-wei-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {\tiny 1};
\node[small vertex] (b) at (1.4,0) {\tiny 2};
\node[small vertex] (c) at (2.8,0) {\tiny 3};
\node[small vertex] (d) at (4.2,0) {\tiny 4};
\draw[faint] (a)--(b); \draw[faint] (b)--(c); \draw[faint] (c)--(d);
\node[lab] at (2.1,-0.7) {order $1,3,\dots$: $I=\{1,3\}$};
\draw[hl] (a) circle (0.25); \draw[hl] (c) circle (0.25);
\end{tikzpicture}
\end{center}
```

On the path $1-2-3-4$ the ordering starting $1,3,\dots$ gives the independent set $I=\{1,3\}$ of vertices that precede all their neighbours; the bound is $\tfrac12+\tfrac13+\tfrac13+\tfrac12=\tfrac53$.

:::
