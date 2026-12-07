---
title: "Convergence in Mean"
sources: [mit18650-1]
requires: [math/probability/limit-theorems/modes-of-convergence]
status: draft
---

<!-- Source: MIT 18.650 (Fall 2016), Chapter 1 (mit18650-1), own wording; split from modes-of-convergence 2026-12-07 (block ids unchanged; the remark on expectations is now prose). -->

Convergence of $X_n$ to $X$ in the senses of @def-convergence-in-probability does not control expectations: with $\Pr(X_n=n)=1/n$ and $X_n=0$ otherwise, $X_n\to0$ in probability but $E[X_n]=1$. Expectations do converge when the $X_n$ are monotone and non-negative (monotone convergence) or bounded by one integrable variable (dominated convergence). Convergence in mean asks for the expectation of the distance itself to vanish.

::: {#def-lp-convergence .definition name="Convergence in mean of order p"}

Let $p\ge1$. $X_n\to X$ *in $L^p$* (in mean of order $p$) if $E[|X_n|^p]$ and $E[|X|^p]$ are finite and
$$\lim_{n\to\infty}E\bigl[|X_n-X|^p\bigr]=0 .$$
For $p=2$ this is *convergence in mean square*.

:::

::: {#prp-lp-convergence .proposition name="Convergence in $L^p$ is stronger than in probability"}

1. If $X_n\to X$ in $L^p$, then $X_n\to X$ in $L^q$ for every $1\le q\le p$.
2. If $X_n\to X$ in $L^p$ for some $p\ge1$, then $X_n\to X$ in probability.

:::

::: {.proof}

1. Let $Y=|X_n-X|$. The function $y\mapsto y^{p/q}$ is convex on $[0,\infty)$ because $p/q\ge1$, so Jensen's inequality gives $\bigl(E[Y^q]\bigr)^{p/q}\le E[Y^p]$.

2. Hence $E[|X_n-X|^q]\le\bigl(E[|X_n-X|^p]\bigr)^{q/p}\to0$, which is part 1.

3. For part 2 fix $\varepsilon>0$. By the generalised Markov inequality (@thm-generalised-markov) applied to $|X_n-X|^p$,
   $$\Pr\bigl(|X_n-X|>\varepsilon\bigr)\le\frac{E[|X_n-X|^p]}{\varepsilon^p}\to0 .$$

:::

The converse of part 2 fails for the reason above: with $\Pr(X_n=n)=1/n$, $X_n\to0$ in probability but $E[|X_n|]=1$ for every $n$.
