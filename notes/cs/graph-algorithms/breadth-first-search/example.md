<!-- Added 2026-12-09: examples after CLRS 3e (Figure 22.3) in our own words. -->

::: {#exm-bfs-eight-vertices .example name="BFS on an eight-vertex graph" level="easy"}

*Problem:* Let $G$ be the undirected graph on the vertices $r,s,t,u,v,w,x,y$ with the edges $rs$, $rv$, $sw$, $wt$, $wx$, $tx$, $tu$, $xu$, $xy$, $uy$, each adjacency list in alphabetical order. Run BFS from $s$ (@def-bfs) and give the level sets, the distances and a parent function.

*Solution:*

1. Adjacency lists: $\operatorname{Adj}(r)=(s,v)$, $\operatorname{Adj}(s)=(r,w)$, $\operatorname{Adj}(t)=(u,w,x)$, $\operatorname{Adj}(u)=(t,x,y)$, $\operatorname{Adj}(v)=(r)$, $\operatorname{Adj}(w)=(s,t,x)$, $\operatorname{Adj}(x)=(t,u,w,y)$, $\operatorname{Adj}(y)=(u,x)$.

2. $L_0=[s]$ and $d(s)=0$.

3. Scan $L_0$. The vertex $s$ has the unreached neighbours $r$ and $w$, so $L_1=[r,w]$, $d(r)=d(w)=1$, $P(r)=P(w)=s$.

4. Scan $L_1$.

    a. From $r$: $s$ is reached, $v$ is new, so $v$ enters $L_2$ with $d(v)=2$, $P(v)=r$.

    b. From $w$: $s$ is reached, $t$ and $x$ are new, so $d(t)=d(x)=2$, $P(t)=P(x)=w$.

    So $L_2=[v,t,x]$.

5. Scan $L_2$.

    a. From $v$: only $r$, which is reached.

    b. From $t$: $u$ is new, with $d(u)=3$, $P(u)=t$; $w$ and $x$ are reached.

    c. From $x$: $t$, $u$, $w$ are reached; $y$ is new, with $d(y)=3$, $P(y)=x$.

    So $L_3=[u,y]$.

6. Scan $L_3$: the neighbours $t,x$ of $u$ and $u,x$ of $y$ are all reached, so $L_4$ is empty and the search stops.

| vertex | $s$ | $r$ | $w$ | $v$ | $t$ | $x$ | $u$ | $y$ |
|---|---|---|---|---|---|---|---|---|
| $d$ | 0 | 1 | 1 | 2 | 2 | 2 | 3 | 3 |
| $P$ | | $s$ | $s$ | $r$ | $w$ | $w$ | $t$ | $x$ |

7. By @thm-bfs these are the distances $\delta(s,v)$, and following parents gives a shortest path, for example the parents of $y$, $x$, $w$ give the path $s,w,x,y$ of length $3$.

8. The parent function is not unique: $u$ is adjacent to both $t$ and $x$ of level $2$, and $P(u)=t$ only because $t$ comes first in $L_2$. With $P(u)=x$ the result is as good a shortest-path tree (@def-shortest-path-tree).

:::
