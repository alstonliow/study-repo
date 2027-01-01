<!-- Added 2027-01-01: our own numbers, computed by script. -->

::: {#exm-differential-dynamic-programming-ilqr .example name="Three iterations of iLQR"}

*Problem:* The system of @exm-linearized-pendulum is $s_{t+1}=s_t+0.1\sin s_t+a_t$. The stage cost is $s^2+a^2$, the final cost $s^2$, $T=3$, $s_0=2$. Start from $a_0=a_1=a_2=0$ and apply @def-ddp.

*Solution:*

1. The first rollout gives the states $2,\ 2.091,\ 2.178,\ 2.26$ and the cost $18.22$.

2. Derivatives: $A_t=1+0.1\cos\bar s_t$, $B_t=1$, $c_s=2s$, $c_a=2a$, $c_{ss}=c_{aa}=2$, $c_{as}=0$. The backward pass starts with $v=2s_3=4.519$ and $V=2$.

| $t$ | $A_t$ | $q_s$ | $q_a$ | $Q_{ss}$ |
|---|---|---|---|---|
| 2 | 0.943 | 8.617 | 4.52 | 3.778 |
| 1 | 0.9503 | 10.35 | 6.486 | 4.609 |
| 0 | 0.9584 | 10.42 | 6.703 | 4.817 |

| $t$ | $Q_{aa}$ | $Q_{as}$ | $k_t$ | $K_t$ | $v$ | $V$ |
|---|---|---|---|---|---|---|
| 2 | 4 | 1.886 | 1.13 | 0.4715 | 6.486 | 2.889 |
| 1 | 4.889 | 2.746 | 1.327 | 0.5616 | 6.703 | 3.067 |
| 0 | 5.067 | 2.94 | 1.323 | 0.5801 | 6.536 | 3.112 |

3. Forward pass with $\beta=1$: the new actions are $-1.323,\ -0.5838,\ -0.2228$ and the cost is $6.798<18.22$, so the step is accepted.

4. The second and third iterations also accept $\beta=1$. States and actions below are those after the iteration.

| iter. | states $s_0,\dots,s_3$ | cost |
|---|---|---|
| 1 | 2, 0.7681, 0.2537, 0.05604 | 6.798 |
| 2 | 2, 0.7688, 0.3221, 0.1769 | 6.772 |
| 3 | 2, 0.7689, 0.3223, 0.177 | 6.772 |

| iter. | actions $a_0,a_1,a_2$ |
|---|---|
| 1 | $-1.323,\ -0.5838,\ -0.2228$ |
| 2 | $-1.322,\ -0.5162,\ -0.1769$ |
| 3 | $-1.322,\ -0.5161,\ -0.177$ |

5. The gains used in the second and third iterations:

| iter. | $t$ | $k_t$ | $K_t$ |
|---|---|---|---|
| 2 | 2 | $-0.08338$ | 0.5484 |
| 2 | 1 | $-0.0681$ | 0.6599 |
| 2 | 0 | $-0.000734$ | 0.6044 |
| 3 | 2 | $-0.000032$ | 0.5474 |
| 3 | 1 | $-0.000146$ | 0.6595 |
| 3 | 0 | $-0.000067$ | 0.6043 |

In the third iteration $\max_t|k_t|\approx0.00015$: the trajectory has stopped changing.

:::
