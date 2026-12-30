<!-- 2026-12-29: our own hash functions and items, computed by a script. -->

::: {#exm-bloom-filters-small-run .example name="A filter of 16 bits" level="easy"}

*Problem:* Take $m=16$ (bits $0$ to $15$) and $k=3$ with
$$
\begin{aligned}
h_1(x)&=(x\bmod17)\bmod16,\\
h_2(x)&=((3x+5)\bmod17)\bmod16,\\
h_3(x)&=((7x+2)\bmod17)\bmod16.
\end{aligned}
$$
Insert $1,2,14$, then query $9$ and $0$.

*Solution:*

1. Each insertion sets the three bits of the item.

| step | item | bits | bits set so far |
|---|---|---|---|
| insert | 1 | 1, 8, 9 | 1, 8, 9 |
| insert | 2 | 2, 11, 0 | 0, 1, 2, 8, 9, 11 |
| insert | 14 | 14, 13, 15 | 0, 1, 2, 8, 9, 11, 13, 14, 15 |

2. Query $9$: its bits $9,15,14$ are all set, so the answer is "yes", although $9$ was never inserted. This is a false positive.

3. Query $0$: its bits are $0,5,2$; bit $5$ is $0$, so the answer is "no".

4. The formula of @prp-bloom-false-positive with $n=3$ gives $(1-e^{-9/16})^3=0.080$.

:::
