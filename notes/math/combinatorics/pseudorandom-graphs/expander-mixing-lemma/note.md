---
title: "The Expander Mixing Lemma"
sources: [mit18225-3.2]
requires: [math/combinatorics/pseudorandom-graphs/quasirandom-graphs]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 3.2, in our own wording; proofs written out in steps. Cheeger's inequality is stated without proof (its two halves are problem-set exercises D7 and D8). -->

::: {#def-nd-lambda-graph .definition name="$(n,d,\lambda)$-graph"}

An *$(n,d,\lambda)$-graph* is an $n$-vertex $d$-regular graph whose adjacency eigenvalues $d=\lambda_1\ge\lambda_2\ge\dots\ge\lambda_n$ satisfy $\max_{i\ne1}|\lambda_i|\le\lambda$. A *bipartite-$(n,d,\lambda)$-graph* is a $d$-regular bipartite graph with $n$ vertices in each part and second largest eigenvalue at most $\lambda$.

:::

::: {#thm-expander-mixing .theorem name="Expander mixing lemma"}

If $G$ is an $(n,d,\lambda)$-graph, then for all $X,Y\subseteq V(G)$,
$$
\Bigl|e(X,Y)-\frac dn|X||Y|\Bigr|\le\lambda\sqrt{|X||Y|}.
$$

:::

::: {.proof}

1. Let $A$ be the adjacency matrix and $J$ the all-ones matrix. The vector $\mathbf 1$ is an eigenvector of $A$ with eigenvalue $d$ and of $J$ with eigenvalue $n$, so it is an eigenvector of $A-\frac dnJ$ with eigenvalue $0$.

2. Every other eigenvector $v\perp\mathbf 1$ of $A$ satisfies $Jv=0$, hence is an eigenvector of $A-\frac dnJ$ with the same eigenvalue. So $\|A-\frac dnJ\|=\max_{i\ne1}|\lambda_i|\le\lambda$.

3. Therefore
$$
\Bigl|e(X,Y)-\frac dn|X||Y|\Bigr|=\Bigl|\bigl\langle\mathbf 1_X,(A-\tfrac dnJ)\mathbf 1_Y\bigr\rangle\Bigr|\le\lambda|\mathbf 1_X||\mathbf 1_Y|=\lambda\sqrt{|X||Y|}.\ \blacksquare
$$

:::

::: {#fig-expander-mixing-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \draw[regionA] (0,0) ellipse (0.9 and 0.6) node {$X$};
  \draw[regionB] (3.2,0) ellipse (0.9 and 0.6) node {$Y$};
  \draw[faint] (0.7,0.3)--(2.5,0.3) (0.7,0)--(2.5,-0.2) (0.7,-0.3)--(2.5,0.1);
  \node[lab] at (1.6,-1.0) {$e(X,Y)\approx\frac dn|X||Y|$};
\end{tikzpicture}
\end{center}
```

In an $(n,d,\lambda)$-graph the number of edges between any two sets is close to its expected value, with an error governed by the sizes of the sets, so even small sets are controlled

:::

::: {#thm-bipartite-expander-mixing .theorem name="Bipartite expander mixing lemma"}

If $G$ is a bipartite-$(n,d,\lambda)$-graph with parts $V,W$, then $|e(X,Y)-\frac dn|X||Y||\le\lambda\sqrt{|X||Y|}$ for all $X\subseteq V$, $Y\subseteq W$.

:::

<!-- Left as an exercise in the lecture notes (same proof with the biadjacency matrix B: the operator norm of B - (d/n) J is the second largest singular value, which is at most lambda). Not written out. -->

::: {#thm-cheeger .theorem name="Cheeger's inequality"}

Let $G$ be an $n$-vertex $d$-regular graph with spectral gap $\kappa=d-\lambda_2$. Its edge-expansion ratio $h(G)=\min_{0<|S|\le n/2}e(S,V\setminus S)/|S|$ satisfies
$$
\frac\kappa2\le h(G)\le\sqrt{2d\kappa}.
$$

:::

<!-- Stated without proof. The lower bound is an expander-mixing argument (exercise D7); the upper bound is the harder direction (exercise D8, via the second eigenvector and a sweep cut). Both bounds are tight up to constants: the cube {0,1}^d gives h=1, kappa=2, and the n-cycle gives h=Theta(1/n), kappa=Theta(1/n^2). -->

::: {#rmk-expander-families .remark name="Expanders"}

A family of $d$-regular graphs is a family of *expanders* if the spectral gaps are bounded below by a positive constant; by Cheeger's inequality this is equivalent to the edge-expansion ratios being bounded below. Expanders mix rapidly, which is useful for Monte Carlo algorithms. A partial converse of the expander mixing lemma (Bilu–Linial): if $|e(X,Y)-\frac dn|X||Y||\le\beta\sqrt{|X||Y|}$ for all $X,Y$, then $G$ is an $(n,d,\lambda)$-graph with $\lambda=O(\beta\log(2d/\beta))$; the logarithm is necessary.

:::
