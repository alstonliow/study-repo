<!-- Added 2026-12-09: examples after CLRS 3e (Figure 22.4) in our own words. -->

::: {#exm-dfs-six-vertices .example name="Full-DFS with start and finish times" level="medium"}

*Problem:* Let $G$ be the digraph on $u,v,w,x,y,z$ with the edges $u\to v$, $u\to x$, $v\to y$, $x\to v$, $y\to x$, $w\to y$, $w\to z$ and $z\to z$. Run Full-DFS (@def-dfs), trying the start vertices and each adjacency list in alphabetical order. Record for each vertex the value $d$ of a global counter when its visit starts and the value $f$ when it finishes (the counter goes up by one at every start and every finish), and classify every edge.

*Solution:*

1. $\operatorname{Adj}(u)=(v,x)$, $\operatorname{Adj}(v)=(y)$, $\operatorname{Adj}(w)=(y,z)$, $\operatorname{Adj}(x)=(v)$, $\operatorname{Adj}(y)=(x)$, $\operatorname{Adj}(z)=(z)$.

2. Start at $u$: $d(u)=1$. Take $u\to v$: $P(v)=u$, $d(v)=2$. Take $v\to y$: $P(y)=v$, $d(y)=3$. Take $y\to x$: $P(x)=y$, $d(x)=4$.

3. The only edge of $x$ is $x\to v$, and $v$ is already being visited (it is an ancestor of $x$). Nothing is entered, and $x$ finishes: $f(x)=5$. This is a *back edge*.

4. Back in $y$ there is no more edge, so $f(y)=6$; then $v$ has none, so $f(v)=7$.

5. In $u$ the next edge is $u\to x$. The vertex $x$ already has a parent and has finished, and it lies below $u$ in the tree. This is a *forward edge*. Then $f(u)=8$.

6. The outer loop starts a new run at the first unvisited vertex, $w$: $d(w)=9$. The edge $w\to y$ leads to a vertex finished earlier in another tree: a *cross edge*. The edge $w\to z$ is a tree edge, $P(z)=w$, $d(z)=10$.

7. The loop edge $z\to z$ points to a vertex being visited, so it is a back edge. Then $f(z)=11$ and $f(w)=12$.

| vertex | $u$ | $v$ | $w$ | $x$ | $y$ | $z$ |
|---|---|---|---|---|---|---|
| $d/f$ | $1/8$ | $2/7$ | $9/12$ | $4/5$ | $3/6$ | $10/11$ |

8. Tree edges: $u\to v$, $v\to y$, $y\to x$, $w\to z$ (two trees, rooted at $u$ and $w$). Back edges: $x\to v$, $z\to z$. Forward: $u\to x$. Cross: $w\to y$.

9. The intervals $[d,f]$ are nested or disjoint, never crossing: $[2,7]\supset[3,6]\supset[4,5]$ inside $[1,8]$, and $[10,11]\subset[9,12]$ disjoint from $[1,8]$. A vertex $a$ is a tree-ancestor of $b$ exactly when $[d(b),f(b)]\subset[d(a),f(a)]$.

:::
