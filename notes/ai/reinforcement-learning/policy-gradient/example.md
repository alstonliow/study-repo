<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-policy-gradient-run .example name="One REINFORCE step with a softmax policy"}

*Problem:* Two states $x,y$ and two actions $0,1$. The policy is a softmax with one logit per state and action: $\theta_x=(0,0)$ and $\theta_y=(\ln3,0)$. A rollout visits $(s,a,r)=(x,1,1)$, $(y,0,0)$, $(x,0,2)$ and ends. With $\gamma=0.9$ and $\eta=0.1$, do one REINFORCE step (@def-reinforce).

*Solution:*

1. The policy is $\pi(\cdot\mid x)=(0.5,0.5)$ and $\pi(\cdot\mid y)=(0.75,0.25)$.

2. The utility is $u(\tau)=1+0.9\cdot0+0.81\cdot2=2.62$.

3. For each step, the gradient of $\log\pi$ in the logits of its state is $\mathbf e_a-\pi(\cdot\mid s)$:

| $t$ | state | action | gradient |
|---|---|---|---|
| 0 | $x$ | 1 | $(-0.5,\;0.5)$ |
| 1 | $y$ | 0 | $(0.25,\;-0.25)$ |
| 2 | $x$ | 0 | $(0.5,\;-0.5)$ |

4. Every step gets the weight $2.62$. Add the terms of the same state:

| state | sum | new $\theta_s$ | new $\pi(\cdot\mid s)$ |
|---|---|---|---|
| $x$ | $(0,\;0)$ | $(0,\;0)$ | $(0.5,\;0.5)$ |
| $y$ | $(0.655,\;-0.655)$ | $(1.164,\;-0.0655)$ | $(0.774,\;0.226)$ |

5. State $x$ was visited with both actions. Their two terms have equal weights and opposite signs, so they cancel.

:::
