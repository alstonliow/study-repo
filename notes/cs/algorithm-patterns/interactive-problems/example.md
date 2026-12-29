<!-- Added 2026-12-28: our own inputs, run by a script. -->

::: {#exm-interactive-offsets .example name="One bit per gcd"}

*Problem:* find $x=13$ from gcd queries.

*Solution:* $r$ is the number made of the bits found before bit $i$.

| $i$ | $r$ | query $(a,b)$ | gcd | bit $i$ |
|---|---|---|---|---|
| $0$ | $0$ | $(1,3)$ | $2$ | $1$ |
| $1$ | $1$ | $(1,5)$ | $2$ | $0$ |
| $2$ | $1$ | $(3,11)$ | $8$ | $1$ |
| $3$ | $5$ | $(3,19)$ | $16$ | $1$ |
| $4$ | $13$ | $(3,35)$ | $16$ | $0$ |

All later bits are $0$, so after $30$ queries $x=1101_2=13$.

:::

::: {#exm-interactive-split-bits .example name="Two queries for 14 bits"}

*Problem:* find $x=9999$ with two queries of $100$ numbers.

*Solution:*

1. Send $1,\dots,100$. Suppose the judge picks $17$ and answers $17\oplus x=10014$.
2. Send $128\cdot1,\dots,128\cdot100$. Suppose it picks $5248=128\cdot41$ and answers $13199$.
3. The high bits are $\lfloor10014/128\rfloor=78$, the low bits $13199\bmod128=15$. So $x=78\cdot128+15=9999$.

:::

::: {#exm-interactive-star-run .example name="Looking for the star"}

*Problem:* among five people, $1$ knows $3$ and $4$; $2$ knows $1$ and $4$; $3$ knows $4$; $5$ knows $2$ and $4$. Find the star.

*Solution:* the candidate $c$ starts as $1$ and is asked about $2,3,4,5$ in turn.

| query $(c,j)$ | $c$ knows $j$? | deleted | new $c$ |
|---|---|---|---|
| $(1,2)$ | no | $2$ | $1$ |
| $(1,3)$ | yes | $1$ | $3$ |
| $(3,4)$ | yes | $3$ | $4$ |
| $(4,5)$ | no | $5$ | $4$ |

Only $4$ can be the star. The check: $4$ knows nobody, and $1,2,3,5$ all know $4$. So $4$ is the star.

:::
