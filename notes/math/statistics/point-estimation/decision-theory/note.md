---
title: "Decision Theory: Risk, Bayes and Minimax Estimators"
sources: [cmu36705-14]
requires: [math/statistics/point-estimation/unbiased-estimators]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 14, in our own wording. Minimax lower bounds (Le Cam, Fano, Assouad) belong to the MIT 6.441 notes and are not repeated here. -->

An estimator is a function of the data; to say which is best one needs a criterion. Decision theory scores an estimator by the loss it incurs on average, as a function of the unknown parameter.

::: {#def-risk .definition name="Loss and risk"}

A *loss function* $L(\theta,\hat\theta)\ge0$ measures the cost of estimating $\theta$ by $\hat\theta$: for example squared error $(\theta-\hat\theta)^2$, absolute error $|\theta-\hat\theta|$, zero–one loss $\mathbf 1[\theta\ne\hat\theta]$. The *risk* of the estimator $\hat\theta=\hat\theta(X_1,\dots,X_n)$ is
$$R(\theta,\hat\theta)=E_\theta\,L\bigl(\theta,\hat\theta(X_1,\dots,X_n)\bigr).$$

:::

For squared error the risk is the mean squared error, $R(\theta,\hat\theta)=\operatorname{Var}_\theta(\hat\theta)+\operatorname{bias}_\theta(\hat\theta)^2$ (@sec-math-statistics-point-estimation-unbiased-estimators).

::: {#exm-risk-crossing .example name="Two risk functions that cross"}

Let $X\sim N(\theta,1)$ with squared error, $\hat\theta_1=X$ and $\hat\theta_2=3$. Then $R(\theta,\hat\theta_1)=1$ and $R(\theta,\hat\theta_2)=(3-\theta)^2$, which is smaller exactly for $2<\theta<4$. Neither estimator has smaller risk at all $\theta$.

:::

Since risk functions typically cross, one compares estimators by a single number computed from the risk function.

::: {#def-max-bayes-risk .definition name="Maximum risk, Bayes risk, minimax risk"}

The *maximum risk* of $\hat\theta$ is $\bar R(\hat\theta)=\sup_{\theta\in\Theta}R(\theta,\hat\theta)$. The *Bayes risk* under a prior $\pi$ is $B_\pi(\hat\theta)=\int R(\theta,\hat\theta)\pi(\theta)\,d\theta$. A *Bayes estimator* minimises $B_\pi$ over all estimators; a *minimax estimator* minimises $\bar R$. The *minimax risk* is $R_n(\Theta)=\inf_{\hat\theta}\sup_\theta R(\theta,\hat\theta)$.

:::

The two aims of decision theory are to find the minimax risk and an estimator that attains it.

::: {#thm-bayes-estimator-posterior-risk .theorem name="Bayes estimators minimise the posterior risk"}

Let $\pi(\theta\mid x)$ be the posterior and $r(\hat\theta\mid x)=\int L(\theta,\hat\theta(x))\pi(\theta\mid x)\,d\theta$ the posterior risk. Then $B_\pi(\hat\theta)=\int r(\hat\theta\mid x)\,m(x)\,dx$, where $m$ is the marginal density of the data, and the estimator that minimises $r(\cdot\mid x)$ for each $x$ is a Bayes estimator. For squared error loss it is the posterior mean, for absolute error loss the posterior median, for zero–one loss the posterior mode.

:::

::: {.proof}

1. Write $p(x,\theta)=p(x\mid\theta)\pi(\theta)=\pi(\theta\mid x)m(x)$ for the joint density. By Fubini,
   $$B_\pi(\hat\theta)=\iint L(\theta,\hat\theta(x))\,p(x\mid\theta)\pi(\theta)\,dx\,d\theta=\int\Bigl(\int L(\theta,\hat\theta(x))\pi(\theta\mid x)\,d\theta\Bigr)m(x)\,dx.$$

2. The integrand is non-negative and the inner term for a given $x$ depends on $\hat\theta$ only through its value $\hat\theta(x)$. Minimising it separately at each $x$ minimises the integral.

3. For squared error, $\int(\theta-a)^2\pi(\theta\mid x)\,d\theta=\operatorname{Var}(\theta\mid x)+(E[\theta\mid x]-a)^2$, minimised at $a=E[\theta\mid x]$.

:::

This is the Bayes estimator of @def-bayes-estimator, now seen as the best estimator for the average risk.

::: {#thm-constant-risk-minimax .theorem name="A constant-risk Bayes estimator is minimax"}

If $\hat\theta$ is a Bayes estimator for some prior $\pi$ and $R(\theta,\hat\theta)=c$ for all $\theta$, then $\hat\theta$ is minimax.

:::

::: {.proof}

1. For any estimator $\tilde\theta$, the maximum is at least the average: $\sup_\theta R(\theta,\tilde\theta)\ge B_\pi(\tilde\theta)$.

2. Since $\hat\theta$ minimises $B_\pi$, $B_\pi(\tilde\theta)\ge B_\pi(\hat\theta)=\int c\,\pi(\theta)\,d\theta=c=\sup_\theta R(\theta,\hat\theta)$.

:::

::: {#exm-minimax-bernoulli .example name="Estimating a Bernoulli parameter"}

Let $X_1,\dots,X_n\sim\text{Bernoulli}(p)$, $Y=\sum_iX_i$, squared error. The sample mean $\hat p_1=Y/n$ has $R(p,\hat p_1)=p(1-p)/n$ and maximum risk $1/(4n)$. The posterior mean under a $\text{Beta}(\alpha,\alpha)$ prior with $\alpha=\sqrt n/2$ is $\hat p_2=(Y+\sqrt n/2)/(n+\sqrt n)$. Its variance is $np(1-p)/(n+\sqrt n)^2$ and its bias is $(np+\sqrt n/2)/(n+\sqrt n)-p=\frac{\sqrt n(1-2p)}{2(n+\sqrt n)}$, and the $p$-dependent terms cancel, leaving
$$R(p,\hat p_2)=\frac n{4(n+\sqrt n)^2}\quad\text{for all }p.$$
By @thm-constant-risk-minimax, $\hat p_2$ is minimax, and its maximum risk is smaller than $1/(4n)$. Yet for large $n$, $\hat p_1$ has smaller risk except in a small interval around $p=\tfrac12$, which shows that the maximum risk is an imperfect summary.

:::
