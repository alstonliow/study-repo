<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-adversarial-bandits-run .example name="Four rounds of Exp3"}

*Problem:* Run Exp3 (@def-exp3) with $k=2$ and $\eta=0.5$ for four rounds. The losses $(y_{t1},y_{t2})$ are $(1,0),(0,1),(0,1),(1,0)$, and the uniform numbers are $u=0.3,\,0.5,\,0.9,\,0.1$.

*Solution:*

1. In each round compute $P$ from the estimated totals $L$ of the round before (at first $0,0$).

2. Play arm $1$ if $u<P_1$ and arm $2$ otherwise.

3. Add $y/P_A$ to $L_A$. The other total stays.

| $t$ | $P_1,P_2$ | $u$ | arm | $y$ | $y/P_A$ | new $L_1,L_2$ |
|--|--|--|--|--|--|--|
| 1 | 0.5, 0.5 | 0.3 | 1 | 1 | 2 | 2, 0 |
| 2 | 0.2689, 0.7311 | 0.5 | 2 | 1 | 1.368 | 2, 1.368 |
| 3 | 0.4216, 0.5784 | 0.9 | 2 | 1 | 1.729 | 2, 3.097 |
| 4 | 0.6338, 0.3662 | 0.1 | 1 | 1 | 1.578 | 3.578, 3.097 |

4. The player lost $4$, and each arm alone would have lost $2$.

5. The estimates after round $4$ are $3.578$ and $3.097$, although both true totals are $2$: a single run can be far from the mean, only the average of $\hat y$ is right.

:::
