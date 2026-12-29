<!-- Added 2026-12-09: examples after CLRS 3e (Figure 26.8) in our own words. -->

::: {#exm-matching-augmenting .example name="Growing a matching along an augmenting path" level="medium"}

*Problem:* Let $G$ be bipartite with $L=\{l_1,\dots,l_5\}$, $R=\{r_1,\dots,r_4\}$ and the edges $l_1r_1$, $l_2r_1$, $l_2r_3$, $l_3r_2$, $l_3r_3$, $l_3r_4$, $l_4r_3$, $l_5r_3$. Start from the matching $M=\{l_1r_1,\,l_3r_3\}$ and find a maximum matching using the flow network of @thm-matching-by-flow.

*Solution:*

1. *The network.* Add $s\to l_i$ and $r_j\to t$, all edges of capacity $1$, orient the edges of $G$ from $L$ to $R$. The matching $M$ is the flow of value $2$ on $s,l_1,r_1,t$ and $s,l_3,r_3,t$.

2. *Residual network.* The saturated edges $s\to l_1$, $l_1\to r_1$, $r_1\to t$, $s\to l_3$, $l_3\to r_3$, $r_3\to t$ are reversed. Free vertices are $l_2,l_4,l_5$ (reachable from $s$) and $r_2,r_4$ (adjacent to $t$).

3. *Search from $s$* (a path in the residual network is an alternating path in $G$).

    a. $s\to l_2$, then $l_2\to r_1$ or $l_2\to r_3$.

    b. $l_2\to r_1$: $r_1\to t$ is saturated, and the reverse edge $r_1\to l_1$ leads to $l_1$, which has no other edge: dead end.

    c. $l_2\to r_3$: $r_3\to t$ is saturated, but the reverse edge $r_3\to l_3$ is available (it cancels the flow on $l_3\to r_3$). From $l_3$ the edges go to $r_2$ and $r_4$, both free, and $r_2\to t$ has capacity $1$.

4. *Augmenting path:* $s,l_2,r_3,l_3,r_2,t$ of bottleneck $1$. Its edges $l_2r_3$ and $l_3r_2$ become matching edges and $l_3r_3$ leaves it. So
$$M'=\{l_1r_1,\ l_2r_3,\ l_3r_2\},\qquad |M'|=3.$$

5. *Next search.* The unmatched left vertices are $l_4,l_5$. Both have only the neighbour $r_3$, which is matched to $l_2$; from $l_2$ the other edge goes to $r_1$ (matched to $l_1$, whose only edge is $l_1r_1$). The reachable vertices are $l_4,l_5,r_3,l_2,r_1,l_1$, and none of them is adjacent to a free vertex of $R$ (free: $r_4$, adjacent only to $l_3$, which is not reached). So no augmenting path exists, and by the flow argument (@thm-matching-by-flow) $M'$ is a maximum matching, of size $3$.

6. *Certificate* (@prp-cover-from-residual). The set $\{r_1,r_3,l_3\}$ covers every edge: $l_1r_1$, $l_2r_1$, $l_2r_3$, $l_4r_3$, $l_5r_3$ by $r_1$ or $r_3$, and $l_3r_2$, $l_3r_3$, $l_3r_4$ by $l_3$. A cover of $3$ vertices bounds every matching by $3$, because each matching edge needs its own cover vertex. This matches the cut $S=\{s,l_1,l_2,l_4,l_5,r_1,r_3\}$ in the flow network, whose capacity is $3$: the edges leaving it are exactly $s\to l_3$, $r_1\to t$ and $r_3\to t$.

:::
