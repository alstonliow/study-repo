<!-- Added 2026-12-09: examples after CLRS 3e (Figure 23.4) in our own words. -->

::: {#exm-kruskal-nine-vertices .example name="Kruskal on nine vertices" level="easy"}

*Problem:* Run Kruskal's algorithm (@def-kruskal) on the graph with the edges $ab\,(4)$, $ah\,(8)$, $bc\,(8)$, $bh\,(11)$, $cd\,(7)$, $ci\,(2)$, $cf\,(4)$, $de\,(9)$, $df\,(14)$, $ef\,(10)$, $fg\,(2)$, $gh\,(1)$, $gi\,(6)$, $hi\,(7)$, breaking ties as follows: $ci$ before $fg$, $ab$ before $cf$, $cd$ before $hi$, $bc$ before $ah$.

*Solution:*

1. Sorted order: $gh\,(1)$, $ci\,(2)$, $fg\,(2)$, $ab\,(4)$, $cf\,(4)$, $gi\,(6)$, $cd\,(7)$, $hi\,(7)$, $bc\,(8)$, $ah\,(8)$, $de\,(9)$, $ef\,(10)$, $bh\,(11)$, $df\,(14)$. Start with the nine singleton sets.

2. $gh$: $g$ and $h$ are in different sets, so add it. Sets: $\{g,h\}$.

3. $ci$: different sets, add. Sets: $\{c,i\}$, $\{g,h\}$.

4. $fg$: $f$ is alone, $g$ is in $\{g,h\}$, add. Sets: $\{f,g,h\}$, $\{c,i\}$.

5. $ab$: add. Sets: $\{a,b\}$.

6. $cf$: $c\in\{c,i\}$, $f\in\{f,g,h\}$, add. Sets: $\{c,f,g,h,i\}$.

7. $gi$: $g$ and $i$ are both in $\{c,f,g,h,i\}$, so the edge would close a cycle: skip.

8. $cd$: add; the big set becomes $\{c,d,f,g,h,i\}$.

9. $hi$: both ends in the big set, skip.

10. $bc$: $b\in\{a,b\}$, $c$ in the big set, add. Now $\{a,b,c,d,f,g,h,i\}$ and $\{e\}$ remain.

11. $ah$: both ends in the big set, skip.

12. $de$: $e$ is alone, add. One set remains, and the tree has $8=|V|-1$ edges, so the remaining edges $ef$, $bh$, $df$ are all skipped.

13. The tree is $gh,ci,fg,ab,cf,cd,bc,de$ of weight $1+2+2+4+4+7+8+9=37$, an MST by @thm-kruskal. Had $ah$ come before $bc$, the tree would contain $ah$ instead of $bc$, again of weight $37$.

:::
