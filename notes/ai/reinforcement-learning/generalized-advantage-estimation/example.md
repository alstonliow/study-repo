<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-generalized-advantage-estimation-run .example name="A batch with both kinds of ending"}

*Problem:* A batch has $N=5$ steps, $\gamma=0.9$ and $\lambda=0.8$. Step 1 terminates its episode. Step 4 is cut by a time limit. Compute the advantages and the critic targets.

| $t$ | $r_t$ | $\hat V(s_t)$ | $\hat V(s_{t+1})$ | $d_t$ | $e_t$ |
|---|---|---|---|---|---|
| 0 | 1 | 2 | 1 | 0 | 0 |
| 1 | 2 | 1 | not used | 1 | 1 |
| 2 | 0 | 1.5 | 1 | 0 | 0 |
| 3 | 1 | 1 | 2 | 0 | 0 |
| 4 | 1 | 2 | 3 | 0 | 1 |

*Solution:*

1. Go backwards from $t=4$. There $e_4=1$, so $\hat A_4=\delta_4$. But $d_4=0$, so $\delta_4$ keeps the next value: $1+0.9\cdot3-2=1.7$.

2. At $t=1$ both flags are set: $\delta_1=2-1=1$ and $\hat A_1=\delta_1$.

3. All steps, with $\gamma\lambda=0.72$:

| $t$ | $\delta_t$ | $\hat A_t$ | $G_t$ |
|---|---|---|---|
| 0 | $-0.1$ | 0.62 | 2.62 |
| 1 | 1 | 1 | 2 |
| 2 | $-0.6$ | 1.577 | 3.077 |
| 3 | 1.8 | 3.024 | 4.024 |
| 4 | 1.7 | 1.7 | 3.7 |

4. The mean of $\hat A$ is $1.584$ and its standard deviation (dividing by $N$) is $0.8194$. The normalised advantages, in order of $t$, are $-1.177$, $-0.713$, $-0.0085$, $1.757$, $0.1412$.

5. The two extremes give other advantages (@prp-gae-extremes):

| $t$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $\lambda=0$ | $-0.1$ | 1 | $-0.6$ | 1.8 | 1.7 |
| $\lambda=1$ | 0.8 | 1 | 2.397 | 3.33 | 1.7 |

:::
