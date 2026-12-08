---
title: "Consistency of the Maximum Likelihood Estimator"
sources: [cmu36705-15]
requires: [math/statistics/point-estimation/kl-divergence-and-likelihood]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 15, in our own wording. Asymptotic normality of the MLE is in the Fisher information note. -->

The MLE should converge to the true parameter as $n\to\infty$, the analogue of the law of large numbers. The proof views the MLE as empirical risk minimisation for a loss whose population version is the KL divergence, and needs a uniform law of large numbers.

Let $X_1,\dots,X_n\sim p(\cdot;\theta)$ with true parameter $\theta$, and for a candidate $\tilde\theta$ put
$$R_n(\tilde\theta,\theta)=\frac1n\sum_{i=1}^n\ln\frac{p(X_i;\theta)}{p(X_i;\tilde\theta)},\qquad R(\tilde\theta,\theta)=E_\theta\ln\frac{p(X;\theta)}{p(X;\tilde\theta)}=\operatorname{KL}\bigl(p(\cdot;\theta)\,\|\,p(\cdot;\tilde\theta)\bigr).$$
Minimising $R_n$ over $\tilde\theta$ is the same as maximising the likelihood, since the numerator does not depend on $\tilde\theta$. So $\hat\theta$ is an empirical risk minimiser, and its population risk is the KL divergence, which is $0$ exactly when $p(\cdot;\tilde\theta)=p(\cdot;\theta)$ almost everywhere.

::: {#def-strong-identifiability .definition name="Strong identifiability"}

The model is *identifiable* if $\theta_1\ne\theta_2$ implies $p(\cdot;\theta_1)\ne p(\cdot;\theta_2)$. It is *strongly identifiable* if for every $\epsilon>0$
$$\inf_{\tilde\theta:|\tilde\theta-\theta|\ge\epsilon}\operatorname{KL}\bigl(p(\cdot;\theta)\,\|\,p(\cdot;\tilde\theta)\bigr)>0.$$

:::

The two notions agree when the parameter space is compact (and the KL divergence is continuous in $\tilde\theta$); strong identifiability rules out distributions that get arbitrarily close to $p(\cdot;\theta)$ far from $\theta$.

::: {#thm-mle-consistency .theorem name="Consistency of the MLE"}

Suppose the model is strongly identifiable and the uniform law holds:
$$\sup_{\tilde\theta}\bigl|R_n(\tilde\theta,\theta)-R(\tilde\theta,\theta)\bigr|\to0\quad\text{in probability}.$$
Then $\hat\theta_{\mathrm{MLE}}\to\theta$ in probability.

:::

::: {.proof}

1. Fix $\epsilon>0$. By strong identifiability there is $\eta>0$ such that $\operatorname{KL}(p(\cdot;\theta)\|p(\cdot;\tilde\theta))\ge\eta$ whenever $|\tilde\theta-\theta|\ge\epsilon$. So it suffices to show $R(\hat\theta,\theta)<\eta$ with probability tending to $1$: then $|\hat\theta-\theta|<\epsilon$ with that probability.

2. Since $\hat\theta$ maximises the likelihood, $R_n(\hat\theta,\theta)\le R_n(\theta,\theta)=0$.

3. Therefore
   $$R(\hat\theta,\theta)=R(\hat\theta,\theta)-R_n(\hat\theta,\theta)+R_n(\hat\theta,\theta)\le\sup_{\tilde\theta}\bigl|R(\tilde\theta,\theta)-R_n(\tilde\theta,\theta)\bigr|.$$

4. By the uniform law the right side tends to $0$ in probability, hence is below $\eta$ with probability tending to $1$.

:::

The uniform law is the hard hypothesis. It holds when the class $\{\ln p(\cdot;\theta)/p(\cdot;\tilde\theta):\tilde\theta\}$ is a Glivenko–Cantelli class (@def-uniform-deviation), for example when its Rademacher complexity tends to $0$ (@sec-ai-learning-theory-rademacher-complexity).

::: {#exm-mle-inconsistent .example name="An inconsistent MLE"}

Measure each of $n$ individuals twice with the same instrument: $Y_{i1},Y_{i2}\sim N(\mu_i,\sigma^2)$ independently, with a separate mean $\mu_i$ for each individual and a common variance $\sigma^2$. The number of parameters grows with $n$, so the class of log-likelihood ratios is too large for a uniform law. The MLE of $\sigma^2$ is $\frac1{2n}\sum_i\sum_{j}(Y_{ij}-\bar Y_{i\cdot})^2=\frac1{4n}\sum_i(Y_{i1}-Y_{i2})^2$, which converges to $\sigma^2/2$, not to $\sigma^2$ (the Neyman–Scott example).

:::

Indeed $E(Y_{i1}-Y_{i2})^2=2\sigma^2$, so by the law of large numbers $\frac1{4n}\sum_i(Y_{i1}-Y_{i2})^2\to\frac{2\sigma^2}4=\frac{\sigma^2}2$.
