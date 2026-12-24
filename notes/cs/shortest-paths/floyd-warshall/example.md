<!-- Added 2026-12-09: examples after CLRS 3e (Figures 25.1 and 25.4) in our own words. -->

::: {#exm-floyd-warshall-five-vertices .example name="Floyd–Warshall on five vertices" level="medium"}

*Problem:* The digraph has the vertices $1,\dots,5$ and the edges $1\to2\ (3)$, $1\to3\ (8)$, $1\to5\ (-4)$, $2\to4\ (1)$, $2\to5\ (7)$, $3\to2\ (4)$, $4\to1\ (2)$, $4\to3\ (-5)$, $5\to4\ (6)$. Compute all shortest-path weights with the recurrence of @thm-floyd-warshall, and list for each $k$ the entries $d(u,v,k)$ that differ from $d(u,v,k-1)$.

*Solution:*

1. *Base* $k=0$: $d(u,u,0)=0$, $d(u,v,0)=w(u,v)$ for the nine edges, $\infty$ for the other pairs. As a matrix (row $u$, column $v$):
$$\begin{pmatrix}0&3&8&\infty&-4\\\infty&0&\infty&1&7\\\infty&4&0&\infty&\infty\\2&\infty&-5&0&\infty\\\infty&\infty&\infty&6&0\end{pmatrix}.$$

2. *$k=1$* (paths may pass through $1$). Only the rows with an edge into $1$ can use it; that is $4\to1$ with $d(4,1,0)=2$. So $d(4,2,1)=2+3=5$ (was $\infty$) and $d(4,5,1)=2-4=-2$ (was $\infty$). Nothing else changes ($d(4,3,1)=\min(-5,2+8)=-5$).

3. *$k=2$* (through $2$, which can now be entered from $1$, $3$, $4$ and left towards $4$ and $5$).

    a. $d(1,4,2)=d(1,2,1)+d(2,4,1)=3+1=4$ (was $\infty$).

    b. $d(3,4,2)=4+1=5$ (was $\infty$) and $d(3,5,2)=4+7=11$ (was $\infty$).

    c. $d(1,5,2)=\min(-4,3+7)=-4$ and $d(4,5,2)=\min(-2,5+7)=-2$: no change.

4. *$k=3$* (through $3$, which is entered from $1$ with $8$ and from $4$ with $-5$, and left towards $2,4,5$ with $4,5,11$). The only improvement is $d(4,2,3)=d(4,3,2)+d(3,2,2)=-5+4=-1$ (was $5$). The entry $d(1,2,3)=\min(3,8+4)=3$ does not change.

5. *$k=4$* (through $4$; now $d(u,4,3)$ is finite for $u=1,2,3,5$, namely $4,1,5,6$, and $d(4,v,3)$ is $(2,-1,-5,0,-2)$). The changed entries are:

| entry | computation | new | old |
|---|---|---|---|
| $d(1,3,4)$ | $4+(-5)$ | $-1$ | $8$ |
| $d(2,1,4)$ | $1+2$ | $3$ | $\infty$ |
| $d(2,3,4)$ | $1+(-5)$ | $-4$ | $\infty$ |
| $d(2,5,4)$ | $1+(-2)$ | $-1$ | $7$ |
| $d(3,1,4)$ | $5+2$ | $7$ | $\infty$ |
| $d(3,5,4)$ | $5+(-2)$ | $3$ | $11$ |
| $d(5,1,4)$ | $6+2$ | $8$ | $\infty$ |
| $d(5,2,4)$ | $6+(-1)$ | $5$ | $\infty$ |
| $d(5,3,4)$ | $6+(-5)$ | $1$ | $\infty$ |

6. *$k=5$* (through $5$). Now $d(1,5,4)=-4$ and $d(5,v,4)=(8,5,1,6,0)$. Three entries change: $d(1,2,5)=-4+5=1$ (was $3$), $d(1,3,5)=-4+1=-3$ (was $-1$), $d(1,4,5)=-4+6=2$ (was $4$).

7. *Result.* The last matrix is
$$\begin{pmatrix}0&1&-3&2&-4\\3&0&-4&1&-1\\7&4&0&5&3\\2&-1&-5&0&-2\\8&5&1&6&0\end{pmatrix}.$$
Every diagonal entry is $0$, so there is no negative-weight cycle. For example $\delta(3,5)=3$ is realised by $3\to2\to4\to1\to5$ of weight $4+1+2-4=3$, a path through the intermediate vertices $2,4,1$, found only at $k=4$ (through $4$, after $3\to2\to4$ had become available at $k=2$).

:::
