<!-- Added 2027-01-01: our own numbers, computed by script. -->

::: {#exm-kalman-filter-run .example name="Three steps with observations"}

*Problem:* In @def-linear-system take $a=c=1$ and $\sigma_V^2=\sigma_W^2=\sigma_0^2=1$. The observations are $Y_1=1$, $Y_2=2$, $Y_3=0$. Run the scalar Kalman filter (@thm-kalman-filter).

*Solution:*

1. Start with $\hat X_{0\mid0}=0$ and $\sigma^2_{0\mid0}=1$.

2. Each step predicts (same estimate, variance plus $1$), forms the gain $k=s/(s+1)$ from the predicted variance $s$, and moves the estimate by $k$ times the innovation.

| $n$ | $\hat X_{n\mid n-1}$ | $\sigma^2_{n\mid n-1}$ | $Y_n$ | $k_n$ |
|---|---|---|---|---|
| 1 | 0 | 2 | 1 | 0.6667 |
| 2 | 0.6667 | 1.667 | 2 | 0.625 |
| 3 | 1.5 | 1.625 | 0 | 0.619 |

| $n$ | innovation | $\hat X_{n\mid n}$ | $\sigma^2_{n\mid n}$ |
|---|---|---|---|
| 1 | 1 | 0.6667 | 0.6667 |
| 2 | 1.333 | 1.5 | 0.625 |
| 3 | $-1.5$ | 0.5714 | 0.619 |

3. Other observations would change the estimates and innovations, but not the gains or variances.

:::
