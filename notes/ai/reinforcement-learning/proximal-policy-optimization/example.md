<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-proximal-policy-optimization-run .example name="Two epochs on one batch"}

*Problem:* Two states $x,y$ and two actions $0,1$. The policy is a softmax with one logit per state and action, all $0$. The critic is a table with $V(x)=1$ and $V(y)=2$. One episode gives the batch below and then terminates. Take $\gamma=0.9$, $\lambda=0.8$, $\varepsilon=0.2$, $c_v=0.5$, $c_H=0.01$. Do two epochs of PPO (@def-ppo) on the whole batch.

To keep the numbers simple, each epoch is one step of plain gradient descent on the loss, with rate $1$ for the logits and $0.1$ for $V$. No gradient clipping is used.

*Solution:*

1. Compute GAE once, with the initial $V$ (@def-gae). The advantages have mean $1.731$ and standard deviation $0.7084$ (dividing by $4$). Normalise with these, adding nothing to the deviation.

| $t$ | $(s,a,r)$ | $\delta_t$ | $\hat A_t$ | $G_t$ | normalised |
|---|---|---|---|---|---|
| 0 | $(x,0,1)$ | 1.8 | 2.169 | 3.169 | 0.6193 |
| 1 | $(y,1,0)$ | $-1.1$ | 0.5128 | 2.513 | $-1.719$ |
| 2 | $(x,1,0)$ | 0.8 | 2.24 | 3.24 | 0.7192 |
| 3 | $(y,0,4)$ | 2 | 2 | 4 | 0.3804 |

2. *Epoch 1.* Here $\theta=\theta_{\text{old}}$: every $\pi(a_t\mid s_t)=0.5$ and every $\rho_t=1$. So each term of the objective is the normalised advantage.

3. *Epoch 2* uses the parameters after the first step (the last table below).

| $t$ | $\pi(a_t\mid s_t)$ | $\rho_t$ | $\rho\hat A$ | clipped | min |
|---|---|---|---|---|---|
| 0 | 0.4938 | 0.9875 | 0.6115 | 0.6115 | 0.6115 |
| 1 | 0.3717 | 0.7435 | $-1.278$ | $-1.375$ | $-1.375$ |
| 2 | 0.5062 | 1.012 | 0.7282 | 0.7282 | 0.7282 |
| 3 | 0.6283 | 1.257 | 0.478 | 0.4565 | 0.4565 |

4. The quantities of the two epochs, each computed before that epoch's step:

| quantity | epoch 1 | epoch 2 |
|---|---|---|
| mean of the min | 0 | 0.1053 |
| mean $(V-G)^2$ | 3.497 | 3.183 |
| mean entropy | 0.6931 | 0.6765 |
| loss $\ell$ | 1.741 | 1.479 |
| KL estimate | 0 | 0.01706 |
| clip fraction | 0 | 0.5 |

The gradients of $\ell$, as totals per parameter, and the values after each step:

| | epoch 1 | epoch 2 |
|---|---|---|
| grad $\theta_x$ | $(0.01249,-0.01249)$ | $(0.01246,-0.01246)$ |
| grad $\theta_y$ | $(-0.2624,0.2624)$ | $(0.00061,-0.00061)$ |
| grad $V(x),V(y)$ | $(-1.102,-0.6282)$ | $(-1.047,-0.5968)$ |
| new $\theta_x$ | $(-0.01249,0.01249)$ | $(-0.02495,0.02495)$ |
| new $\theta_y$ | $(0.2624,-0.2624)$ | $(0.2618,-0.2618)$ |
| new $V(x),V(y)$ | $(1.110,\,2.063)$ | $(1.215,\,2.122)$ |

5. A third epoch, starting from these values, has $\rho=(0.9751,\,0.744,\,1.025,\,1.256)$ and loss $1.337$.

:::
