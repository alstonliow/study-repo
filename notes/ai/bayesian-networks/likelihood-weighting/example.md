<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-likelihood-weighting-alarm .example name="The same ten samples, weighted" level="easy"}

*Problem:* Estimate $P(B=1\mid J=1)$ in the network of @exm-variable-elimination-alarm by likelihood weighting, using the numbers $u_B,u_E$ of @exm-rejection-sampling-alarm.

*Solution:*

1. $J$ is fixed to $1$ and uses no number. The weight is $w=P(J=1\mid a)$, that is $0.9$ if $A=1$ and $0.1$ if $A=0$.
2. $W$ adds up all weights and $W_1$ those of the samples with $B=1$.

| $k$ | $u_B$ | $u_E$ | $b,e,a$ | $w$ | $W_1$ | $W$ |
|---|---|---|---|---|---|---|
| 1 | 0.62 | 0.31 | 0,0,0 | 0.1 | 0.0 | 0.1 |
| 2 | 0.03 | 0.77 | 1,0,1 | 0.9 | 0.9 | 1.0 |
| 3 | 0.90 | 0.14 | 0,0,0 | 0.1 | 0.9 | 1.1 |
| 4 | 0.41 | 0.02 | 0,1,1 | 0.9 | 0.9 | 2.0 |
| 5 | 0.73 | 0.66 | 0,0,0 | 0.1 | 0.9 | 2.1 |
| 6 | 0.28 | 0.95 | 0,0,0 | 0.1 | 0.9 | 2.2 |
| 7 | 0.04 | 0.51 | 1,0,1 | 0.9 | 1.8 | 3.1 |
| 8 | 0.86 | 0.40 | 0,0,0 | 0.1 | 1.8 | 3.2 |
| 9 | 0.15 | 0.88 | 0,0,0 | 0.1 | 1.8 | 3.3 |
| 10 | 0.57 | 0.23 | 0,0,0 | 0.1 | 1.8 | 3.4 |

3. The estimate is $W_1/W=1.8/3.4\approx0.5294$, against the exact $0.2528$. All ten samples count, but two weights of $0.9$ with $B=1$ still dominate so short a run.

:::
