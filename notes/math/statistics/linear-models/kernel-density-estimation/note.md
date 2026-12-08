---
title: "Kernel Density Estimation"
sources: [cmu36705-26]
requires: [math/statistics/linear-models/nonparametric-regression, math/statistics/point-estimation/decision-theory]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 26 (sections 1 and 2), in our own wording. The lecture writes the variance constant with a typo; here it is $\int K^2$. Nonparametric regression is already covered by the neighbouring note. -->

The empirical CDF estimates a distribution function without assumptions, but a density needs smoothness. The kernel density estimator replaces each observation by a small bump.

::: {#def-kernel-density-estimator .definition name="Kernel and kernel density estimator"}

A *kernel* is a symmetric function $K\ge0$ with $\int K=1$ and $\int t^2K(t)\,dt<\infty$; examples are the Gaussian kernel, the boxcar $\mathbf 1[|x|<\tfrac12]$ and the Epanechnikov kernel $\frac34(1-x^2)\mathbf 1[|x|<1]$. For a *bandwidth* $h>0$ put $K_h(x)=\frac1hK(x/h)$. From $Y_1,\dots,Y_n\sim p$ the *kernel density estimator* is
$$\hat p(y)=\frac1n\sum_{i=1}^nK_h(Y_i-y).$$

:::

In $d$ dimensions one uses a product kernel $K_h(x)=h^{-d}\prod_jK(x_j/h)$ or a bandwidth matrix.

::: {#prp-kde-bias-variance .proposition name="Bias and variance of the KDE"}

Let $p''$ be bounded and put $\mu_2=\int t^2K(t)\,dt$, $\rho=\int K(t)^2dt$. As $h\to0$ and $nh\to\infty$,
$$E\,\hat p(y)=p(y)+\tfrac12\mu_2p''(y)h^2+o(h^2),\qquad\operatorname{Var}\hat p(y)=\frac{\rho\,p(y)}{nh}+o\Bigl(\frac1{nh}\Bigr).$$

:::

::: {.proof}

1. Substituting $u=y+th$, $E\hat p(y)=\int K_h(u-y)p(u)\,du=\int K(t)p(y+th)\,dt$. Taylor expansion $p(y+th)=p(y)+thp'(y)+\frac{t^2h^2}2p''(y)+\cdots$ and the facts $\int K=1$, $\int tK=0$ give the bias $\frac12\mu_2p''(y)h^2$.

2. The $Y_i$ are i.i.d., so $\operatorname{Var}\hat p(y)=\frac1n\operatorname{Var}K_h(Y-y)=\frac1n\bigl(E[K_h^2(Y-y)]-(E K_h(Y-y))^2\bigr)$.

3. $E[K_h^2(Y-y)]=\frac1h\int K(t)^2p(y+th)\,dt\approx\frac{\rho\,p(y)}h$, and $(EK_h(Y-y))^2\approx p(y)^2$ is of lower order. Hence $\operatorname{Var}\hat p(y)\approx\rho\,p(y)/(nh)$.

:::

The bias grows with $h$ and the variance shrinks with $h$: the bias–variance tradeoff. Both tend to $0$ if $h\to0$ and $nh\to\infty$, so $\hat p(y)\to p(y)$ in probability.

::: {#thm-kde-rate .theorem name="Optimal bandwidth and rate"}

The integrated mean squared error is $\mathrm{IMSE}\approx\frac{\mu_2^2\int p''^2}4h^4+\frac\rho{nh}$. It is minimised by $h_n=\bigl(\frac{\rho}{\mu_2^2\int p''^2}\bigr)^{1/5}n^{-1/5}$, and then $\mathrm{IMSE}=O(n^{-4/5})$.

:::

::: {.proof}

1. Integrating squared bias plus variance over $y$ gives $\mathrm{IMSE}\approx c_1h^4+c_2/(nh)$ with $c_1=\frac{\mu_2^2}4\int p''^2$ and $c_2=\rho\int p=\rho$.

2. Setting the derivative $4c_1h^3-c_2/(nh^2)$ to zero gives $h^5=c_2/(4c_1n)$, which is the stated $h_n$.

3. At this $h$ both terms are of order $n^{-4/5}$.

:::

This is slower than the parametric rate $n^{-1}$. In $d$ dimensions the rate becomes $n^{-4/(4+d)}$, the curse of dimensionality. In practice $h$ is chosen by cross-validation (@sec-math-statistics-linear-models-model-selection-criteria). Kernel density estimates are what the standard error of a quantile estimator needs (@sec-math-statistics-foundations-statistical-functionals).
