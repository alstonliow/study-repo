<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-gibbs-sampling-alarm .example name="A stuck chain and a moving one" level="medium"}

*Problem:* Run Gibbs sampling for $P(B=1\mid J=1)$ on the network of @exm-variable-elimination-alarm from $B=E=A=0$, resampling $B$, $E$, $A$ in this order: (a) with $A=\max(B,E)$; (b) with $P(A=1\mid b,e)=0.01$ if $b=e=0$ and $0.99$ otherwise, for two sweeps without burn-in.

*Solution:*

1. Case (a), resampling $B$: $B=1$ forces $A=1$, but $A=0$, so its weight is $0$ and $B$ stays $0$. The same holds for $E$.
2. Resampling $A$: with $B=E=0$ the weight of $A=1$ is $0$. No variable ever changes. The estimate is $0$ after any number of sweeps, while the exact value is $0.2528$ (@exm-variable-elimination-alarm).
3. Case (b): the weights are $p(B{=}v)\,p(a\mid v,e)$ for $B$, likewise for $E$, and $p(A{=}v\mid b,e)\,p(J{=}1\mid v)$ for $A$. A variable becomes $1$ if $u<P(1)$.

| sweep | variable | weight of 0 | weight of 1 | $P(1)$ | $u$ | new $b,e,a$ |
|---|---|---|---|---|---|---|
| 1 | $B$ | 0.9405 | 0.0005 | 0.0005313 | 0.30 | 0,0,0 |
| 1 | $E$ | 0.9405 | 0.0005 | 0.0005313 | 0.60 | 0,0,0 |
| 1 | $A$ | 0.099 | 0.009 | 0.08333 | 0.04 | 0,0,1 |
| 2 | $B$ | 0.0095 | 0.0495 | 0.839 | 0.02 | 1,0,1 |
| 2 | $E$ | 0.9405 | 0.0495 | 0.05 | 0.45 | 1,0,1 |
| 2 | $A$ | 0.001 | 0.891 | 0.9989 | 0.71 | 1,0,1 |

4. $B$ is recorded as $0$ after the first sweep and $1$ after the second, so the estimate is $0.5$. The exact value for these tables is $0.2418$; a long run of the same algorithm approaches it.

:::
