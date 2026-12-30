---
title: "Behavior Cloning and DAgger"
sources: [res-cs285-homework-imitation-learning]
requires: [ai/reinforcement-learning/policy-gradient]
status: draft
---

<!-- Added 2026-12-08 from UC Berkeley CS285 (Fall 2023) Homework 1 (analysis question and the description of behavior cloning and DAgger), in our own wording. The compounding-error theorem and its proof are our own. -->

<!-- Added 2026-12-30: the paragraph on inverse reinforcement learning (maximum entropy model, deterministic dynamics) is our own derivation; the run in example.md uses our own numbers. -->

Reinforcement learning needs a reward and many trials. If an expert is available, can the agent simply be trained to copy it? The catch is that the copy is trained on the expert's states but run on its own.

::: {#def-behavior-cloning .definition name="Behavior cloning"}

Let $\pi^*$ be a deterministic expert and $\mathcal{D}=\{(s_i,a_i)\}$ the states and actions from expert trajectories. *Behavior cloning* fits a policy $\pi_\theta$ by supervised learning on $\mathcal{D}$, for example by maximizing $\sum_i\log\pi_\theta(a_i\mid s_i)$ (@def-stochastic-policy) or minimizing a squared error for continuous actions.

:::

Training is under the expert's state distribution $p_{\pi^*}$, deployment under $p_{\pi_\theta}$. Write $p_\pi(s_t)$ for the distribution of the state at step $t$ of an episode of horizon $T$.

::: {#thm-bc-compounding-error .theorem name="Compounding error of behavior cloning"}

Suppose $\pi_\theta(a_t\neq\pi^*(s_t)\mid s_t)\le\varepsilon$ for every state $s_t$ that the expert can reach. Then for every $t$
$$
\sum_{s_t}\bigl|p_{\pi_\theta}(s_t)-p_{\pi^*}(s_t)\bigr|\le 2(t-1)\varepsilon .
$$
If rewards satisfy $|r(s_t)|\le R_{\max}$, the return $J(\pi)=\sum_{t=1}^T\mathbb{E}_{p_\pi(s_t)}r(s_t)$ satisfies $J(\pi^*)-J(\pi_\theta)\le R_{\max}T(T-1)\varepsilon=O(T^2\varepsilon)$.

:::

::: {.proof}

1. Run $\pi_\theta$ and let $G_t$ be the event that it has copied the expert's action at all steps $1,\dots,t-1$. Along such a history the state sequence is a possible expert history, and its probability under $\pi_\theta$ is its probability under $\pi^*$ times the probabilities of the copied actions, at most $1$. Hence $P_\theta(s_t,G_t)\le p_{\pi^*}(s_t)$ for every $s_t$.

2. A union bound over the $t-1$ steps gives $P_\theta(G_t^c)\le(t-1)\varepsilon$. (Before the first mistake the history is an expert history, so the assumption applies at each step.)

3. Split $p_{\pi_\theta}(s_t)=P_\theta(s_t,G_t)+P_\theta(s_t,G_t^c)$. By step 1 the first part never exceeds $p_{\pi^*}(s_t)$, so
$$
\sum_{s_t}\bigl|P_\theta(s_t,G_t)-p_{\pi^*}(s_t)\bigr|=\sum_{s_t}\bigl(p_{\pi^*}(s_t)-P_\theta(s_t,G_t)\bigr)=1-P_\theta(G_t)=P_\theta(G_t^c).
$$

4. The second part sums to $P_\theta(G_t^c)$. By the triangle inequality the total is at most $2P_\theta(G_t^c)\le2(t-1)\varepsilon$.

5. For the return, $J(\pi^*)-J(\pi_\theta)=\sum_t\sum_{s_t}\bigl(p_{\pi^*}(s_t)-p_{\pi_\theta}(s_t)\bigr)r(s_t)\le R_{\max}\sum_{t=1}^T2(t-1)\varepsilon=R_{\max}T(T-1)\varepsilon$.

:::

The error grows quadratically in the horizon because one mistake puts the agent in a state the expert data never covers, where the policy has no reason to recover. @exm-imitation-learning-run shows this in numbers on a road where cloning never gets back.

::: {#def-dagger .definition name="DAgger"}

*Dataset aggregation* (DAgger) removes the mismatch by training on the states of the learner. Starting from the expert data $\mathcal{D}_0$ and a policy $\pi_1$ fitted to it, iterate for $n=1,2,\dots$:

1. run $\pi_n$ and record the states $s_1,s_2,\dots$ it visits;
2. ask the expert for the action $\pi^*(s_i)$ in each recorded state;
3. aggregate $\mathcal{D}_n=\mathcal{D}_{n-1}\cup\{(s_i,\pi^*(s_i))\}$ and fit $\pi_{n+1}$ to $\mathcal{D}_n$ by behavior cloning.

After $N$ rounds, return the policy that does best on test episodes.

:::

The training distribution of DAgger includes the states that the current policy reaches, so the recovery actions for its own mistakes are in the data. The price is that the expert must be queried in every visited state, which is expensive when the expert is a human.

Both methods copy actions. *Inverse reinforcement learning* instead learns the reward that the demonstrations seem to follow. It writes the reward of a whole trajectory $\tau$ as $R_\theta(\tau)$. For deterministic dynamics the *maximum entropy* model says that a possible trajectory occurs with probability

$$
p_\theta(\tau)=\frac{e^{R_\theta(\tau)}}{Z_\theta},\qquad Z_\theta=\sum_{\tau}e^{R_\theta(\tau)},
$$

so better trajectories are exponentially more likely. Differentiating, $\nabla_\theta\log Z_\theta=\mathbb{E}_{\tau\sim p_\theta}[\nabla_\theta R_\theta(\tau)]$. Hence the gradient of the mean log-likelihood of the demonstrations is

$$
\begin{aligned}
&\mathbb{E}_{\tau\sim\text{demo}}\bigl[\nabla_\theta R_\theta(\tau)\bigr]\\
&\quad-\mathbb{E}_{\tau\sim p_\theta}\bigl[\nabla_\theta R_\theta(\tau)\bigr].
\end{aligned}
$$

A step along it raises the reward on expert trajectories and lowers it on those the current model prefers.
