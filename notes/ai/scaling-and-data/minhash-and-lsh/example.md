<!-- 2026-12-29: our own sets and hash functions, computed by a script. -->

::: {#exm-minhash-and-lsh-three-sets .example name="Signatures and bands for three sets" level="easy"}

*Problem:* The shingles are numbered $0$ to $10$, and the six hash functions are $g_i(x)=(\alpha_ix+\gamma_i)\bmod11$ with $(\alpha_i,\gamma_i)=(1,1),(3,2),(5,4),(7,1),(2,9),(9,6)$. Let $A=\{0,2,3,5,7\}$, $B=\{0,2,3,5,8\}$ and $C=\{1,4,6,9,10\}$. Find the candidate pairs for $b=3$, $r=2$.

*Solution:*

1. Position $i$ of a signature is the smallest value of $g_i$ on the set.

| set | band 1 | band 2 | band 3 |
|---|---|---|---|
| $A$ | (1, 0) | (3, 0) | (1, 0) |
| $B$ | (1, 0) | (0, 0) | (2, 0) |
| $C$ | (0, 3) | (1, 5) | (0, 4) |

2. Only $A$ and $B$ agree in a whole band (band 1), so $(A,B)$ is the one candidate.

3. The signatures of $A$ and $B$ agree in $4$ of $6$ positions, so $\hat J=4/6$. The true value is $J(A,B)=4/6$ as well.

4. For the pairs with $C$ both $\hat J$ and $J$ are $0$. With a threshold of $0.5$, $A$ and $B$ form one group and $C$ another, so $A$ and $C$ are kept.

:::
