<!-- Added 2026-12-09: examples after CLRS 3e (Figure 24.5) in our own words. -->

::: {#exm-dag-relaxation-six-vertices .example name="DAG relaxation on six vertices" level="easy"}

*Problem:* The DAG has the vertices $r,s,t,x,y,z$ and the edges $r\to s$ ($5$), $r\to t$ ($3$), $s\to t$ ($2$), $s\to x$ ($6$), $t\to x$ ($7$), $t\to y$ ($4$), $t\to z$ ($2$), $x\to y$ ($-1$), $x\to z$ ($1$), $y\to z$ ($-2$). Find the shortest-path weights from $s$ by DAG relaxation (@def-dag-relaxation).

*Solution:*

1. A topological order is $r,s,t,x,y,z$ (every edge goes to the right). Start with $d(s)=0$ and $d=\infty$ elsewhere.

2. Process $r$. Its distance is $\infty$, so relaxing $r\to s$ and $r\to t$ changes nothing: $\infty+5$ and $\infty+3$ are not below the current estimates. Vertex $r$ is not reachable from $s$ and keeps $d(r)=\infty$.

3. Process $s$ with $d(s)=0$. Relax $s\to t$: $d(t)=0+2=2$. Relax $s\to x$: $d(x)=0+6=6$.

4. Process $t$ with $d(t)=2$. Relax $t\to x$: $2+7=9>6$, no change. Relax $t\to y$: $d(y)=2+4=6$. Relax $t\to z$: $d(z)=2+2=4$.

5. Process $x$ with $d(x)=6$. Relax $x\to y$: $6-1=5<6$, so $d(y)=5$. Relax $x\to z$: $6+1=7>4$, no change.

6. Process $y$ with $d(y)=5$. Relax $y\to z$: $5-2=3<4$, so $d(z)=3$.

7. Process $z$: no outgoing edges.

| vertex | $r$ | $s$ | $t$ | $x$ | $y$ | $z$ |
|---|---|---|---|---|---|---|
| after step 3 | $\infty$ | 0 | 2 | 6 | $\infty$ | $\infty$ |
| after step 4 | $\infty$ | 0 | 2 | 6 | 6 | 4 |
| after step 5 | $\infty$ | 0 | 2 | 6 | 5 | 4 |
| after step 6 | $\infty$ | 0 | 2 | 6 | 5 | 3 |

8. By @thm-dag-relaxation, $\delta(s,\cdot)=(\infty,0,2,6,5,3)$. The shortest path to $z$ is $s\to x\to y\to z$ of weight $6-1-2=3$, even though it starts with the heavy edge $s\to x$. The estimate $d(z)$ was lowered twice, first via $t$ and then via $y$; the topological order guarantees that all improvements arrive before $z$ is processed. Negative weights cause no trouble here, unlike for Dijkstra.

:::
