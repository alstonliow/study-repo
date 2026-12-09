<!-- Added 2026-12-09: examples after CLRS 3e (Figure 25.6) in our own words. -->

::: {#exm-johnson-five-vertices .example name="Johnson on five vertices" level="medium"}

*Problem:* The digraph has the vertices $1,\dots,5$ and the edges $1\to2\ (3)$, $1\to3\ (8)$, $1\to5\ (-4)$, $2\to4\ (1)$, $2\to5\ (7)$, $3\to2\ (4)$, $4\to1\ (2)$, $4\to3\ (-5)$, $5\to4\ (6)$. Run Johnson's algorithm (@def-johnson) as far as the row of distances from vertex $1$.

*Solution:*

1. *Added source.* Add a vertex $x$ with weight-$0$ edges to $1,\dots,5$, so every $h(v)=\delta(x,v)\le0$. Bellman–Ford from $x$ gives $h=(0,-1,-5,0,-4)$. Each value is the weight of a lightest path from $x$: $h(1)=0$ and $h(4)=0$ by the direct edges, $h(5)=0-4$ via $1\to5$, $h(3)=0-5$ via $4\to3$, $h(2)=-5+4$ via $3\to2$.

2. *No negative cycle.* The values satisfy $h(v)\le h(u)+w(u,v)$ for every edge (see the table below, where this is $w'\ge0$), so no estimate can improve further and $x$ reaches no negative cycle.

3. *Reweighting* (@lem-reweighting): $w'(u,v)=w(u,v)+h(u)-h(v)$.

| edge | $1\to2$ | $1\to3$ | $1\to5$ | $2\to4$ | $2\to5$ | $3\to2$ | $4\to1$ | $4\to3$ | $5\to4$ |
|---|---|---|---|---|---|---|---|---|---|
| $w$ | 3 | 8 | $-4$ | 1 | 7 | 4 | 2 | $-5$ | 6 |
| $w'$ | $3+0+1=4$ | $8+0+5=13$ | $-4+0+4=0$ | $1-1-0=0$ | $7-1+4=10$ | $4-5+1=0$ | $2+0-0=2$ | $-5+0+5=0$ | $6-4-0=2$ |

4. All $w'\ge0$, as the triangle inequality for $h$ guarantees.

5. *Dijkstra from $1$ with $w'$.* Start $d'(1)=0$.

    a. Remove $1$: $d'(2)=4$, $d'(3)=13$, $d'(5)=0$.

    b. Remove $5$ ($0$): $5\to4$ gives $d'(4)=2$.

    c. Remove $4$ ($2$): $4\to1$ gives $4>0$, no change; $4\to3$ gives $2+0=2<13$, so $d'(3)=2$.

    d. Remove $3$ ($2$): $3\to2$ gives $2+0=2<4$, so $d'(2)=2$.

    e. Remove $2$ ($2$): $2\to4$ gives $2$, $2\to5$ gives $12$, no change.

    So $d'=(0,2,2,2,0)$ for the vertices $1,\dots,5$.

6. *Convert back:* $\delta(1,v)=d'(v)-h(1)+h(v)$, so $\delta(1,2)=2-0-1=1$, $\delta(1,3)=2-0-5=-3$, $\delta(1,4)=2-0+0=2$, $\delta(1,5)=0-0-4=-4$, and $\delta(1,1)=0$.

7. The row $(0,1,-3,2,-4)$ agrees with the row for vertex $1$ of the matrix computed by Floyd–Warshall on the same graph (@exm-floyd-warshall-five-vertices). Repeating step 5 for the other four sources gives the other rows; only the single Bellman–Ford run of step 1 has to cope with negative weights.

:::
