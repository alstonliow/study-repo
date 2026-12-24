<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-rejection-sampling-alarm .example name="Ten samples of the alarm network" level="easy"}

*Problem:* Estimate $P(B=1\mid J=1)$ in the network of @exm-variable-elimination-alarm by rejection sampling with the ten rows of numbers below, drawn by the rule of @def-monte-carlo-estimate.

*Solution:*

1. $B$ and $E$ are $1$ if their number is below $0.05$. $A=\max(B,E)$ needs no number. $J$ is $1$ if $u_J<0.9$ when $A=1$, and if $u_J<0.1$ when $A=0$.
2. A sample is accepted if $J=1$; then $N(b)$ is increased for its value $b$ of $B$.

| $k$ | $u_B$ | $u_E$ | $u_J$ | $b,e,a,j$ | accepted | $N(0),N(1)$ |
|---|---|---|---|---|---|---|
| 1 | 0.62 | 0.31 | 0.48 | 0,0,0,0 | no | 0,0 |
| 2 | 0.03 | 0.77 | 0.55 | 1,0,1,1 | yes | 0,1 |
| 3 | 0.90 | 0.14 | 0.07 | 0,0,0,1 | yes | 1,1 |
| 4 | 0.41 | 0.02 | 0.93 | 0,1,1,0 | no | 1,1 |
| 5 | 0.73 | 0.66 | 0.84 | 0,0,0,0 | no | 1,1 |
| 6 | 0.28 | 0.95 | 0.36 | 0,0,0,0 | no | 1,1 |
| 7 | 0.04 | 0.51 | 0.29 | 1,0,1,1 | yes | 1,2 |
| 8 | 0.86 | 0.40 | 0.71 | 0,0,0,0 | no | 1,2 |
| 9 | 0.15 | 0.88 | 0.03 | 0,0,0,1 | yes | 2,2 |
| 10 | 0.57 | 0.23 | 0.62 | 0,0,0,0 | no | 2,2 |

3. Four samples are accepted, two of them with $B=1$: the estimate is $N(1)/(N(0)+N(1))=2/4=0.5$, against the exact $0.2528$. Four accepted samples are far too few.

:::
