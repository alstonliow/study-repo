---
title: "I-Maps and Equivalent Bayesian Networks"
sources: [cs228-1]
requires: [ai/bayesian-networks/conditional-independence]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Bayesian networks" (independencies, representational power), in our own wording; the xor example was checked by enumeration in Python. -->

A graph is a claim about independence. $d$-separation (@def-d-separation) says which independencies hold in every distribution that factorises over the graph; this note asks the converse: how faithfully can a graph describe a given distribution?

::: {#def-i-map .definition name="Independence map, perfect map"}

For a distribution $p$ let $I(p)$ be the set of independencies $(X\perp Y\mid Z)$ true in $p$, and for a directed graph $G$ let $I(G)$ be the set of those with $X,Y$ $d$-separated given $Z$. $G$ is an *$I$-map* of $p$ if $I(G)\subseteq I(p)$, a *minimal* $I$-map if no edge can be removed keeping this, and a *perfect map* if $I(G)=I(p)$.

:::

If $p$ factorises over $G$ then $G$ is an $I$-map of $p$. The converse inclusion can fail: $p(x,y)=p(x)p(y)$ factorises over $x\leftarrow y$ with a table that ignores $y$, so the graph claims fewer independencies than $p$ has; deleting that edge gives a better graph.

A minimal $I$-map is found by fixing a topological order and giving each variable the smallest set of predecessors that renders it independent of its other predecessors.

::: {#exm-noisy-xor .example name="No perfect map: noisy xor"}

Let $X,Y$ be independent fair bits and $Z=X\oplus Y$. By enumeration, each pair among $X,Y,Z$ is independent (each of the four pair values has probability $\tfrac14$), but $Z$ is determined by $(X,Y)$. So $I(p)$ contains the three pairwise independencies and not $Z\perp\{X,Y\}$. The graph $X\to Z\leftarrow Y$ is an $I$-map, yet it does not state $X\perp Z$; no directed graph on three nodes has exactly this $I(p)$.

:::

::: {#def-i-equivalence .definition name="I-equivalence"}

Two directed graphs $G_1,G_2$ are *$I$-equivalent* if $I(G_1)=I(G_2)$.

:::

For example $X\to Y$ and $X\leftarrow Y$ are $I$-equivalent, so a perfect map need not be unique.

::: {#prp-i-equivalence .proposition name="Skeleton and v-structures"}

If $G_1,G_2$ have the same skeleton (the undirected graph obtained by dropping directions) and the same v-structures, then they are $I$-equivalent.

:::

Intuition: along a chain or fork an observed middle node blocks, whichever way the arrows point, so reversing arrows changes nothing; only a v-structure $X\to Z\leftarrow Y$ (with $X,Y$ non-adjacent) behaves differently, since observing $Z$ opens the path. The full proof is in Koller and Friedman, Theorem 3.7.

::: {#fig-i-maps-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \x/\n in {0/1,3/2,6/3} {
  \node[small vertex] (X\n) at (\x,1) {$X$};
  \node[small vertex] (Y\n) at (\x+0.8,0) {$Y$};
  \node[small vertex] (Z\n) at (\x+1.6,1) {$Z$};
}
\draw[->] (X1) -- (Y1); \draw[->] (Y1) -- (Z1);
\draw[->] (Y2) -- (X2); \draw[->] (Y2) -- (Z2);
\draw[->] (X3) -- (Y3); \draw[->] (Z3) -- (Y3);
\node[lab] at (0.8,-0.7) {$X\perp Z\mid Y$};
\node[lab] at (3.8,-0.7) {$X\perp Z\mid Y$};
\node[lab] at (6.8,-0.7) {$X\perp Z$, not $\mid Y$};
\end{tikzpicture}
\end{center}
```

The first two graphs are $I$-equivalent (same skeleton, no v-structure); the third has the v-structure and differs.

:::
