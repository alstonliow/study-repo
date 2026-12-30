<!-- 2026-12-29: our own vectors, computed by a script. -->

::: {#exm-collective-communication-and-data-parallelism-ring .example name="Ring all-reduce on three ranks" level="easy"}

*Problem:* Three ranks hold $x_0=(1,\dots,6)$, $x_1=(10,20,\dots,60)$ and $x_2=(100,200,\dots,600)$. Run the ring all-reduce; piece $0$ is the first two entries, piece $2$ the last two.

*Solution:*

1. Rank $r$ sends to rank $r+1\bmod3$. RS is reduce-scatter (the receiver adds), AG is all-gather (the receiver overwrites). Each cell is what the rank sends.

| step | rank 0 | rank 1 | rank 2 |
|---|---|---|---|
| RS 1 | p0 (1,2) | p1 (30,40) | p2 (500,600) |
| RS 2 | p2 (505,606) | p0 (11,22) | p1 (330,440) |
| AG 1 | p1 (333,444) | p2 (555,666) | p0 (111,222) |
| AG 2 | p0 (111,222) | p1 (333,444) | p2 (555,666) |

2. After RS 2, rank 0 holds the full sum of piece 1, rank 1 of piece 2 and rank 2 of piece 0.

3. All ranks end with $(111,222,333,444,555,666)$.

4. Each rank sent $8$ numbers, which is $2(n-1)S/n$ with $n=3$, $S=6$.

:::
