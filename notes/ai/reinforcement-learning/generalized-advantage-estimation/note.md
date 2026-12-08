---
title: "Generalized Advantage Estimation"
sources: [res-spinningup-policy-optimization-intro, res-cs285-homework-policy-gradients]
requires: [ai/reinforcement-learning/improving-policy-gradient, ai/reinforcement-learning/td-learning]
status: draft
---

<!-- Added 2026-12-08 from Spinning Up (policy optimization introduction, the choices of weights in the gradient) and UC Berkeley CS285 (Fall 2023) Homework 2 (the GAE part), in our own wording. The GAE definition is the one of Schulman et al. (2015) as the sources use it; that paper is not in raw/ (TODO: add a source). The propositions and proofs are our own. -->

An advantage estimate $\hat A_t=u_t-\hat V(s_t)$ built from the whole rollout is unbiased but noisy; the bootstrapped $\hat A_t=r_t+\gamma\hat V(s_{t+1})-\hat V(s_t)$ (@def-actor-critic) has low variance but inherits the error of $\hat V$. *Generalized advantage estimation* (GAE) interpolates between the two with one parameter $\lambda\in[0,1]$.

::: {#def-gae .definition name="Generalized advantage estimation"}

Let $\hat V$ be a value estimate with $\hat V=0$ at terminal states. The *TD residual* is $\delta_t=r_t+\gamma\hat V(s_{t+1})-\hat V(s_t)$, and the GAE advantage with parameters $\gamma,\lambda$ is
$$
\hat A_t^{\mathrm{GAE}(\gamma,\lambda)}=\sum_{l=0}^{T-t-1}(\gamma\lambda)^l\,\delta_{t+l}.
$$
Computed backwards through a rollout, $\hat A_t=\delta_t+\gamma\lambda\hat A_{t+1}$ with $\hat A_T=0$.

:::

::: {#prp-gae-extremes .proposition name="The two extremes"}

For $\lambda=0$, $\hat A_t=\delta_t$, the one-step bootstrapped estimate. For $\lambda=1$, $\hat A_t=\sum_{l\ge0}\gamma^l r_{t+l}-\hat V(s_t)$, the Monte Carlo estimate with baseline $\hat V$.

:::

::: {.proof}

1. For $\lambda=0$ only the term $l=0$ survives.

2. For $\lambda=1$ expand $\sum_l\gamma^l\delta_{t+l}=\sum_l\gamma^lr_{t+l}+\sum_l\bigl(\gamma^{l+1}\hat V(s_{t+l+1})-\gamma^l\hat V(s_{t+l})\bigr)$.

3. The second sum telescopes to $\gamma^{T-t}\hat V(s_T)-\hat V(s_t)=-\hat V(s_t)$ because $\hat V(s_T)=0$. $\square$

:::

::: {#prp-gae-unbiased .proposition name="GAE with the exact value function"}

If $\hat V=V^\pi$, then $\mathbb{E}[\delta_t\mid s_t,a_t]=A^\pi(s_t,a_t)$ and $\mathbb{E}[\delta_t\mid s_t]=0$, so $\mathbb{E}[\hat A_t\mid s_t,a_t]=A^\pi(s_t,a_t)$ for every $\lambda$.

:::

::: {.proof}

1. $\mathbb{E}[r_t+\gamma V^\pi(s_{t+1})\mid s_t,a_t]=Q^\pi(s_t,a_t)$, so $\mathbb{E}[\delta_t\mid s_t,a_t]=Q^\pi(s_t,a_t)-V^\pi(s_t)=A^\pi(s_t,a_t)$.

2. Averaging over $a_t\sim\pi$ gives $\mathbb{E}[A^\pi(s_t,a_t)\mid s_t]=0$.

3. For $l\ge1$, condition on $s_{t+l}$ first: $\mathbb{E}[\delta_{t+l}\mid s_t,a_t]=\mathbb{E}\bigl[\mathbb{E}[\delta_{t+l}\mid s_{t+l}]\mid s_t,a_t\bigr]=0$. Only the $l=0$ term of the sum remains. $\square$

:::

With an imperfect $\hat V$ the choice of $\lambda$ trades bias for variance: small $\lambda$ trusts $\hat V$, so the estimate is biased by its errors but depends on few random rewards; $\lambda=1$ does not depend on $\hat V$ except as a baseline, so it is unbiased but sums the noise of the whole rollout. The estimate replaces $\hat A_t$ in the policy gradient of @thm-future-utility-unbiased, and $\hat V$ is trained by regression onto targets such as $\hat A_t+\hat V(s_t)$ in the same loop. In practice $\hat V$ is a neural network and the estimates are normalized over the batch before the policy step.
