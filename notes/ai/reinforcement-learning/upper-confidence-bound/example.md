<!-- Added 2026-12-30: own example, every number computed by script. -->

::: {#exm-upper-confidence-bound-run .example name="UCB against explore-then-commit"}

*Problem:* Two arms pay $+1$ or $-1$. The reward depends only on how often the arm has been pulled:

| pull | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| arm 1 | $-1$ | $+1$ | $+1$ | $+1$ | $-1$ | $+1$ | $+1$ |
| arm 2 | $+1$ | $-1$ | $-1$ | $+1$ | $-1$ | $-1$ | $-1$ |

| pull | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|
| arm 1 | $+1$ | $+1$ | $-1$ | $+1$ | | |
| arm 2 | $+1$ | $-1$ | $-1$ | $-1$ | $-1$ | $-1$ |

Run UCB (@def-ucb) for $n=14$ rounds with $\delta=1/n^2$, ties to arm $1$. Compare with explore-then-commit (@def-explore-then-commit) for $m=1$ and $m=3$, with the same tie rule.

*Solution:*

1. The bonus of an arm with $T$ pulls is $\sqrt{4\ln14/T}$, where $4\ln14\approx10.556$. With $S_i$ the sum of rewards of arm $i$, its index is $I_i=S_i/T_i+\sqrt{10.556/T_i}$.

2. In each row, $I_1,I_2$ are the indices before the round; $T_i,S_i$ are the values after it.

| $t$ | $I_1$ | $I_2$ | arm | $x$ | $T_1,T_2$ | $S_1,S_2$ |
|--|--|--|--|--|--|--|
| 1 | $\infty$ | $\infty$ | 1 | $-1$ | 1, 0 | $-1$, 0 |
| 2 | 2.249 | $\infty$ | 2 | $+1$ | 1, 1 | $-1$, 1 |
| 3 | 2.249 | 4.249 | 2 | $-1$ | 1, 2 | $-1$, 0 |
| 4 | 2.249 | 2.297 | 2 | $-1$ | 1, 3 | $-1$, $-1$ |
| 5 | 2.249 | 1.542 | 1 | $+1$ | 2, 3 | 0, $-1$ |
| 6 | 2.297 | 1.542 | 1 | $+1$ | 3, 3 | 1, $-1$ |
| 7 | 2.209 | 1.542 | 1 | $+1$ | 4, 3 | 2, $-1$ |
| 8 | 2.125 | 1.542 | 1 | $-1$ | 5, 3 | 1, $-1$ |
| 9 | 1.653 | 1.542 | 1 | $+1$ | 6, 3 | 2, $-1$ |
| 10 | 1.660 | 1.542 | 1 | $+1$ | 7, 3 | 3, $-1$ |
| 11 | 1.657 | 1.542 | 1 | $+1$ | 8, 3 | 4, $-1$ |
| 12 | 1.649 | 1.542 | 1 | $+1$ | 9, 3 | 5, $-1$ |
| 13 | 1.639 | 1.542 | 1 | $-1$ | 10, 3 | 4, $-1$ |
| 14 | 1.427 | 1.542 | 2 | $+1$ | 10, 4 | 4, 0 |

3. UCB collects a total reward of $4$. The index of arm $2$ stays at $1.542$ while the arm is not pulled, and the index of arm $1$ falls until it is lower: in round $14$ arm $2$ gets another try.

4. ETC with $m=1$ pulls arm $1$ ($-1$) and arm $2$ ($+1$), then commits to arm $2$ for $12$ rounds. Arm $2$ is pulled $13$ times in all, and the total is $-8$.

5. ETC with $m=3$ alternates for six rounds, ending with the sums $1$ and $-1$. It commits to arm $1$, which is pulled $11$ times in all, and the total is $4$.

6. After an unlucky start ETC with a small $m$ never returns to the other arm. UCB does, because the bonus of an arm that is left alone eventually wins.

:::
