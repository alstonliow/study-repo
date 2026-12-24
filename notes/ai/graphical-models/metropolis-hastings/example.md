<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-metropolis-hastings-run .example name="Eight steps on five states" level="easy"}

*Problem:* The states are $1,\dots,5$ with $\tilde p=(1,3,5,2,1)$, and $\tilde p=0$ outside. The proposal is $x-1$ if $u_1<0.5$ and $x+1$ otherwise. Start at $x=1$ and make eight steps of Metropolis–Hastings with the numbers in the table, without burn-in.

*Solution:*

1. The proposal is symmetric, so $x'$ is accepted if $u_2<\tilde p(x')/\tilde p(x)$, which is the test $\log u_2<\delta$.

| step | $x$ | $u_1$ | $x'$ | $\tilde p(x')/\tilde p(x)$ | $u_2$ | accepted | recorded |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 0.20 | 0 | 0 | 0.50 | no | 1 |
| 2 | 1 | 0.71 | 2 | 3 | 0.40 | yes | 2 |
| 3 | 2 | 0.82 | 3 | 1.667 | 0.90 | yes | 3 |
| 4 | 3 | 0.64 | 4 | 0.4 | 0.75 | no | 3 |
| 5 | 3 | 0.55 | 4 | 0.4 | 0.30 | yes | 4 |
| 6 | 4 | 0.23 | 3 | 2.5 | 0.60 | yes | 3 |
| 7 | 3 | 0.12 | 2 | 0.6 | 0.95 | no | 3 |
| 8 | 3 | 0.08 | 2 | 0.6 | 0.50 | yes | 2 |

2. Step 1 proposes a state outside the range and is rejected; state $1$ is recorded again.
3. The target is $p=\tilde p/12=(0.0833,0.25,0.4167,0.1667,0.0833)$. The recorded states $1,2,3,3,4,3,3,2$ give the frequencies $(0.125,0.25,0.5,0.125,0)$; only a much longer run comes close to $p$.

:::
