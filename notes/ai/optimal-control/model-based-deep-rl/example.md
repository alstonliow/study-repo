<!-- Added 2027-01-01: our own numbers, computed by script. -->

::: {#exm-model-based-deep-rl-cem .example name="Two rounds of CEM"}

*Problem:* The state is a number, $s_0=0$, and the ensemble has two models $s'=s+g\,a$ with $g=1$ and $g=0.8$. The reward of a step is $-(s'-1.5)^2-0.1\,a^2$ and actions lie in $[-1,1]$. Plan with @def-cem-mpc, $H=2$, $K=4$, $J=2$, $M=2$, $\alpha=1$. The random draws are given.

*Solution:*

1. Round 1. The four sequences $(a_1,a_2)$ are the uniform draws. Each is scored by both models, and its value is the mean.

| $k$ | actions | $g=1$ | $g=0.8$ | value |
|---|---|---|---|---|
| 1 | $0.5,\,-1$ | $-5.125$ | $-4.945$ | $-5.035$ |
| 2 | $0.9,\,0.5$ | $-0.476$ | $-0.8588$ | $-0.6674$ |
| 3 | $-0.5,\,1$ | $-5.125$ | $-4.945$ | $-5.035$ |
| 4 | $0.6,\,-0.5$ | $-2.831$ | $-3.118$ | $-2.974$ |

2. The elites are sequences 2 and 4. So $\mu=(0.75,\,0)$ and $\sigma=(0.15,\,0.5)$.

3. Round 2. The standard normal draws are $z=(1,-1),(-1,1),(0.5,0.5),(0,-0.5)$. The sequences are $\mu+\sigma\odot z$, none of which needs clipping.

| $k$ | actions | $g=1$ | $g=0.8$ | value |
|---|---|---|---|---|
| 1 | $0.9,\,-0.5$ | $-1.676$ | $-2.107$ | $-1.891$ |
| 2 | $0.6,\,0.5$ | $-1.031$ | $-1.486$ | $-1.258$ |
| 3 | $0.825,\,0.25$ | $-0.7106$ | $-1.19$ | $-0.95$ |
| 4 | $0.75,\,-0.25$ | $-1.625$ | $-2.082$ | $-1.854$ |

4. The elites are sequences 3 and 2. So $\mu=(0.7125,\,0.375)$ and $\sigma=(0.1125,\,0.125)$.

5. The action executed is $0.7125$. The second entry of $\mu$ is thrown away, since MPC plans again at the next state.

:::
