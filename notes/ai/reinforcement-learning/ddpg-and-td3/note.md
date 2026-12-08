---
title: "Target Networks, DDPG and TD3"
sources: [res-spinningup-ddpg, res-spinningup-td3, res-cs285-homework-q-learning-and-actor-critic]
requires: [ai/reinforcement-learning/deep-q-networks, ai/reinforcement-learning/improving-policy-gradient]
status: draft
---

<!-- Added 2026-12-08 from Spinning Up (the DDPG and TD3 pages) and UC Berkeley CS285 (Fall 2023) Homework 3 (hard and soft target updates), in our own wording. The two propositions and their proofs are our own. -->

Deep Q-learning (@def-q-network) takes a maximum over actions, which is a table lookup for a few actions but an optimization problem for continuous ones. DDPG replaces the maximum by a learned deterministic policy, and TD3 repairs the overestimation that this invites.

::: {#def-target-network .definition name="Target network"}

The regression target of Q-learning, $y=r+\gamma(1-d)\max_{a'}Q_\phi(s',a')$, depends on the weights $\phi$ being trained, so every gradient step moves its own target. A *target network* $Q_{\phi'}$ is a lagging copy of the critic used only inside $y$. A *hard update* sets $\phi'\leftarrow\phi$ every $K$ steps; a *soft (Polyak) update* after every step sets
$$
\phi'\leftarrow\rho\,\phi'+(1-\rho)\,\phi,\qquad\rho\in(0,1)\text{ close to }1 .
$$

:::

The soft update is an exponential moving average: after $k$ steps $\phi'_k=\rho^k\phi'_0+(1-\rho)\sum_{j=0}^{k-1}\rho^j\phi_{k-j}$, so the target follows the weights with a delay of about $1/(1-\rho)$ steps. The first DQN of @def-experience-replay had no target network; later versions use the hard update.

::: {#def-ddpg .definition name="Deep deterministic policy gradient (DDPG)"}

DDPG learns a critic $Q_\phi(s,a)$ and a deterministic actor $\mu_\theta(s)$ from a replay buffer $\mathcal{D}$ of transitions $(s,a,r,s',d)$, with target copies $\phi',\theta'$ of both. The critic minimizes
$$
\mathbb{E}_{\mathcal{D}}\Bigl[\bigl(Q_\phi(s,a)-r-\gamma(1-d)\,Q_{\phi'}(s',\mu_{\theta'}(s'))\bigr)^2\Bigr],
$$
the target policy $\mu_{\theta'}$ standing in for the maximizing action. The actor takes gradient ascent steps on $\mathbb{E}_{s\sim\mathcal{D}}\bigl[Q_\phi(s,\mu_\theta(s))\bigr]$ with $\phi$ held fixed, and both target networks follow by Polyak updates. Since $\mu_\theta$ is deterministic, the behaviour policy adds noise, $a=\operatorname{clip}(\mu_\theta(s)+\epsilon)$; at test time there is none.

:::

The actor gradient is the chain rule $\nabla_\theta Q_\phi(s,\mu_\theta(s))=\nabla_aQ_\phi(s,a)|_{a=\mu_\theta(s)}\,\nabla_\theta\mu_\theta(s)$, which is why $Q$ must be differentiable in the action. Because the buffer holds data of old policies, the method is off-policy.

::: {#prp-max-overestimation .proposition name="Maximizing noisy estimates overestimates"}

If $\hat Q(a)$ are random estimates of $Q(a)$, then $\mathbb{E}\max_a\hat Q(a)\ge\max_a\mathbb{E}\hat Q(a)$, and $\mathbb{E}\min_{i}\hat Q_i(a)\le\min_i\mathbb{E}\hat Q_i(a)$ for estimates $\hat Q_1,\hat Q_2$ of the same value.

:::

::: {.proof}

1. For each $a$, $\max_{a'}\hat Q(a')\ge\hat Q(a)$ pointwise; taking expectations, $\mathbb{E}\max_{a'}\hat Q(a')\ge\mathbb{E}\hat Q(a)$ for every $a$, hence for the maximizing $a$.

2. The second claim follows in the same way from $\min_i\hat Q_i\le\hat Q_j$ for each $j$. $\square$

:::

So even when each $\hat Q$ is unbiased, the Bellman target $r+\gamma\max_{a'}\hat Q(s',a')$ is biased upwards, and a policy maximizing $\hat Q$ also exploits the errors of the critic. TD3 (twin delayed DDPG) adds three remedies to DDPG.

::: {#def-td3 .definition name="Twin delayed DDPG (TD3)"}

1. *Clipped double Q-learning.* Two critics $Q_{\phi_1},Q_{\phi_2}$ are trained on one shared target built from the smaller target value,
$$
y=r+\gamma(1-d)\min_{i=1,2}Q_{\phi_i'}\bigl(s',\tilde a'\bigr).
$$
2. *Target policy smoothing.* The next action is the smoothed target action $\tilde a'=\operatorname{clip}\bigl(\mu_{\theta'}(s')+\operatorname{clip}(\epsilon,-c,c),a_{\mathrm{low}},a_{\mathrm{high}}\bigr)$, $\epsilon\sim\mathcal{N}(0,\sigma^2)$, which regularizes sharp peaks of $Q$ in the action.
3. *Delayed updates.* The actor, trained to maximize $Q_{\phi_1}(s,\mu_\theta(s))$, and the target networks are updated less often than the critics.

:::
