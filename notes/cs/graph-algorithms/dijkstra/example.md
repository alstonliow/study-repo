<!-- Added 2026-12-09: examples after CLRS 3e (Figure 24.6) in our own words. -->

::: {#exm-dijkstra-five-vertices .example name="Dijkstra on five vertices" level="easy"}

*Problem:* The digraph has the vertices $s,t,x,y,z$ and the edges $s\to t$ ($10$), $s\to y$ ($5$), $t\to x$ ($1$), $t\to y$ ($2$), $y\to t$ ($3$), $y\to x$ ($9$), $y\to z$ ($2$), $x\to z$ ($4$), $z\to x$ ($6$), $z\to s$ ($7$). Run Dijkstra's algorithm from $s$ (@def-dijkstra) and give the distances and a shortest-path tree.

*Solution:*

1. Initially $d(s)=0$ and $d=\infty$ for $t,x,y,z$. The queue holds all five vertices.

2. Remove $s$ ($d=0$). Relax $s\to t$: $d(t)=10$. Relax $s\to y$: $d(y)=5$.

3. Remove $y$ (the minimum, $5$). Relax $y\to t$: $5+3=8<10$, so $d(t)=8$ and $P(t)=y$. Relax $y\to x$: $5+9=14$, so $d(x)=14$, $P(x)=y$. Relax $y\to z$: $5+2=7$, so $d(z)=7$, $P(z)=y$.

4. Remove $z$ ($7$). Relax $z\to x$: $7+6=13<14$, so $d(x)=13$, $P(x)=z$. Relax $z\to s$: $7+7=14>0$, no change.

5. Remove $t$ ($8$). Relax $t\to x$: $8+1=9<13$, so $d(x)=9$, $P(x)=t$. Relax $t\to y$: $8+2=10>5$, no change.

6. Remove $x$ ($9$). Relax $x\to z$: $9+4=13>7$, no change. The queue is empty.

| removed | $d(s)$ | $d(t)$ | $d(x)$ | $d(y)$ | $d(z)$ |
|---|---|---|---|---|---|
| start | 0 | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| $s$ | 0 | 10 | $\infty$ | 5 | $\infty$ |
| $y$ | 0 | 8 | 14 | 5 | 7 |
| $z$ | 0 | 8 | 13 | 5 | 7 |
| $t$ | 0 | 8 | 9 | 5 | 7 |
| $x$ | 0 | 8 | 9 | 5 | 7 |

7. The vertices left the queue in the order $s,y,z,t,x$, with the final distances $0,5,7,8,9$, non-decreasing as in the proof of @thm-dijkstra. The tree has the edges $s\to y$, $y\to z$, $y\to t$, $t\to x$.

8. Note that $x$ was improved three times ($14$, $13$, $9$): its estimate dropped each time a vertex with a shorter route to it was removed, but stayed in the queue until $d(x)$ was the minimum.

:::
