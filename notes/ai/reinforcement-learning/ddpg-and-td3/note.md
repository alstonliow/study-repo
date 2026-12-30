---
title: "DDPG and TD3"
sources: [res-spinningup-ddpg, res-spinningup-td3, res-cs285-homework-q-learning-and-actor-critic]
requires: [ai/reinforcement-learning/deep-q-networks, ai/reinforcement-learning/improving-policy-gradient]
status: draft
---

<!-- Added 2026-12-08 from Spinning Up (the DDPG and TD3 pages) and UC Berkeley CS285 (Fall 2023) Homework 3 (hard and soft target updates), in our own wording. The two propositions and their proofs are our own. -->
<!-- 2026-12-30: the target network and the overestimation proposition moved to ai/reinforcement-learning/deep-q-networks; algorithm block and settings added after the Spinning Up DDPG and TD3 pages, in our own words; the settings are usual values of programs. -->

Deep Q-learning takes a maximum over actions. With a few actions it looks at each output of the network. With continuous actions, such as a torque, the maximum is an optimization problem at every step. How can Q-learning still be used?

DDPG trains a second network, a policy, to return the maximizing action. TD3 repairs the overestimation that this invites. Both use a replay buffer and target networks (@def-target-network), updated softly. As in @sec-ai-reinforcement-learning-deep-q-networks, $d=1$ only if $s'$ is terminal, not if a time limit cut the episode. Each action coordinate is taken to lie in $[-1,1]$; rescale it before it goes to the environment.

::: {#def-ddpg .definition name="Deep deterministic policy gradient (DDPG)"}

DDPG learns a critic $Q_\phi(s,a)$ and a deterministic actor $\mu_\theta(s)$ from a replay buffer $\mathcal{D}$ of transitions $(s,a,r,s',d)$, with target copies $\phi',\theta'$ of both. The critic minimizes the mean of $\bigl(Q_\phi(s,a)-y\bigr)^2$ over $\mathcal{D}$, where

$$
y=r+\gamma(1-d)\,Q_{\phi'}\bigl(s',\mu_{\theta'}(s')\bigr),
$$

the target policy $\mu_{\theta'}$ standing in for the maximizing action. The actor takes gradient ascent steps on $\mathbb{E}_{s\sim\mathcal{D}}\bigl[Q_\phi(s,\mu_\theta(s))\bigr]$ with $\phi$ held fixed, and both target networks follow by Polyak updates. Since $\mu_\theta$ is deterministic, the behaviour policy adds noise $\epsilon$, giving $a=\operatorname{clip}(\mu_\theta(s)+\epsilon,-1,1)$; at test time there is none.

:::

The actor gradient is the chain rule:

$$
\begin{aligned}
&\nabla_\theta Q_\phi(s,\mu_\theta(s))\\
&\quad=\nabla_aQ_\phi(s,a)\big|_{a=\mu_\theta(s)}\,\nabla_\theta\mu_\theta(s).
\end{aligned}
$$

So $Q$ must be differentiable in the action. Because the buffer holds data of old policies, the method is off-policy.

The actor searches for actions where the critic is large, and so also for actions where the critic is wrong on the high side. This adds to the bias of @prp-max-overestimation. TD3 (twin delayed DDPG) has three remedies.

::: {#def-td3 .definition name="Twin delayed DDPG (TD3)"}

1. *Clipped double Q-learning.* Two critics $Q_{\phi_1},Q_{\phi_2}$ are trained on one shared target built from the smaller target value,
$$
y=r+\gamma(1-d)\min_{i=1,2}Q_{\phi_i'}\bigl(s',\tilde a'\bigr).
$$
2. *Target policy smoothing.* The next action is the smoothed target action $\tilde a'=\operatorname{clip}\bigl(\mu_{\theta'}(s')+\operatorname{clip}(\epsilon,-c,c),-1,1\bigr)$, $\epsilon\sim\mathcal{N}(0,\sigma^2I)$, which regularizes sharp peaks of $Q$ in the action.
3. *Delayed updates.* The actor, trained to maximize $Q_{\phi_1}(s,\mu_\theta(s))$, and the target networks are updated less often than the critics.

:::

```{=latex}
\begin{algorithm}
\caption{TD3}
\begin{algorithmic}
\INPUT Environment, $T$, $B$, $p$, $n_0$, $n_1$, $\sigma_e$, $\sigma$, $c$
\STATE initialize $\theta,\phi_1,\phi_2$ and the copies $\theta',\phi_1',\phi_2'$
\STATE $D\gets$ empty; $s\gets$ reset the environment
\FOR{$t=1,\dots,T$}
    \IF{$t\le n_0$}
        \STATE $a\gets$ uniform in $[-1,1]^m$
    \ELSE
        \STATE $a\gets\operatorname{clip}(\mu_\theta(s)+\mathcal{N}(0,\sigma_e^2I),-1,1)$
    \ENDIF
    \STATE take $a$; store $(s,a,r,s',d)$, $d=$ terminated
    \STATE $s\gets s'$; reset if terminated or truncated
    \IF{$t\ge n_1$}
        \STATE sample $B$ transitions from $D$
        \STATE $\epsilon\gets\operatorname{clip}(\mathcal{N}(0,\sigma^2I),-c,c)$
        \STATE $\tilde a'\gets\operatorname{clip}(\mu_{\theta'}(s')+\epsilon,-1,1)$
        \STATE $y\gets r+\gamma(1-d)\min_iQ_{\phi_i'}(s',\tilde a')$
        \STATE descend on the mean of $(Q_{\phi_i}(s,a)-y)^2$, $i=1,2$
        \IF{$t$ is a multiple of $p$}
            \STATE ascend in $\theta$ on the mean of $Q_{\phi_1}(s,\mu_\theta(s))$
            \STATE $\theta'\gets\rho\theta'+(1-\rho)\theta$
            \STATE $\phi_i'\gets\rho\phi_i'+(1-\rho)\phi_i$, $i=1,2$
        \ENDIF
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Here $m$ is the number of action coordinates, $n_0$ the number of random first steps, $n_1\ge B$ the step at which updates begin and $p$ the delay of the actor. The noise has standard deviation $\sigma_e$ for exploration, and $\sigma$ clipped at $c$ for smoothing. DDPG is the same program with one critic, no smoothing noise ($\sigma=0$) and $p=1$. @exm-ddpg-and-td3-run does one update by hand.

Usual settings are $\rho=0.995$, step size $10^{-3}$, $B=100$ to $256$, a buffer of $10^6$, $n_0=10^4$ and $\sigma_e=0.1$; for TD3 also $\sigma=0.2$, $c=0.5$ and $p=2$. If $Q$ grows far above any possible return, check $d$ and that no gradient flows into $y$. Seeds matter as much as for DQN.
