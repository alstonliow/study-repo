<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-multiplicative-weights-run .example name="Four days with three actions"}

*Problem:* Run multiplicative weights (@def-multiplicative-weights) with three actions and $\varepsilon=0.5$. The cost vectors of days $1$ to $4$ are $(1,0,0.5)$, $(1,0,0)$, $(0,1,0.5)$ and $(1,0,0)$.

*Solution:*

1. Start with the weights $(1,1,1)$.

2. Each day $p^t$ is the weights divided by their sum, and the expected cost is $\nu^t=\sum_ap^t(a)c^t(a)$.

3. Then multiply each weight by $0.5^{c^t(a)}$; for cost $0.5$ this is $0.7071$.

| $t$ | weights $w^t$ | $p^t$ |
|--|--|--|
| 1 | 1, 1, 1 | 0.3333, 0.3333, 0.3333 |
| 2 | 0.5, 1, 0.7071 | 0.2265, 0.4531, 0.3204 |
| 3 | 0.25, 1, 0.7071 | 0.1277, 0.5110, 0.3613 |
| 4 | 0.25, 0.5, 0.5 | 0.2, 0.4, 0.4 |

| $t$ | costs $c^t$ | $\nu^t$ |
|--|--|--|
| 1 | 1, 0, 0.5 | 0.5 |
| 2 | 1, 0, 0 | 0.2265 |
| 3 | 0, 1, 0.5 | 0.6916 |
| 4 | 1, 0, 0 | 0.2 |

4. The final weights are $(0.125,0.5,0.5)$.

5. The total expected cost is $1.618$. The action totals are $3$, $1$ and $1$, so the regret against a best action is $0.618$.

:::
