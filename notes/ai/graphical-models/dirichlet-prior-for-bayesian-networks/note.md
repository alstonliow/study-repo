---
title: "Bayesian Learning of Network Parameters: Dirichlet Priors"
sources: [cs228-10]
requires: [ai/bayesian-networks/parameter-learning, math/statistics/bayesian/conjugate-priors]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Bayesian learning", categorical case, in our own wording; the dice numbers are our own. -->

Maximum likelihood returns one value of the parameters; Bayesian learning keeps a distribution over them, $p(\theta\mid D)\propto p(D\mid\theta)p(\theta)$, which expresses uncertainty and helps when data are scarce. The binary case (Beta prior) is in @thm-beta-binomial-update; for a conditional table with $K$ outcomes it is the Dirichlet distribution.

::: {#def-dirichlet .definition name="Dirichlet distribution"}

For $\alpha=(\alpha_1,\dots,\alpha_K)$ with $\alpha_k>0$, the *Dirichlet distribution* on the probability simplex $\theta_k\ge0,\ \sum_k\theta_k=1$ has density
$$
\mathrm{Dir}(\theta\mid\alpha)=\frac1{B(\alpha)}\prod_{k=1}^K\theta_k^{\alpha_k-1}.
$$
Its mean is $\theta_k=\alpha_k/\sum_j\alpha_j$.

:::

::: {#thm-dirichlet-categorical .theorem name="Dirichlet is conjugate to the categorical distribution"}

If $\theta\sim\mathrm{Dir}(\alpha)$ and $x_1,\dots,x_N$ are independent rolls with $P(x=k)=\theta_k$, with counts $N_k=\#\{j:x_j=k\}$, then $\theta\mid D\sim\mathrm{Dir}(\alpha_1+N_1,\dots,\alpha_K+N_K)$.

:::

::: {.proof}

1. The likelihood is $\prod_k\theta_k^{N_k}$.
2. Posterior $\propto$ likelihood $\times$ prior $\propto\prod_k\theta_k^{N_k+\alpha_k-1}$.
3. This is the kernel of $\mathrm{Dir}(\alpha+N)$, and a density is determined by its kernel up to normalisation.

:::

Posterior mean: $\mathbb E[\theta_k\mid D]=\frac{N_k+\alpha_k}{N+\sum_j\alpha_j}$. For $\alpha_k=1$ for all $k$ this is Laplace smoothing (@def-laplace-smoothing), so smoothing is Bayesian learning with a uniform prior. For a die with $N=10$ rolls and counts $(3,0,7)$ over three faces and $\alpha=(1,1,1)$, the estimate is $(4,1,8)/13$ instead of the maximum-likelihood $(0.3,0,0.7)$, which would give face $2$ probability $0$.

In a Bayesian network, with independent Dirichlet priors on every conditional table $p(x_i\mid\mathrm{pa}=u)$, the posteriors are again independent Dirichlets, with the counts $N_{i,u,k}$ of @def-count-normalize added to the prior counts. Exponential families all have conjugate priors, but a conjugate prior may fit one's beliefs poorly, and for complex models one falls back on MCMC or variational inference.
