<!-- Added 2026-12-09: examples after CLRS 3e (Figure 24.4) in our own words. -->

::: {#exm-bellman-ford-passes .example name="Bellman–Ford passes with negative edges" level="medium"}

*Problem:* The digraph has the vertices $s,t,x,y,z$ and the edges $s\to t$ ($6$), $s\to y$ ($7$), $t\to x$ ($5$), $t\to y$ ($8$), $t\to z$ ($-4$), $x\to t$ ($-2$), $y\to x$ ($-3$), $y\to z$ ($9$), $z\to x$ ($7$), $z\to s$ ($2$). Compute $\delta(s,\cdot)$ by repeated passes: in each pass relax all edges (@def-relaxation) in the fixed order $tx,ty,tz,xt,yx,yz,zx,zs,st,sy$, starting from $d(s)=0$, $d=\infty$ elsewhere.

*Solution:*

1. *Pass 1.* Every edge out of $t,x,y,z$ is relaxed while its tail still has $d=\infty$, so nothing changes until the last two edges: $s\to t$ gives $d(t)=6$ and $s\to y$ gives $d(y)=7$. Now $d=(s,t,x,y,z)=(0,6,\infty,7,\infty)$.

2. *Pass 2.*

    a. $t\to x$: $6+5=11$, so $d(x)=11$. $t\to y$: $14>7$. $t\to z$: $6-4=2$, so $d(z)=2$.

    b. $x\to t$: $11-2=9>6$. $y\to x$: $7-3=4<11$, so $d(x)=4$. $y\to z$: $16>2$.

    c. $z\to x$: $2+7=9>4$. $z\to s$: $2+2=4>0$. The edges $s\to t,s\to y$ change nothing.

    Now $d=(0,6,4,7,2)$.

3. *Pass 3.* $t\to x$: $11>4$. $t\to z$: $2$, no change. $x\to t$: $4-2=2<6$, so $d(t)=2$. The rest is unchanged. Now $d=(0,2,4,7,2)$.

4. *Pass 4.* $t\to x$: $2+5=7>4$. $t\to z$: $2-4=-2<2$, so $d(z)=-2$. $z\to x$: $-2+7=5>4$; $z\to s$: $0$, no change. Now $d=(0,2,4,7,-2)$.

| after pass | $d(s)$ | $d(t)$ | $d(x)$ | $d(y)$ | $d(z)$ |
|---|---|---|---|---|---|
| 0 | 0 | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| 1 | 0 | 6 | $\infty$ | 7 | $\infty$ |
| 2 | 0 | 6 | 4 | 7 | 2 |
| 3 | 0 | 2 | 4 | 7 | 2 |
| 4 | 0 | 2 | 4 | 7 | $-2$ |

5. *Pass 5* relaxes nothing: for example $t\to x$ gives $7>4$, $x\to t$ gives $2$, $z\to x$ gives $5>4$, and all the others are no better than before. So there is no negative-weight cycle reachable from $s$.

6. The estimates after pass $k$ are at most the least weight of a walk with at most $k$ edges (@def-k-edge-distance). The shortest path to $z$ is $s\to y\to x\to t\to z$ with $4$ edges and weight $7-3-2-4=-2$, so it is only found in pass $4$, as the argument for @thm-bellman-ford-in-place predicts: $|V|-1=4$ passes suffice, and the fifth one tests for a negative cycle.

:::
