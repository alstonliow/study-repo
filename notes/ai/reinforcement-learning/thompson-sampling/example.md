<!-- Added 2026-12-30: own example. The draws come from a random generator; every other number is computed by script. -->

::: {#exm-thompson-sampling-run .example name="Eight rounds of Thompson sampling"}

*Problem:* Two Bernoulli arms have uniform priors. Arm $1$ pays $1,1,0,1,1,1,0$ on its first seven pulls, and arm $2$ pays $0$ on its first pull. In round $t$ the random generator returns the draws $\theta_1,\theta_2$ of the table. Run @def-thompson-sampling.

*Solution:*

1. Both arms start at $\operatorname{Beta}(1,1)$.

2. In each round pull the arm with the larger draw, then add the reward $x$ to its $\alpha$ and $1-x$ to its $\beta$. The last two columns are the values after the round.

| $t$ | $\theta_1$ | $\theta_2$ | arm | $x$ | arm 1 | arm 2 |
|--|--|--|--|--|--|--|
| 1 | 0.419 | 0.357 | 1 | 1 | 2, 1 | 1, 1 |
| 2 | 0.992 | 0.179 | 1 | 1 | 3, 1 | 1, 1 |
| 3 | 0.971 | 0.691 | 1 | 0 | 3, 2 | 1, 1 |
| 4 | 0.952 | 0.117 | 1 | 1 | 4, 2 | 1, 1 |
| 5 | 0.704 | 0.001 | 1 | 1 | 5, 2 | 1, 1 |
| 6 | 0.730 | 0.406 | 1 | 1 | 6, 2 | 1, 1 |
| 7 | 0.556 | 0.863 | 2 | 0 | 6, 2 | 1, 2 |
| 8 | 0.875 | 0.105 | 1 | 0 | 6, 3 | 1, 2 |

3. Before round $7$ the posterior means are $6/8=0.75$ and $1/2=0.5$. Greedy play would pull arm $1$. The draw of the barely tried arm $2$ is higher, so Thompson sampling pulls it.

4. After round $8$ the posterior means are $6/9\approx0.667$ and $1/3\approx0.333$.

:::
