<!-- Added 2026-12-09: examples after CLRS 3e (Figures 24.1, 24.2 and 24.3) in our own words. -->

::: {#exm-negative-cycles-reachability .example name="Finite, infinite and undefined distances" level="medium"}

*Problem:* The digraph has the edges $s\to a\ (3)$, $s\to c\ (5)$, $s\to e\ (2)$, $a\to b\ (-4)$, $b\to g\ (4)$, $c\to d\ (6)$, $d\to c\ (-3)$, $d\to g\ (8)$, $e\to f\ (3)$, $f\to e\ (-6)$, $f\to g\ (7)$, and, separately, the cycle $h\to i\ (2)$, $i\to j\ (3)$, $j\to h\ (-8)$. Determine $\delta(s,v)$ for every vertex (@def-weighted-graph).

*Solution:*

1. *Cycles.* The cycle $e\to f\to e$ has weight $3-6=-3<0$. The cycle $c\to d\to c$ has weight $6-3=3>0$. The cycle $h\to i\to j\to h$ has weight $2+3-8=-3<0$.

2. *Vertices on no walk through a negative cycle.* For $a$ the only walk from $s$ is $s\to a$, weight $3$. For $b$ it is $s\to a\to b$, weight $3-4=-1$. For $c$ the walks are $s\to c$ and the same plus any number of rounds of the positive cycle, so the infimum is $\delta(s,c)=5$. For $d$ the least walk is $s\to c\to d$, weight $5+6=11$; going round $c,d$ again adds $3$.

3. *Vertices reached through the negative cycle.* A walk $s\to e$, then $k$ rounds of $e\to f\to e$, has weight $2-3k$, so $\delta(s,e)=-\infty$, and $\delta(s,f)=-\infty$ likewise ($f$ is on the cycle). The vertex $g$ is reachable from $f$ by $f\to g$, so walks $s,e,(f,e)^k,f,g$ have weight $2-3k+3+7=12-3k\to-\infty$: $\delta(s,g)=-\infty$, even though $g$ is also reachable by the walk $s,a,b,g$ of weight $3-4+4=3$.

4. *Unreachable vertices.* There is no walk from $s$ to $h$, $i$ or $j$, so $\delta(s,h)=\delta(s,i)=\delta(s,j)=\infty$, in spite of the negative cycle they lie on.

| vertex | $s$ | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ | $h,i,j$ |
|---|---|---|---|---|---|---|---|---|---|
| $\delta(s,\cdot)$ | 0 | 3 | $-1$ | 5 | 11 | $-\infty$ | $-\infty$ | $-\infty$ | $\infty$ |

5. So a negative-weight cycle only matters for the vertices reachable from it and itself reachable from the source; the finite values above are obtained by paths without repeated vertices, in line with @lem-simple-shortest-paths.

:::

::: {#exm-relaxation-two-cases .example name="Relaxation and non-unique shortest-path trees" level="easy"}

*Problem:* (a) Relax the edge $(u,v)$ of weight $2$ when $d(u)=5$ and $d(v)=9$, and when $d(u)=5$ and $d(v)=6$ (@def-relaxation). (b) The digraph has the edges $s\to t\ (3)$, $s\to y\ (5)$, $t\to x\ (6)$, $t\to y\ (2)$, $y\to t\ (1)$, $y\to x\ (4)$, $y\to z\ (6)$, $x\to z\ (2)$, $z\to x\ (7)$, $z\to s\ (3)$, with distances from $s$: $\delta=(s,t,x,y,z)=(0,3,9,5,11)$. Find the shortest-path trees.

*Solution:*

1. *(a), first case.* $d(u)+w(u,v)=5+2=7<9=d(v)$, so the edge is relaxed and $d(v)$ becomes $7$ (and the parent of $v$ becomes $u$).

2. *(a), second case.* $5+2=7\ge6$, so nothing changes: relaxation never increases an estimate.

3. *(b).* Check every edge for $\delta(s,v)=\delta(s,u)+w(u,v)$ (@prp-parents-from-distances): $s\to t$: $3=0+3$ yes; $s\to y$: $5=0+5$ yes; $t\to x$: $9=3+6$ yes; $t\to y$: $5=3+2$ yes; $y\to t$: $3\ne5+1$; $y\to x$: $9=5+4$ yes; $y\to z$: $11=5+6$ yes; $x\to z$: $11=9+2$ yes; $z\to x$ and $z\to s$ are not tight ($9\ne11+7$, $0\ne11+3$).

4. The tight edges are $st$, $sy$, $ty$, $tx$, $yx$, $yz$, $xz$. The vertex $t$ has one tight edge in, but $y$ has two ($s\to y$ and $t\to y$), $x$ has two ($t\to x$ and $y\to x$) and $z$ has two ($y\to z$ and $x\to z$).

5. Any choice of one tight edge into each of $t,x,y,z$ gives a shortest-path tree, since all weights are positive and so the tight edges contain no cycle. That makes $2\cdot2\cdot2=8$ trees, for example $P(y)=s,\,P(x)=t,\,P(z)=x$, or $P(y)=t,\,P(x)=y,\,P(z)=y$. All have the same distances from $s$ but different shapes: shortest-path trees are not unique.

:::
