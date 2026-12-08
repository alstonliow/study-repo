---
title: "Offline Reinforcement Learning: CQL, AWAC and IQL"
sources: [res-cs285-homework-exploration-and-offline-rl]
requires: [ai/reinforcement-learning/deep-q-networks, ai/reinforcement-learning/imitation-learning, ai/reinforcement-learning/improving-policy-gradient]
status: draft
---

<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 5 (descriptions of CQL, AWAC and IQL), in our own wording. The propositions and their proofs are our own. -->

In *offline* reinforcement learning the agent learns from a fixed dataset $\mathcal{D}$ collected by a behavior policy $\pi_\beta$ and never acts in the environment. The Q-learning target $r+\gamma\mathbb{E}_{a'\sim\pi}Q(s',a')$ evaluates $Q$ at actions $a'$ that the data may never contain. There is no new experience to reveal that a high value there is wrong, so the policy that maximizes $Q$ walks toward exactly these overestimated out-of-distribution (OOD) actions. The three methods below each keep the learned policy or critic close to the data.

::: {#def-cql .definition name="Conservative Q-learning (CQL)"}

For discrete actions, CQL adds to the TD error a regularizer weighted by $\alpha>0$,
$$
\alpha\,\frac1N\sum_{i=1}^N\Bigl(\log\sum_{a}\exp Q(s_i,a)-Q(s_i,a_i)\Bigr),
$$
over dataset pairs $(s_i,a_i)$. Minimizing it lowers the soft maximum of $Q$ over all actions and raises $Q$ on the action in the data, which yields a lower-bounding, conservative critic.

:::

Each summand is nonnegative, since $\sum_a\exp Q(s_i,a)\ge\exp Q(s_i,a_i)$, and it is near $0$ only when $Q(s_i,a_i)$ is the largest value in its state by a margin, so the penalty acts exactly on actions with a higher value than the logged one.

::: {#prp-kl-advantage-policy .proposition name="Advantage-weighted policy"}

For a state $s$, advantages $A(s,a)$, a behavior policy $\pi_\beta$ and $\lambda>0$, the policy maximizing $\mathbb{E}_{a\sim\pi}[A(s,a)]-\lambda D_{KL}(\pi\|\pi_\beta)$ is $\pi^*(a)=\pi_\beta(a)\exp(A(s,a)/\lambda)/Z$ with $Z=\sum_a\pi_\beta(a)\exp(A(s,a)/\lambda)$.

:::

::: {.proof}

1. Expand $D_{KL}(\pi\|\pi^*)=\sum_a\pi\log\frac{\pi}{\pi_\beta}-\frac1\lambda\sum_a\pi A+\log Z$.

2. Multiply by $-\lambda$ and rearrange: $\mathbb{E}_\pi[A]-\lambda D_{KL}(\pi\|\pi_\beta)=\lambda\log Z-\lambda D_{KL}(\pi\|\pi^*)$.

3. $D_{KL}\ge0$ with equality only for $\pi=\pi^*$ (@thm-gibbs-inequality), so $\pi^*$ is the unique maximizer. $\square$

:::

::: {#def-awac .definition name="Advantage-weighted actor-critic (AWAC)"}

AWAC does not represent $\pi^*$ of @prp-kl-advantage-policy but fits $\pi_\theta$ to it by minimizing $D_{KL}(\pi^*\|\pi_\theta)$. Dropping terms free of $\theta$ and writing the expectation under $\pi_\beta$ as an average over the dataset, this is the weighted maximum likelihood
$$
\max_\theta\ \mathbb{E}_{(s,a)\sim\mathcal{D}}\Bigl[\log\pi_\theta(a\mid s)\exp\bigl(\tfrac1\lambda A^{\pi_k}(s,a)\bigr)\Bigr],
$$
with $A$ computed from a critic trained by TD learning whose next action is drawn from the current $\pi_\theta$. For a constant critic it is behavior cloning (@def-behavior-cloning).

:::

Here the normalizer $Z$ is treated as constant; the next actions come from $\pi_\theta$, which stays close to the data, so the critic is queried little off the dataset.

::: {#def-iql .definition name="Implicit Q-learning (IQL)"}

For $\tau\in(0,1)$ the *expectile loss* is $L_2^\tau(u)=|\tau-\mathbb{1}\{u\le0\}|\,u^2$. IQL trains a state value $V_\psi$ and a critic $Q_\theta$ by
$$
L_V(\psi)=\mathbb{E}_{(s,a)\sim\mathcal{D}}\bigl[L_2^\tau\bigl(Q_\theta(s,a)-V_\psi(s)\bigr)\bigr],\qquad L_Q(\theta)=\mathbb{E}_{(s,a,s')\sim\mathcal{D}}\Bigl[\bigl(r+\gamma V_\psi(s')-Q_\theta(s,a)\bigr)^2\Bigr],
$$
and extracts the policy with the AWAC objective of @def-awac.

:::

::: {#prp-expectile .proposition name="The expectile"}

The minimizer $m$ of $\mathbb{E}[L_2^\tau(x-m)]$ over $m$ satisfies $\tau\,\mathbb{E}[(x-m)_+]=(1-\tau)\,\mathbb{E}[(m-x)_+]$. For $\tau=\tfrac12$ it is $\mathbb{E}[x]$.

:::

::: {.proof}

1. The weight is $\tau$ for $u=x-m>0$ and $1-\tau$ for $u\le0$, so $L_2^\tau(x-m)=\tau(x-m)_+^2+(1-\tau)(m-x)_+^2$.

2. Differentiating in $m$ gives $-2\tau\,\mathbb{E}(x-m)_++2(1-\tau)\,\mathbb{E}(m-x)_+$, and setting it to zero is the stated condition.

3. For $\tau=\tfrac12$ it reads $\mathbb{E}(x-m)_+=\mathbb{E}(m-x)_+$, that is $\mathbb{E}[x-m]=0$. $\square$

:::

For $\tau$ near $1$ positive errors are weighted heavily, so $V_\psi(s)$ is pushed toward the largest value of $Q_\theta(s,a)$ among the actions the dataset contains in $s$: a soft maximum over in-distribution actions only. Therefore the backup $r+\gamma V_\psi(s')$ never evaluates an OOD action, and the critic can be trained completely before the actor.
