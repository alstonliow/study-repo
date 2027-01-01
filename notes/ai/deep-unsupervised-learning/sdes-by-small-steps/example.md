<!-- Added 2027-01-01: our own numbers, computed in Python. -->

::: {#exm-sdes-by-small-steps-run .example name="Mean and variance under a coarse step" level="easy"}

*Problem:* For $\beta=2$, so $dX=-X\,dt+\sqrt2\,dW$, and $X_0=1$, compute the mean and variance of the scheme at time $1$ for several steps $h$.

*Solution:*

1. The start is $m=1$, $v=0$.
2. One step is $X\gets(1-h)X+\sqrt{2h}\,Z$, so $m\gets(1-h)\,m$ and $v\gets(1-h)^2v+2h$.
3. For $h=0.5$: the first step gives $m=0.5$, $v=1$; the second gives $m=0.25$, $v=1.25$.
4. Taking $1/h$ steps each time:

| $h$ | $m$ | $v$ |
|---|---|---|
| 0.5 | 0.25 | 1.25 |
| 0.25 | 0.3164 | 1.028 |
| 0.01 | 0.3660 | 0.8704 |
| exact | 0.3679 | 0.8647 |

5. The exact values come from @prp-linear-sde-moments: $m=e^{-1}$ and $v=1-e^{-2}$.

:::
