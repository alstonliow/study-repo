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
