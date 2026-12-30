<!-- 2026-12-30: our own run. -->

::: {#exm-closest-pair-eight-points .example name="Eight points" level="easy"}

*Problem:* Run the procedure Closest of @thm-closest-pair on $(0,0),(1,5),(3,2),(4,7),(5,3),(7,6),(8,1),(9,4)$, already sorted by $x$ and numbered $0$ to $7$.

*Solution:*

1. The calls on four points split into calls on two points, which try their one pair and sort by $y$.

2. Every call, in the order in which it returns. "Start" is the smaller answer of its two halves. $T$ lists the strip points in $y$ order.

| call | $m$ | start | $T$ | returns |
|---|---|---|---|---|
| $(0,2)$ | | | | 26 |
| $(2,4)$ | | | | 26 |
| $(0,4)$ | 3 | 26 | $(0,0),(3,2),(1,5),(4,7)$ | 13 |
| $(4,6)$ | | | | 13 |
| $(6,8)$ | | | | 10 |
| $(4,8)$ | 8 | 10 | $(8,1),(5,3),(9,4),(7,6)$ | 8 |
| $(0,8)$ | 5 | 8 | $(3,2),(5,3),(7,6),(4,7)$ | 5 |

3. Where $d$ drops. In $(0,4)$ the pair $(0,0),(3,2)$ gives $13$. In $(4,8)$ the pair $(9,4),(7,6)$ gives $8$. In $(0,8)$ the pair $(3,2),(5,3)$, one point from each half, gives $5$.

4. In $(0,8)$ the point $(1,5)$ is not in $T$, since $(1-5)^2=16\ge8$.

5. The answer is $5$.

:::
