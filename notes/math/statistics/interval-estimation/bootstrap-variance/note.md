---
title: "Monte Carlo and Bootstrap Variance Estimation"
sources: [cmu36705-20]
requires: [math/statistics/interval-estimation/bootstrap, math/statistics/foundations/statistical-functionals]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 20, in our own wording. The bootstrap resampling and the basic interval are in the Bootstrap note; this note adds the variance estimate and the plug-in/Monte Carlo split. -->

The standard error of an estimator $T=g(X_1,\dots,X_n)$ is usually not computable in closed form (think of the median). If $P$ were known, simulation would give it; the bootstrap does the same with $P_n$ in place of $P$.

::: {#prp-monte-carlo .proposition name="Monte Carlo"}

Let $T_1,\dots,T_B$ be i.i.d. draws of $T=g(X_1,\dots,X_n)$, each obtained by drawing a fresh sample $X_1,\dots,X_n\sim P$. As $B\to\infty$, $\frac1B\sum_jT_j\to E[T]$ and $\frac1B\sum_j(T_j-\bar T)^2\to\operatorname{Var}[T]$ in probability.

:::

This is the law of large numbers applied to the $T_j$ and to $T_j^2$; it avoids an $n$-dimensional integral over the joint density.

::: {#def-bootstrap-standard-error .definition name="Bootstrap variance estimate"}

The variance $\tau^2(P)=\operatorname{Var}_P[T]$ is a statistical functional of $P$. The bootstrap estimates it by $\tau^2(P_n)$ and approximates that by Monte Carlo: draw $X_1^*,\dots,X_n^*\sim P_n$ (that is, $n$ draws with replacement from the data), compute $T_j^*=g(X_1^*,\dots,X_n^*)$, repeat for $j=1,\dots,B$, and set
$$\hat\tau^2=\frac1B\sum_{j=1}^B\bigl(T_j^*-\bar T^*\bigr)^2.$$

:::

There are two separate approximations: $\tau^2(P)\approx\tau^2(P_n)$ (plug-in, error shrinking with $n$) and $\tau^2(P_n)\approx\hat\tau^2$ (Monte Carlo, error shrinking with $B$, which can be made as small as one likes).

Three confidence intervals follow for an estimator $\hat\psi_n$ with bootstrap values $\hat\psi^*_1,\dots,\hat\psi^*_B$:

1. *Normal interval*: $\hat\psi_n\pm z_{\alpha/2}\hat\tau$, valid when $\hat\psi_n$ is asymptotically normal.
2. *Percentile interval*: $[\hat\psi^*_{(\alpha/2)},\hat\psi^*_{(1-\alpha/2)}]$, the quantiles of the bootstrap values.
3. *Basic (reverse percentile) interval*: the interval built from the quantiles of $\hat\psi_n-\psi$ estimated by those of $\hat\psi^*-\hat\psi_n$ (@def-empirical-bootstrap-interval).
