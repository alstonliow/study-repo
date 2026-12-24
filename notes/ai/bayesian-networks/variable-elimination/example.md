<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-variable-elimination-alarm .example name="Burglary given a call" level="medium"}

*Problem:* In the alarm network of @exm-bayesian-network-alarm add a caller $J$ with $P(J{=}1\mid A{=}1)=0.9$ and $P(J{=}1\mid A{=}0)=0.1$. Compute $P(B\mid J=1)$, eliminating $E$ first, then $A$.

*Solution:*

1. Factors with the evidence $J=1$ selected: $p(B)$, $p(E)$, $p(A\mid B,E)$ and $f_J(A)$.

| value | $p(B)$ | $p(E)$ | $f_J(A)$ |
|---|---|---|---|
| 0 | 0.95 | 0.95 | 0.1 |
| 1 | 0.05 | 0.05 | 0.9 |

2. Eliminate $E$: join $p(E)$ with $p(A\mid B,E)$, where $A=\max(B,E)$, then sum out $E$, giving $g(B,A)$.

| $b$ | $a$ | $e=0$ | $e=1$ | $g(b,a)$ |
|---|---|---|---|---|
| 0 | 0 | 0.95 | 0 | 0.95 |
| 0 | 1 | 0 | 0.05 | 0.05 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0.95 | 0.05 | 1 |

3. Eliminate $A$: join $g$ with $f_J$ and sum out $A$: $h(0)=0.95\cdot0.1+0.05\cdot0.9=0.14$ and $h(1)=1\cdot0.9=0.9$.
4. Join with $p(B)$: $(0.95\cdot0.14,\ 0.05\cdot0.9)=(0.133,\ 0.045)$. The sum is $P(J=1)=0.178$.
5. Normalise: $P(B=1\mid J=1)=45/178\approx0.2528$. The call raises the probability of a burglary from $0.05$ to about one quarter.

:::
