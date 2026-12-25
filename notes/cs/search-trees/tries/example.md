<!-- Added 2026-12-25: our own numbers. -->

::: {#exm-tries-counters .example name="Counters, common prefixes and deletion" level="easy"}

*Problem:* Store $a$, $an$, $and$, $ant$, $be$ in a trie with counters. Find $\sum_w\mathrm{lcp}(s,w)$ for $s=ants$, then delete $and$ and then $be$.

*Solution:*

1. The counters of the nodes, named by their strings (the empty string is the root):

| step | $\varepsilon$ | $a$ | $an$ | $and$ | $ant$ | $b$ | $be$ |
|--------------|--|--|--|-----|-----|---|----|
| built | 5 | 4 | 3 | 1 | 1 | 1 | 1 |
| delete $and$ | 4 | 3 | 2 | cut | 1 | 1 | 1 |
| delete $be$ | 3 | 3 | 2 | | 1 | cut | cut |

2. For $s=ants$ the walk visits $a$, $an$, $ant$ and stops, because $ant$ has no child $s$. In the built trie the sum is $4+3+1=8$.

3. Directly: the common prefixes of $ants$ with $a,an,and,ant,be$ have the lengths $1,2,2,3,0$, and these add up to $8$.

4. Deleting $be$, the counter of $b$ becomes $0$, so $b$ and everything below it is removed at once.

:::

::: {#exm-tries-binary .example name="Xor queries with a binary trie" level="medium"}

*Problem:* Take $L=4$ and the numbers $5,9,12,3$. For $x=6$ find the largest $x\oplus y$ and the number of $y$ with $x\oplus y\ge10$. Then count the pairs $i<j$ of the sequence $5,9,12,3$ with $x_i\oplus x_j\ge10$.

*Solution:*

1. In binary $5=0101$, $9=1001$, $12=1100$, $3=0011$ and $x=0110$, $k=10=1010$.

2. `maxXor`. A node is named by the bits on its path.

| $i$ | bit of $x$ | child $1-b$ exists | move to | $z$ |
|---|---|---|-------|----|
| 3 | 0 | yes | 1 | 8 |
| 2 | 1 | yes | 10 | 12 |
| 1 | 1 | yes | 100 | 14 |
| 0 | 0 | yes | 1001 | 15 |

3. The leaf is $9$, and $6\oplus9=15$.

4. Counting with $k=10$:

| $i$ | $b$ | $t$ | added to $c$ | move to | $c$ |
|---|---|---|-------------------|-------|---|
| 3 | 0 | 1 | | 1 | 0 |
| 2 | 1 | 0 | 1 (node 10, the number 9) | 11 | 1 |
| 1 | 1 | 1 | | 110 | 1 |
| 0 | 0 | 0 | 0 (no node 1101) | 1100 | 1 |

5. The walk ends at the leaf of $12$, with $\mathrm{pass}=1$, so the answer is $1+1=2$: the numbers $9$ ($6\oplus9=15$) and $12$ ($6\oplus12=10$).

6. Pairs: query each number, then insert it.

| number | earlier $y$ with $x\oplus y\ge10$ | pairs so far |
|------|--------------|---|
| 5 | 0 | 0 |
| 9 | 1 (the number 5) | 1 |
| 12 | 0 | 1 |
| 3 | 2 (9 and 12) | 3 |

:::
