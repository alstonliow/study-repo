---
title: "Soft Actor-Critic"
sources: [res-spinningup-sac, res-cs285-homework-q-learning-and-actor-critic]
requires: [ai/reinforcement-learning/ddpg-and-td3]
status: draft
---

<!-- Added 2026-12-08 from Spinning Up (the SAC page) and UC Berkeley CS285 (Fall 2023) Homework 3 (entropy bonus, REINFORCE and REPARAMETRIZE actor updates), in our own wording. The two propositions and their proofs are our own. -->

DDPG explores by adding noise to a deterministic policy. Soft actor-critic (SAC) instead keeps the policy stochastic and rewards its entropy, so that exploration is part of the objective, and combines this with the twin critics of TD3.

::: {#def-max-entropy-rl .definition name="Entropy-regularized objective"}

With temperature $\alpha>0$ the agent maximizes
$$
\mathbb{E}_{\tau\sim\pi}\Bigl[\sum_{t\ge0}\gamma^t\bigl(r_t+\alpha\,\mathcal{H}(\pi(\cdot\mid s_t))\bigr)\Bigr],\qquad\mathcal{H}(\pi(\cdot\mid s))=\mathbb{E}_{a\sim\pi}[-\log\pi(a\mid s)].
$$
The soft value $V^\pi$ includes the entropy bonus at every step, the soft $Q^\pi(s,a)$ at every step after the first.

:::

With these definitions $V^\pi(s)=\mathbb{E}_{a\sim\pi}\bigl[Q^\pi(s,a)-\alpha\log\pi(a\mid s)\bigr]$ and the Bellman equation reads $Q^\pi(s,a)=\mathbb{E}_{s'}\bigl[r+\gamma V^\pi(s')\bigr]$. A sample $\tilde a'\sim\pi(\cdot\mid s')$ therefore gives the one-sample target used by SAC.

::: {#def-sac .definition name="Soft actor-critic (SAC)"}

SAC trains a stochastic policy $\pi_\theta$ and two critics $Q_{\phi_1},Q_{\phi_2}$ from a replay buffer $\mathcal{D}$.

1. *Critics* regress onto the shared target, with a fresh action from the current policy and Polyak-averaged target critics (@def-target-network),
$$
y=r+\gamma(1-d)\Bigl(\min_{j=1,2}Q_{\phi_j'}(s',\tilde a')-\alpha\log\pi_\theta(\tilde a'\mid s')\Bigr),\qquad\tilde a'\sim\pi_\theta(\cdot\mid s').
$$
2. *Actor* maximizes $\mathbb{E}_{s\sim\mathcal{D}}\,\mathbb{E}_{a\sim\pi_\theta}\bigl[\min_jQ_{\phi_j}(s,a)-\alpha\log\pi_\theta(a\mid s)\bigr]$.
3. *Temperature* $\alpha$ is fixed, or adjusted so that the entropy stays near a target, usually $-\dim\mathcal{A}$.

:::

The expectation over $a\sim\pi_\theta$ in the actor loss depends on $\theta$ through the sampling distribution. Two unbiased gradient estimators exist, both written for a function $f(s,a)$ such as $Q(s,a)-\alpha\log\pi_\theta(a\mid s)$ treated as fixed.

::: {#prp-reinforce-vs-reparametrize .proposition name="Score-function and reparametrized gradients"}

1. (REINFORCE) $\nabla_\theta\mathbb{E}_{a\sim\pi_\theta}[f(a)]=\mathbb{E}_{a\sim\pi_\theta}[f(a)\nabla_\theta\log\pi_\theta(a\mid s)]$.
2. (Reparametrization) If $a=g_\theta(s,\xi)$ with $\xi\sim\mathcal{N}(0,I)$ independent of $\theta$, for example $g_\theta=\tanh(\mu_\theta(s)+\sigma_\theta(s)\odot\xi)$, then $\nabla_\theta\mathbb{E}[f(a)]=\mathbb{E}_\xi\bigl[\nabla_af(a)|_{a=g_\theta(s,\xi)}\,\nabla_\theta g_\theta(s,\xi)\bigr]$.

:::

::: {.proof}

1. Write the expectation as $\int\pi_\theta(a\mid s)f(a)\,da$ and differentiate under the integral using $\nabla_\theta\pi_\theta=\pi_\theta\nabla_\theta\log\pi_\theta$.

2. The expectation equals $\mathbb{E}_\xi[f(g_\theta(s,\xi))]$ with a distribution free of $\theta$, so the gradient moves inside, and the chain rule gives the formula. $\square$

:::

The reparametrized estimator uses the derivative of the critic in the action and typically has much lower variance, while REINFORCE needs only values of $f$ and also works for discrete actions; the homework compares both, drawing one or ten action samples per state, since new actions cost no environment steps. The $\tanh$ bounds actions, and the standard deviation $\sigma_\theta(s)$ is a network output that depends on the state.
