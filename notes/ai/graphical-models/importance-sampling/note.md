---
title: "Importance Sampling"
sources: [cs228-6]
requires: [ai/bayesian-networks/likelihood-weighting]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Sampling methods", importance sampling part, in our own wording. -->

Rejection sampling (@def-rejection-sampling) throws away every sample that disagrees with the evidence; if the evidence has probability $1\%$, $99\%$ of the work is wasted. Importance sampling keeps all samples from an easier distribution and corrects by weights.

::: {#def-importance-sampling .definition name="Importance sampling"}

To estimate $\mathbb E_{x\sim p}[f(x)]$, draw $x^1,\dots,x^T$ from a proposal $q$ with $q(x)>0$ wherever $p(x)f(x)\ne0$ and use
$$
\hat\mu=\frac1T\sum_{t=1}^Tf(x^t)\,w(x^t),\qquad w(x)=\frac{p(x)}{q(x)}.
$$

:::

::: {#prp-importance-unbiased .proposition name="Importance sampling is unbiased"}

$\mathbb E_q[\hat\mu]=\mathbb E_p[f]$, and $\operatorname{Var}(\hat\mu)=\frac1T\bigl(\mathbb E_q[f^2w^2]-(\mathbb E_p[f])^2\bigr)$. The variance is $0$ for $q(x)\propto|f(x)|p(x)$ when $f\ge0$.

:::

::: {.proof}

1. $\mathbb E_q[f(x)w(x)]=\sum_xq(x)f(x)\frac{p(x)}{q(x)}=\sum_xp(x)f(x)$.
2. The $T$ samples are independent, so the variance of the mean is $\frac1T\operatorname{Var}_q[fw]$, and $\operatorname{Var}_q[fw]=\mathbb E_q[f^2w^2]-(\mathbb E_q[fw])^2$ with $\mathbb E_q[fw]=\mathbb E_p[f]$ by step 1.
3. If $q=fp/\mu$ with $\mu=\mathbb E_p[f]$, then $fw=fp/q=\mu$ is constant, so the variance vanishes.

:::

The zero-variance proposal needs $\mu$, the quantity sought, so it only tells what to aim for: a $q$ close to $|f|p$.

## Evidence and conditionals

With hidden variables $z$ and evidence $e$ in a Bayesian network, $P(e)=\mathbb E_{z\sim q}[w_e(z)]$ with $w_e(z)=p(e,z)/q(z)$, estimated by $\frac1T\sum_tw_e(z^t)$; every sample counts. Likelihood weighting (@def-likelihood-weighting) is the case where $q$ is ancestral sampling with the evidence variables clamped.

A conditional $P(x_i\mid e)$ is a ratio $P(x_i,e)/P(e)$. Estimating both with the same samples gives the *normalised* estimator
$$
\hat P(x_i\mid e)=\frac{\sum_t\delta(z^t)\,w_e(z^t)}{\sum_tw_e(z^t)},\qquad\delta(z)=\mathbf 1[z\text{ consistent with }X_i=x_i].
$$
Using independent samples for numerator and denominator lets their errors compound (a low numerator with a high denominator); sharing the samples avoids this. The price is bias: for $T=1$ the estimate is $\delta(z^1)$, whose mean is $q(X_i=x_i)\ne P(x_i\mid e)$. Numerator and denominator are each unbiased and converge, so the ratio is *asymptotically* unbiased as $T\to\infty$.
