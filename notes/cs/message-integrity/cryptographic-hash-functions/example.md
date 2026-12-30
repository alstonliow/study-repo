<!-- Added 2026-12-29: numbers of our own (checked by computation). -->

::: {#exm-hash-birthday .example name="Collisions against preimages at 16 bits" level="easy"}

*Problem:* For a random oracle with $d=16$ output bits, how many distinct queries give a collision with probability $\frac12$, and how many find a preimage?

*Solution:*

1. There are $2^{16}=65536$ digests. After $q$ queries the probability of no collision is $\prod_{i<q}(1-i/65536)$.

2. The proof of @prp-birthday-attack traps the collision probability between $1-e^{-q(q-1)/2^{17}}$ and $q(q-1)/2^{17}$:

| $q$ | lower bound | exact | union bound |
|---|---|---|---|
| 64 | 0.0303 | 0.0303 | 0.0308 |
| 128 | 0.1166 | 0.1167 | 0.1240 |
| 257 | 0.3947 | 0.3950 | 0.5020 |
| 302 | 0.5002 | 0.5007 | 0.6935 |

3. At $q=257=2^{8}+1$ the probability is already $0.395$. It first reaches $\frac12$ at $q=302$.

4. A given digest is hit by one query with probability $1/65536$, so a preimage takes $65536$ queries on average. With $302$ queries the chance is only $0.0046$.

:::
