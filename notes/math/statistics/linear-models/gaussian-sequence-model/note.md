---
title: "The Gaussian Sequence Model and Thresholding"
sources: [cmu36705-22]
requires: [math/probability/limit-theorems/sub-gaussian-variables, math/statistics/point-estimation/decision-theory]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 22, in our own wording; the oracle bound is proved by cases. -->

The Gaussian sequence model is the cleanest setting for high-dimensional estimation: many parameters are measured once each with independent Gaussian noise, and the question is what structure on the parameter vector makes consistent estimation possible.

::: {#def-gaussian-sequence-model .definition name="Gaussian sequence model"}

Observe $Y_i=\theta_i+\varepsilon_i$ for $i=1,\dots,d$, with $\varepsilon_i\sim N(0,\sigma^2/n)$ independent. The dimension $d$ may grow with $n$.

:::

The variance $\sigma^2/n$ is that of the average of $n$ observations $N(\theta_i,\sigma^2)$. Many parametric and nonparametric problems reduce to this model with constraints on $\theta$.

The estimator $\hat\theta=Y$ has $\ell_2$ risk $E\|\hat\theta-\theta\|_2^2=\sigma^2d/n$, the parametric rate; it is minimax over $\mathbb R^d$ and is consistent only if $d\ll n$. When $d\ge n$ one needs structure, the most natural being sparsity: many $\theta_i$ are $0$ or nearly $0$.

::: {#def-thresholding .definition name="Hard and soft thresholding"}

With threshold $t>0$, *hard thresholding* is $\hat\theta_i=Y_i\mathbf 1[|Y_i|\ge t]$ and *soft thresholding* is $\hat\theta_i=\operatorname{sign}(Y_i)\max\{|Y_i|-t,0\}$.

:::

They solve penalised least squares problems. Hard thresholding minimises $\frac12\|Y-a\|_2^2+\frac{t^2}2\sum_i\mathbf 1[a_i\ne0]$: coordinatewise, $a_i=0$ costs $Y_i^2/2$ and $a_i=Y_i$ costs $t^2/2$ (the best nonzero choice), so one keeps $Y_i$ exactly when $|Y_i|\ge t$. Soft thresholding minimises $\frac12\|Y-a\|_2^2+t\|a\|_1$ (the lasso), by a subgradient computation in each coordinate.

::: {#lem-max-gaussian-noise .lemma name="Maximum of Gaussian noise"}

If $\varepsilon_1,\dots,\varepsilon_d\sim N(0,s^2)$, then with probability at least $1-\delta$, $\max_i|\varepsilon_i|\le s\sqrt{2\ln(2d/\delta)}$.

:::

::: {.proof}

By the Gaussian tail bound (@thm-sub-gaussian-tail) and the union bound, $\Pr(\max_i|\varepsilon_i|\ge u)\le2de^{-u^2/(2s^2)}$; set the right side to $\delta$.

:::

::: {#thm-hard-thresholding-oracle .theorem name="Oracle inequality for hard thresholding"}

Take $t=2\sigma\sqrt{2\ln(2d/\delta)/n}$. With probability at least $1-\delta$,
$$\|\hat\theta-\theta\|_2^2\le9\sum_{i=1}^d\min\bigl(\theta_i^2,\,t^2/4\bigr).$$

:::

::: {.proof}

1. By @lem-max-gaussian-noise with $s=\sigma/\sqrt n$, with probability at least $1-\delta$ all $|\varepsilon_i|<t/2$. Work on this event and bound the error in each coordinate.

2. If $|\theta_i|\ge3t/2$: $|Y_i|\ge|\theta_i|-t/2\ge t$, so $\hat\theta_i=Y_i$ and the error is $\varepsilon_i^2\le t^2/4=\min(\theta_i^2,t^2/4)$.

3. If $|\theta_i|<t/2$: $|Y_i|<t$, so $\hat\theta_i=0$ and the error is $\theta_i^2=\min(\theta_i^2,t^2/4)$.

4. If $t/2\le|\theta_i|<3t/2$: the error is $\varepsilon_i^2\le t^2/4$ if the coordinate is kept, and $\theta_i^2<9t^2/4$ if it is set to zero. In both cases it is at most $9t^2/4=9\min(\theta_i^2,t^2/4)$.

5. Summing the coordinatewise bounds, each at most $9\min(\theta_i^2,t^2/4)$, proves the claim.

:::

The bound is that of an oracle who knows which coordinates exceed the noise level: a coordinate with $|\theta_i|\ll t$ costs $\theta_i^2$, a large one costs about $t^2\asymp\sigma^2\ln d/n$. If only $s$ coordinates are nonzero, the risk is of order $s\,\sigma^2\ln(d)/n$, which can be small even when $d\gg n$.
