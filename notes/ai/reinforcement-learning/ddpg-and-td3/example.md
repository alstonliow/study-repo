<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-ddpg-and-td3-run .example name="One TD3 update on two transitions" level="medium"}

*Problem:* The state $s$ and the action $a$ are numbers, $a\in[-1,1]$. The actor is $\mu_\theta(s)=\tanh(\theta_1s+\theta_2)$ with $\theta=(1,0)$ and target $\theta'=(0.5,0)$. The critics are $Q_{\phi_i}(s,a)=\phi_i\cdot(s,a,1)$ with $\phi_1=(1,0.5,0)$ and $\phi_2=(0.5,1,0.5)$; their targets start equal to them. Take $\gamma=0.9$, step size $\eta=0.1$, $\rho=0.995$, $c=0.5$. The batch is below; $\epsilon$ is the smoothing noise as drawn, before clipping. This step updates the actor too.

| $j$ | $s$ | $a$ | $r$ | $s'$ | $d$ | $\epsilon$ |
|---|---|---|---|---|---|---|
| 1 | 0.5 | 0.2 | 1 | 1 | 0 | 0.7 |
| 2 | -1 | -0.6 | 0 | 0.5 | 1 | -0.1 |

*Solution:*

1. Targets. The noise $0.7$ is clipped to $0.5$. Then $\tilde a'=\operatorname{clip}(\mu_{\theta'}(s')+\text{noise},-1,1)$ and $y=r+\gamma(1-d)\min(Q'_1,Q'_2)$.

| $j$ | $\mu_{\theta'}(s')$ | $\tilde a'$ | $Q'_1$ | $Q'_2$ | $y$ |
|---|---|---|---|---|---|
| 1 | 0.4621 | 0.9621 | 1.481 | 1.962 | 2.333 |
| 2 | 0.2449 | 0.1449 | 0.5725 | 0.8949 | 0 |

DDPG (one critic $Q'_1$, no noise) would give $y_1=2.108$.

2. Critic losses, the mean of $(Q-y)^2$:

| critic | $Q$ at $j=1$ | $Q$ at $j=2$ | loss |
|---|---|---|---|
| 1 | 0.6 | -1.3 | 2.347 |
| 2 | 0.95 | -0.6 | 1.136 |

3. With two transitions, the gradient of the mean is $\sum_j(Q_j-y_j)(s_j,a_j,1)$. One step $\phi_i\leftarrow\phi_i-\eta\cdot$ gradient:

| critic | gradient | new $\phi_i$ |
|---|---|---|
| 1 | (0.4335, 0.4334, -3.033) | (0.9566, 0.4567, 0.3033) |
| 2 | (-0.0915, 0.0834, -1.983) | (0.5091, 0.9917, 0.6983) |

4. Actor, with the new $\phi_1$. The gradient of the mean of $Q_{\phi_1}(s,\mu_\theta(s))$ is the mean of $0.4567\,(1-\mu^2)\,(s,1)$.

| $j$ | $s$ | $\mu_\theta(s)$ | $Q_{\phi_1}(s,\mu_\theta(s))$ |
|---|---|---|---|
| 1 | 0.5 | 0.4621 | 0.9926 |
| 2 | -1 | -0.7616 | -1.001 |

The mean is $-0.004246$, the gradient $(-0.006108,\,0.2755)$, and *ascent* gives $\theta=(0.9994,\,0.02755)$. The mean rises to $0.003342$.

5. Soft updates of the targets:

| target | new value |
|---|---|
| $\theta'$ | (0.5025, 0.000138) |
| $\phi'_1$ | (0.9998, 0.4998, 0.001516) |
| $\phi'_2$ | (0.5000, 1.0000, 0.5010) |

:::
