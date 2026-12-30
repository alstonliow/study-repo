<!-- Added 2026-12-29: a count of our own on the figure's tree (checked by computation). -->

::: {#exm-cache-oblivious-veb-path .example name="One search path in two layouts" level="easy"}

*Problem:* A complete binary search tree has $15$ nodes, and a block holds $B=3$ consecutive positions ($1$–$3$, $4$–$6$, and so on). How many blocks does the rightmost root-to-leaf path touch, in the van Emde Boas layout of @thm-veb-layout and in breadth-first order?

*Solution:*

1. In the van Emde Boas layout the path is at positions $1,3,13,15$, read from the figure of the layout.

2. In breadth-first order the right child of position $p$ is $2p+1$, so the path is at $1,3,7,15$.

3. Position $p$ lies in block $\lceil p/3\rceil$:

| depth | vEB position | block | BFS position | block |
|---|---|---|---|---|
| 0 | 1 | 1 | 1 | 1 |
| 1 | 3 | 1 | 3 | 1 |
| 2 | 13 | 5 | 7 | 3 |
| 3 | 15 | 5 | 15 | 5 |

4. With one block read per new block number, the van Emde Boas layout needs $2$ transfers and breadth-first order needs $3$.

:::
