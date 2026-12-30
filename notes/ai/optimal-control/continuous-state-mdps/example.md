<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-continuous-state-mdps-run .example name="Three rounds of fitted value iteration" level="easy"}

*Problem:* The sampled states are $s=0,1,2,3$ on the interval $[0,3]$. The actions are $a=-1,+1$, and the next state is $s'=s+a$, cut back into $[0,3]$. The reward is $1$ if $s'=3$ and $0$ otherwise. No state is terminal. Take $\gamma=0.5$, $\phi(s)=(1,s)$ and $k=1$. Run @def-fitted-value-iteration.

*Solution:*

1. Here $q(a)=\text{Reward}(s,a,s')+0.5\,(\theta_0+\theta_1s')$, and the start is $\theta=(0,0)$.

2. With these four states the least-squares fit is

$$
\begin{aligned}
\theta_0&=\bigl(14\textstyle\sum y-6\sum sy\bigr)/20,\\
\theta_1&=\bigl(4\textstyle\sum sy-6\sum y\bigr)/20.
\end{aligned}
$$

3. Three rounds. Each round uses the $\theta$ fitted in the round before.

| round | $s$ | $q(-1)$ | $q(+1)$ | $y$ |
|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 2 | 0 | 1 | 1 |
| 1 | 3 | 0 | 1 | 1 |
| 2 | 0 | -0.05 | 0.15 | 0.15 |
| 2 | 1 | -0.05 | 0.35 | 0.35 |
| 2 | 2 | 0.15 | 1.55 | 1.55 |
| 2 | 3 | 0.35 | 1.55 | 1.55 |
| 3 | 0 | 0.045 | 0.315 | 0.315 |
| 3 | 1 | 0.045 | 0.585 | 0.585 |
| 3 | 2 | 0.315 | 1.855 | 1.855 |
| 3 | 3 | 0.585 | 1.855 | 1.855 |

4. The fits after each round:

| round | $\sum y$ | $\sum sy$ | $\theta_0$ | $\theta_1$ |
|---|---|---|---|---|
| 1 | 2 | 5 | -0.1 | 0.4 |
| 2 | 3.6 | 8.1 | 0.09 | 0.54 |
| 3 | 4.61 | 9.86 | 0.269 | 0.589 |

5. Further rounds tend to $\theta=(7/13,\,8/13)$. Compare this limit with the exact values $V^\star$:

| $s$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| fitted | 0.5385 | 1.154 | 1.769 | 2.385 |
| $V^\star$ | 0.5 | 1 | 2 | 2 |

6. A straight line cannot take the values of $V^\star$, so an error remains. The greedy policy is still right here: it takes $+1$ in all four states.

:::
