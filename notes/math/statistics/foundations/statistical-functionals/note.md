---
title: "Statistical Functionals, Plug-In Estimators and Influence Functions"
sources: [cmu36705-7, cmu36705-19]
requires: [math/statistics/foundations/empirical-cdf, math/statistics/foundations/slutsky-and-delta-method]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lectures 7 (section 4) and 19, in our own wording. The asymptotic normality theorem is quoted under "regularity conditions", as in the lecture. -->

Often the quantity of interest is a property of the whole distribution, such as its mean, variance or median, without any parametric model. Such a property is a functional of the distribution, and the natural estimator evaluates it at the empirical distribution.

::: {#def-statistical-functional .definition name="Statistical functional, plug-in estimator"}

A *statistical functional* is a map $\psi$ from distributions $P$ (or CDFs $F$) to $\mathbb R$ or $\mathbb R^k$. Given $X_1,\dots,X_n\sim P$ with empirical distribution $P_n=\frac1n\sum_i\delta_{X_i}$ (@def-empirical-cdf), the *plug-in estimator* is $\hat\psi_n=\psi(P_n)$.

:::

Examples, with $\int g\,dP_n=\frac1n\sum_ig(X_i)$:

| Functional $\psi(P)$ | Plug-in estimator $\psi(P_n)$ |
|---|---|
| mean $\int x\,dP$ | $\bar X_n$ |
| variance $\int x^2dP-(\int x\,dP)^2$ | $\frac1n\sum_i(X_i-\bar X_n)^2$ |
| covariance $E[XY]-E[X]E[Y]$ | $\frac1n\sum_i(X_i-\bar X_n)(Y_i-\bar Y_n)$ |
| $\alpha$-quantile $\inf\{t:F(t)\ge\alpha\}$ | $\inf\{t:F_n(t)\ge\alpha\}$ |
| Kolmogorov–Smirnov distance $\sup_x\lvert F(x)-F_0(x)\rvert$ | $\sup_x\lvert F_n(x)-F_0(x)\rvert$ |

Plug-in estimators are consistent when $\psi$ is regular and $F_n$ is uniformly close to $F$, which is what the Glivenko–Cantelli theorem (@thm-glivenko-cantelli) provides.

::: {#def-influence-function .definition name="Influence function"}

The *influence function* of $\psi$ at $P$ is
$$\varphi(x)=\varphi(x,P)=\lim_{\epsilon\to0}\frac{\psi\bigl((1-\epsilon)P+\epsilon\delta_x\bigr)-\psi(P)}{\epsilon},$$
the rate at which $\psi$ changes when a small mass is moved to the point $x$. The *empirical influence function* is $\hat\varphi(x)=\varphi(x,P_n)$.

:::

::: {#exm-influence-mean-variance .example name="Mean and variance"}

For the mean, $\psi((1-\epsilon)P+\epsilon\delta_x)=(1-\epsilon)\mu+\epsilon x$, so $\varphi(x)=x-\mu$. For the variance, $\psi((1-\epsilon)P+\epsilon\delta_x)=(1-\epsilon)E X^2+\epsilon x^2-\bigl((1-\epsilon)\mu+\epsilon x\bigr)^2$, whose derivative at $\epsilon=0$ is $x^2-EX^2-2\mu(x-\mu)=(x-\mu)^2-\sigma^2$.

:::

::: {#thm-functional-asymptotic-normality .theorem name="Asymptotic normality of plug-in estimators, quoted"}

If $\psi$ satisfies regularity conditions (a Hadamard-differentiability condition), then
$$\sqrt n\bigl(\psi(P_n)-\psi(P)\bigr)\Rightarrow N(0,\tau^2),\qquad\tau^2=\int\varphi(x)^2\,dP(x).$$
A consistent estimator is $\hat\tau^2=\frac1n\sum_i\hat\varphi(X_i)^2$, and $\psi(P_n)\pm z_{\alpha/2}\hat\tau/\sqrt n$ is an asymptotic $1-\alpha$ confidence interval.

:::

The idea is a first-order expansion $\psi(P_n)-\psi(P)\approx\frac1n\sum_i\varphi(X_i)$, to which the CLT applies because $E\varphi(X)=0$; it is the nonparametric analogue of the delta method (@thm-delta-method).

For the mean, $\hat\tau^2=\frac1n\sum_i(X_i-\bar X_n)^2$, and the interval is the usual one. For the $r$-quantile $\xi=F^{-1}(r)$ with density $p$ positive at $\xi$, $\varphi(x)=\frac{r-1}{p(\xi)}$ for $x\le\xi$ and $\frac r{p(\xi)}$ for $x>\xi$, so
$$\tau^2=\frac{r^2(1-r)+(1-r)^2r}{p(\xi)^2}=\frac{r(1-r)}{p(\xi)^2}.$$
This needs an estimate of the density at $\xi$ (@sec-math-statistics-linear-models-kernel-density-estimation); the bootstrap avoids it (@sec-math-statistics-interval-estimation-bootstrap-variance).
