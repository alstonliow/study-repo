<!-- Added 2026-12-09: examples after CLRS 3e (Figure 35.1) in our own words. -->

::: {#exm-vertex-cover-2-approx-run .example name="The matching-based vertex cover on a seven-vertex graph" level="easy"}

*Problem:* The graph has vertices $a,\dots,g$ and the eight edges $ab,\ bc,\ cd,\ ce,\ de,\ df,\ dg,\ ef$. Run the algorithm of @thm-vertex-cover-2-approx, choosing the edge $bc$ first, and compare the cover it returns with an optimal one.

*Solution:*

1. Start with the cover $C=\varnothing$ and all eight edges remaining.

2. Pick $bc$. Put $b$ and $c$ into $C$. Every edge touching $b$ or $c$ is deleted: $ab$, $bc$, $cd$ and $ce$. The edges $de,\ df,\ dg,\ ef$ remain.

3. Pick $ef$. Put $e$ and $f$ into $C$, so $C=\{b,c,e,f\}$. Deleted: $de$, $df$ and $ef$ (each touches $e$ or $f$). Only $dg$ remains.

4. Pick $dg$. Put $d$ and $g$ into $C$. Now no edge remains.

5. The result is $C=\{b,c,d,e,f,g\}$ with $|C|=6$. The picked edges $M=\{bc,\ ef,\ dg\}$ have pairwise disjoint endpoints, so they form a matching, and $|C|=2|M|=6$, as in step 2 of the proof of @thm-vertex-cover-2-approx.

6. A smaller cover is $\{b,d,e\}$. Check each edge: $ab$ and $bc$ are covered by $b$; $cd$, $df$, $dg$ by $d$; $ce$, $de$, $ef$ by $e$. So $C^*\le3$.

7. No cover has fewer than $3$ vertices, since the matching $M$ has $3$ edges and any cover needs a different vertex for each of them (step 3 of the same proof). So $C^*=3$, and the ratio is $6/3=2$: here the bound of the theorem is reached exactly.

8. The choice of edges matters. If $de$ is picked first, it puts $d,e$ into $C$ and deletes $cd,\ de,\ df,\ dg,\ ce,\ ef$. Only $ab$ and $bc$ remain; picking $ab$ puts $a,b$ into $C$ and deletes both. The cover is $\{a,b,d,e\}$ of size $4=2\cdot2$, from the matching $\{de,ab\}$. In every order $|C|=2|M|$ for the matching $M$ picked, and $|M|\le C^*=3$, so the ratio never exceeds $2$.

:::

<!-- Added 2026-12-29: two runs of our own (numbers checked by computation). -->

::: {#exm-set-cover-greedy-run .example name="Greedy set cover takes one set too many" level="easy"}

*Problem:* Let $X=\{1,\dots,8\}$, $S_1=\{1,2,3,4,5,6\}$, $S_2=\{1,2,3,7\}$ and $S_3=\{4,5,6,8\}$. Run the algorithm of @thm-set-cover-greedy, breaking ties towards the smaller index.

*Solution:*

1. Nothing is covered. The sets cover $6,4,4$ new elements, so take $S_1$.

2. The uncovered elements are $7,8$. $S_2$ and $S_3$ cover one each, a tie, so take $S_2$.

3. Element $8$ is left. Only $S_3$ contains it, so take $S_3$.

| step | $S_1,S_2,S_3$: new | take | uncovered after |
|---|---|---|---|
| 1 | 6, 4, 4 | $S_1$ | 7, 8 |
| 2 | 0, 1, 1 | $S_2$ | 8 |
| 3 | 0, 0, 1 | $S_3$ | none |

4. Greedy uses $3$ sets. The optimum uses $t=2$, namely $S_2$ and $S_3$. The bound of the theorem, $t\lceil\ln 8\rceil+1=7$, holds with room to spare.

:::

::: {#exm-metric-tsp-run .example name="The tree tour on five points" level="easy"}

*Problem:* The points are $a(0,0)$, $b(0,2)$, $c(3,2)$, $d(3,0)$, $e(1,3)$, and the cost is $|\Delta x|+|\Delta y|$. Run the algorithm of @thm-metric-tsp-2-approx from $a$, visiting neighbours in letter order.

*Solution:*

1. The costs are:

| | $b$ | $c$ | $d$ | $e$ |
|---|---|---|---|---|
| $a$ | 2 | 5 | 3 | 4 |
| $b$ | | 3 | 5 | 2 |
| $c$ | | | 2 | 3 |
| $d$ | | | | 5 |

2. Minimum spanning tree: take $ab$, $be$, $cd$ (cost $2$ each). Then $ad$, $bc$ and $ce$ tie at $3$; take $ad$, the first in alphabetical order. The cost is $c(T)=9$.

3. The walk around $T$ is $a\,b\,e\,b\,a\,d\,c\,d\,a$, of cost $2+2+2+2+3+2+2+3=18=2c(T)$.

4. Keep first appearances and return to $a$: the tour is $a\,b\,e\,d\,c\,a$, of cost $2+2+5+2+5=16$.

5. An optimal tour is $a\,b\,e\,c\,d\,a$, of cost $2+2+3+2+3=12$. So $c(T)=9\le C^*=12$, and $16\le18\le2C^*=24$.

:::
