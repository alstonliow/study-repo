---
title: "Graphons"
sources: [mit18225-4.1]
requires: [math/combinatorics/pseudorandom-graphs/quasirandom-graphs, math/analysis/measure-theory/integral-inequalities]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.1, in our own wording. Measure-theoretic technicalities are ignored as in the lectures: graphons that agree outside a null set are the same. -->

::: {#def-graphon .definition name="Graphon"}

A *graphon* is a symmetric measurable function $W:[0,1]^2\to[0,1]$, i.e. $W(x,y)=W(y,x)$. A symmetric measurable function $[0,1]^2\to\mathbb R$ (for example a difference of two graphons) is called a *kernel*. Functions that differ on a null set are identified.

:::

::: {#def-associated-graphon .definition name="Associated graphon of a graph"}

For a graph $G$ on $[n]$, split $[0,1]$ into intervals $I_1,\dots,I_n$ of length $1/n$ and let $W_G=1$ on $I_i\times I_j$ when $ij\in E(G)$ and $W_G=0$ elsewhere. This is the adjacency matrix drawn as a black and white picture. A *step graphon* with $k$ steps is one that is constant on each $I_i\times I_j$ for a partition of $[0,1]$ into $k$ intervals; step graphons also encode vertex and edge weights.

:::

::: {#exm-graphon-examples .example name="Examples of graph limits"}

1. *Half graph.* The bipartite graph on $\{v_i\}\cup\{w_j\}$ with $v_iw_j$ an edge iff $i\le j$ has associated graphons converging pointwise almost everywhere to $W(x,y)=1$ if $x+y\le\frac12$ or $x+y\ge\frac32$, and $0$ otherwise.

2. *Quasirandom graphs* of density tending to $p$ should converge to the constant graphon $W\equiv p$.

3. *Stochastic block model.* Half red, half blue vertices with adjacency probabilities $p_{rr},p_{bb},p_{rb}$ converge to the step graphon with those values on the four blocks.

4. *Checkerboard.* The adjacency matrix of $K_{n,n}$ with the two sides interleaved looks like an evenly spaced $0/1$ pattern, but relabelling the vertices gives the same graphon for every $n$, namely $W_{K_{2}}$ with two blocks. The limit is not the constant $\frac12$ graphon, so the vertex labelling must be allowed to change.

:::

::: {#fig-graphons-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.8]
\fill[shade] (0,1) -- (0.5,1) -- (0,0.5) -- cycle;
\fill[shade] (1,0) -- (0.5,0) -- (1,0.5) -- cycle;
\draw[cell frame] (0,0) rectangle (1,1);
\node[tick] at (0.5,-0.15) {$y$};
\node[tick] at (-0.15,0.5) {$x$};
\begin{scope}[xshift=2.2cm]
\draw[cell frame] (0,0) rectangle (1,1);
\fill[shade] (0,0.5) rectangle (0.5,1);
\fill[shade] (0.5,0) rectangle (1,0.5);
\end{scope}
\node[tick] at (0.5,-0.4) {half graph};
\node[tick] at (2.7,-0.4) {$W_{K_2}$ (checkerboard)};
\end{tikzpicture}
\end{center}
```

Two limit graphons: the half graph and the two block checkerboard (shaded means $W=1$).

:::
