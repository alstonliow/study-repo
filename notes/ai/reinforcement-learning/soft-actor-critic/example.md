<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-soft-actor-critic-run .example name="One SAC update on two transitions" level="medium"}

*Problem:* States and actions are numbers. The policy is $a=\tanh(ms+\sigma\xi)$ with $m=0.5$ and $\sigma=0.5$ (the trained parameters are $m$ and $\log\sigma$). The critics are $Q_{\phi_i}(s,a)=\phi_i\cdot(s,a,1)$ with $\phi_1=(1,0.5,0)$, $\phi_2=(0.5,1,0.5)$, and targets equal to them. Take $\gamma=0.9$, step size $0.1$ for all, $\rho=0.995$, $\alpha=0.2$, $\bar H=-1$. The noise $\xi'$ is used at $s'$ and $\xi$ at $s$.

| $j$ | $s$ | $a$ | $r$ | $s'$ | $d$ | $\xi'$ | $\xi$ |
|---|---|---|---|---|---|---|---|
| 1 | 0.5 | 0.2 | 1 | 1 | 0 | 1 | 0.4 |
| 2 | -1 | -0.6 | 0 | 0.5 | 1 | -0.5 | -1.2 |

*Solution:*

1. Next actions. Here $\log\pi=\log N-\log(1-a^2)$, where $\log N=-\xi^2/2-\log\sigma-\frac12\log2\pi$.

| $j$ | $u$ | $\tilde a'$ | $\log N$ | $\log\pi$ |
|---|---|---|---|---|
| 1 | 1.0 | 0.7616 | -0.7258 | 0.1418 |
| 2 | 0.0 | 0.0 | -0.3508 | -0.3508 |

2. Targets $y=r+\gamma(1-d)(\min(Q'_1,Q'_2)-\alpha\log\pi)$:

| $j$ | $Q'_1$ | $Q'_2$ | $y$ |
|---|---|---|---|
| 1 | 1.381 | 1.762 | 2.217 |
| 2 | 0.5 | 0.75 | 0 |

3. Critics, mean squared error, one step with gradient $\sum_j(Q_j-y_j)(s_j,a_j,1)$:

| critic | $Q$ at $j=1,2$ | loss |
|---|---|---|
| 1 | 0.6, -1.3 | 2.153 |
| 2 | 0.95, -0.6 | 0.9829 |

| critic | gradient | new $\phi_i$ |
|---|---|---|
| 1 | (0.4914, 0.4566, -2.917) | (0.9509, 0.4543, 0.2917) |
| 2 | (-0.0336, 0.1066, -1.867) | (0.5034, 0.9893, 0.6867) |

4. Actor, with fresh actions at $s$ and the new critics:

| $j$ | $a$ | $\log\pi$ | $Q_1$ | $Q_2$ |
|---|---|---|---|---|
| 1 | 0.4219 | -0.1098 | 0.9588 | 1.356 |
| 2 | -0.8005 | 0.0781 | -1.023 | -0.6086 |

The smaller value is $Q_1$ both times, so the slope in the action is $w=0.4543$. The loss, the mean of $\alpha\log\pi-\min_iQ_i$, is $0.02883$.

5. Its gradient, by the chain rule of the note:

$$
\begin{aligned}
g_j^{m}&=\bigl(2\alpha a-w(1-a^2)\bigr)s,\\
g_j^{\log\sigma}&=\alpha(-1+2a\sigma\xi)\\
&\qquad{}-w(1-a^2)\,\sigma\xi.
\end{aligned}
$$

| $j$ | $g_j^{m}$ | $g_j^{\log\sigma}$ |
|---|---|---|
| 1 | -0.1024 | -0.2409 |
| 2 | 0.4834 | 0.0900 |
| mean | 0.1905 | -0.07545 |

One step goes from $(m,\log\sigma)=(0.5,-0.6931)$ to $(0.4809,-0.6856)$.

6. Temperature. The mean of $\log\pi$ in step 4 is $-0.01585$. The derivative of $J$ in $\log\alpha$ is $-\alpha(-0.01585+\bar H)=0.2032$. So $\alpha$ falls to $0.2\,e^{-0.02032}=0.1960$. It falls because the entropy, about $0.016$, is above the target $-1$.

7. Soft updates: $\phi'_1=(0.9998,0.4998,0.001459)$ and $\phi'_2=(0.5000,0.9999,0.5009)$.

:::
