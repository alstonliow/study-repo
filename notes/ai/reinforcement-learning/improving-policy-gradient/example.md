<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-improving-policy-gradient-run .example name="Reward-to-go, baseline and critic"}

*Problem:* Take the policy and the rollout of @exm-policy-gradient-run: $\theta_x=(0,0)$, $\theta_y=(\ln3,0)$, and $(s,a,r)=(x,1,1)$, $(y,0,0)$, $(x,0,2)$, then the end; $\gamma=0.9$, $\eta=0.1$. Do one policy step with reward-to-go, one with the baseline $b(x)=b(y)=1$, then fit this baseline to the returns with rate $0.5$, and do one pass of one-step actor-critic.

*Solution:*

1. The returns are $u=(2.62,\;1.8,\;2)$. As in REINFORCE with a learned baseline, step $t$ gets no factor $\gamma^t$, the weights are not normalised, and the terms are added without dividing by $N$.

2. The gradients of $\log\pi$ are $(-0.5,0.5)$, $(0.25,-0.25)$ and $(0.5,-0.5)$. Multiply each by its weight and add by state:

| weights | $x$ sum | $y$ sum |
|---|---|---|
| $(2.62,\,1.8,\,2)$ | $(-0.31,\,0.31)$ | $(0.45,\,-0.45)$ |
| $(1.62,\,0.8,\,1)$ | $(-0.31,\,0.31)$ | $(0.2,\,-0.2)$ |

3. The new parameters:

| weights | new $\theta_x$ | new $\theta_y$ |
|---|---|---|
| $u_t$ | $(-0.031,\,0.031)$ | $(1.144,\,-0.045)$ |
| $u_t-1$ | $(-0.031,\,0.031)$ | $(1.119,\,-0.02)$ |

With the factor $\gamma^t$ of @thm-future-utility-unbiased and no baseline, the weights would be $(2.62,1.62,1.62)$.

4. Then the baseline learns, one time step at a time: $b(s_t)\gets b(s_t)+0.5\,\bigl(u_t-b(s_t)\bigr)$.

| $t$ | state | $u_t$ | $b$ before | $b$ after |
|---|---|---|---|---|
| 0 | $x$ | 2.62 | 1 | 1.81 |
| 1 | $y$ | 1.8 | 1 | 1.4 |
| 2 | $x$ | 2 | 1.81 | 1.905 |

5. Actor-critic starts again from the given $\theta$, with $\hat V(x)=\hat V(y)=1$ and critic rate $\beta=0.5$. Each step computes $\delta$, then moves the critic, then the actor. The last step ends the episode, so it has no next value.

| $t$ | $\delta$ | new $\hat V(s_t)$ | $\pi(\cdot\mid s_t)$ used |
|---|---|---|---|
| 0 | 0.9 | 1.45 | $(0.5,\,0.5)$ |
| 1 | 0.305 | 1.1525 | $(0.75,\,0.25)$ |
| 2 | 0.55 | 1.725 | $(0.4775,\,0.5225)$ |

| $t$ | $\theta_x$ after | $\theta_y$ after |
|---|---|---|
| 0 | $(-0.045,\,0.045)$ | $(1.099,\,0)$ |
| 1 | $(-0.045,\,0.045)$ | $(1.106,\,-0.0076)$ |
| 2 | $(-0.0163,\,0.0163)$ | $(1.106,\,-0.0076)$ |

:::
