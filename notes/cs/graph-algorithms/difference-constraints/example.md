<!-- Added 2026-12-09: examples after CLRS 3e (Figure 24.8) in our own words. -->

::: {#exm-difference-constraints-five-variables .example name="A system in five unknowns" level="medium"}

*Problem:* Find a solution of the system $x_1-x_2\le0$, $x_1-x_5\le-1$, $x_2-x_5\le1$, $x_3-x_1\le5$, $x_4-x_1\le4$, $x_4-x_3\le-1$, $x_5-x_3\le-3$, $x_5-x_4\le-3$, or show that there is none (@thm-difference-constraints).

*Solution:*

1. *Constraint graph* (@def-difference-constraints). A constraint $x_j-x_i\le c$ is an edge $i\to j$ of weight $c$, so the edges are $2\to1\ (0)$, $5\to1\ (-1)$, $5\to2\ (1)$, $1\to3\ (5)$, $1\to4\ (4)$, $3\to4\ (-1)$, $3\to5\ (-3)$, $4\to5\ (-3)$, together with $0\to i\ (0)$ for $i=1,\dots,5$.

2. *Distances from $0$.* Every vertex is reachable from $0$ by its own edge of weight $0$, so every $\delta(i)\le0$. Improve by following constraint edges, one vertex at a time.

    a. $\delta(4)\le\delta(3)-1=-1$ by the edge $3\to4$, using $\delta(3)\le0$.

    b. $\delta(5)\le\delta(4)-3=-4$ by the edge $4\to5$ (the edge $3\to5$ gives only $-3$).

    c. $\delta(1)\le\delta(5)-1=-5$ by the edge $5\to1$.

    d. $\delta(2)\le\delta(5)+1=-3$ by the edge $5\to2$.

    e. The edges out of vertex $1$ give $\delta(3)\le-5+5=0$ and $\delta(4)\le-5+4=-1$, which are no better than what we have.

3. *Check that nothing improves further.* Re-test every edge $i\to j$ against $d(j)\le d(i)+c$ for $d=(-5,-3,0,-1,-4)$ on the vertices $1,\dots,5$: $2\to1$: $-5\le-3+0$ (slack $2$); $5\to1$: $-5\le-4-1$ (tight); $5\to2$: $-3\le-4+1$ (tight); $1\to3$: $0\le-5+5$ (tight); $1\to4$: $-1\le-5+4$ (tight); $3\to4$: $-1\le0-1$ (tight); $3\to5$: $-4\le0-3$; $4\to5$: $-4\le-1-3$ (tight). All hold, so these values are feasible potentials (no negative cycle exists), and each is the weight of a path from $0$ (the tight edges above, and $0\to3$ for $\delta(3)$), so they are the distances $\delta=(-5,-3,0,-1,-4)$.

4. By @thm-difference-constraints, $x=(-5,-3,0,-1,-4)$ is a solution. Direct check of the left sides: $x_1-x_2=-2\le0$; $x_1-x_5=-1\le-1$; $x_2-x_5=1\le1$; $x_3-x_1=5\le5$; $x_4-x_1=4\le4$; $x_4-x_3=-1\le-1$; $x_5-x_3=-4\le-3$; $x_5-x_4=-3\le-3$.

5. Adding $5$ to every unknown keeps every difference, so $x'=(0,2,5,4,1)$ is another solution: solutions of a system of difference constraints come in families.

:::
