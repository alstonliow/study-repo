---
title: "The Probabilistic Method: Expectation and the Union Bound"
sources: [mit18226-1]
requires: [math/probability/limit-theorems/concentration-inequalities]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1 (introduction) and Lecture 2 (opening), in our own wording; proofs written out in steps. -->

The probabilistic method proves that an object with a desired property exists by choosing an object at random and showing that the property holds with positive probability. Two elementary tools carry most of the first applications.

::: {#prp-averaging-principle .proposition name="Averaging principle"}

Let $X$ be a random variable on a finite probability space. Then $\Pr(X\ge E[X])>0$ and $\Pr(X\le E[X])>0$.

:::

::: {.proof}

1. Suppose $\Pr(X\ge E[X])=0$. Then $X<E[X]$ at every outcome of positive probability.

2. Taking expectations gives $E[X]<E[X]$, a contradiction. The second claim is the same argument for $-X$. $\blacksquare$

:::

::: {#prp-union-bound .proposition name="Union bound"}

For events $A_1,\dots,A_m$,
$$
\Pr(A_1\cup\dots\cup A_m)\le\Pr(A_1)+\dots+\Pr(A_m).
$$
In particular, if $\sum_i\Pr(A_i)<1$, then with positive probability none of the "bad events" $A_i$ occurs.

:::

::: {.proof}

Apply Markov's inequality (@thm-markov-inequality) to $X=\sum_i\mathbf 1_{A_i}\ge\mathbf 1_{A_1\cup\dots\cup A_m}$, or compare $E[\mathbf 1_{A_1\cup\dots\cup A_m}]\le E[X]$ directly. $\blacksquare$

:::

::: {#thm-large-bipartite-subgraph .theorem name="Large bipartite subgraph"}

Every graph with $m$ edges has a bipartite subgraph with at least $m/2$ edges.

:::

::: {.proof}

1. Colour every vertex black or white, uniformly and independently. Let $E'$ be the set of edges whose endpoints get different colours. Then $(V,E')$ is a bipartite subgraph.

2. Each edge lies in $E'$ with probability $1/2$, so $E[|E'|]=m/2$ by linearity of expectation.

3. By @prp-averaging-principle some colouring has $|E'|\ge m/2$. $\blacksquare$

:::

::: {#rmk-first-moment-method-1 .remark name="Two flavours of argument"}

An argument by the averaging principle (@thm-large-bipartite-subgraph) needs only the expectation and no independence. An argument by the union bound needs a small total probability of bad events. The later notes of this branch refine them: alteration repairs the few bad events that occur, the second moment method handles dependent events through the variance, and the Lovász local lemma replaces the sum of probabilities by a local condition.

:::

::: {#fig-first-moment-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {\tiny b};
\node[small vertex] (b) at (1.6,0) {\tiny w};
\node[small vertex] (c) at (1.6,1.4) {\tiny b};
\node[small vertex] (d) at (0,1.4) {\tiny w};
\draw[hl] (a)--(b);
\draw[hl] (b)--(c);
\draw[hl] (c)--(d);
\draw[hl] (d)--(a);
\draw[faint] (a)--(c);
\end{tikzpicture}
\end{center}
```

A black/white colouring of a graph with $5$ edges: the $4$ highlighted edges join different colours and form the bipartite subgraph, more than the guaranteed $5/2$.

:::
