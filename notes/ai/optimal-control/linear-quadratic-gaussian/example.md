<!-- Added 2027-01-01: our own numbers, computed by script. -->

::: {#exm-linear-quadratic-gaussian-run .example name="Filter and control, three steps"}

*Problem:* Solve the LQG problem (@def-lqg) with $T=3$, $U=I$, $W=1$, $\Sigma_w=0.1\,I$, $\Sigma_v=1$ and

$$
A=\begin{bmatrix}1&1\\0&1\end{bmatrix},\quad B=\begin{bmatrix}0\\1\end{bmatrix},\quad C=\begin{bmatrix}1&0\end{bmatrix}.
$$

The prior is $s_{0\mid-1}=(2,0)$, $\Sigma_{0\mid-1}=I$, and the observations are $y_0=3$, $y_1=2.5$, $y_2=1$.

*Solution:* A symmetric $2\times2$ matrix is listed as $(11,12,22)$.

1. Backward LQR pass from $P_3=U$ (@thm-lqr-riccati), with $M=W+B^{\mathsf T}P_{t+1}B$.

| $t$ | $M$ | $K_t$ | $P_t$ |
|---|---|---|---|
| 2 | 2 | (0, 0.5) | (2, 1, 2.5) |
| 1 | 3.5 | (0.2857, 1) | (2.714, 2, 4) |
| 0 | 5 | (0.4, 1.2) | (2.914, 2.314, 4.514) |

2. Forward pass (@def-kalman-filter-vector): prediction and gain.

| $t$ | $s_{t\mid t-1}$ | $\Sigma_{t\mid t-1}$ |
|---|---|---|
| 0 | (2, 0) | (1, 0, 1) |
| 1 | (2.5, $-1$) | (1.6, 1, 1.1) |
| 2 | (1.5, $-0.7143$) | (2.2, 1.1, 0.8154) |

| $t$ | $y_t$ | innovation | $R_t$ | $G_t$ |
|---|---|---|---|---|
| 0 | 3 | 1 | 2 | (0.5, 0) |
| 1 | 2.5 | 0 | 2.6 | (0.6154, 0.3846) |
| 2 | 1 | $-0.5$ | 3.2 | (0.6875, 0.3438) |

3. Update, then act with $a_t=-K_ts_{t\mid t}$.

| $t$ | $s_{t\mid t}$ | $\Sigma_{t\mid t}$ | $a_t$ |
|---|---|---|---|
| 0 | (2.5, 0) | (0.5, 0, 1) | $-1$ |
| 1 | (2.5, $-1$) | (0.6154, 0.3846, 0.7154) | 0.2857 |
| 2 | (1.156, $-0.8862$) | (0.6875, 0.3438, 0.4373) | 0.4431 |

4. The expected optimal cost needs no observations. One more step of the covariance recursion gives $\Sigma_{3\mid2}=(1.912,0.781,0.5373)$ and $\Sigma_{3\mid3}=(0.6566,0.2682,0.3278)$. The constants of @thm-lqg-separation are then as follows.

| $t$ | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| $r_t$ | 0.9844 | 3.574 | 10.39 | 18.56 |

5. With $s_{0\mid-1}^{\mathsf T}P_0s_{0\mid-1}=11.66$ and $\operatorname{tr}\bigl(P_0(\Sigma_{0\mid-1}-\Sigma_{0\mid0})\bigr)=1.457$, the expected total cost is $31.67$.

:::
