<!-- Added 2026-12-09: examples after CLRS 3e (Figure 23.5) in our own words. -->

::: {#exm-prim-nine-vertices .example name="Prim from vertex a" level="easy"}

*Problem:* Run Prim's algorithm (@def-prim) from $a$ on the graph with the edges $ab\,(4)$, $ah\,(8)$, $bc\,(8)$, $bh\,(11)$, $cd\,(7)$, $ci\,(2)$, $cf\,(4)$, $de\,(9)$, $df\,(14)$, $ef\,(10)$, $fg\,(2)$, $gh\,(1)$, $gi\,(6)$, $hi\,(7)$. Give the keys $d(v)$ and the order in which vertices join the tree.

*Solution:*

1. Start: $d(a)=0$, all other keys $\infty$. Remove $a$ and update its neighbours: $d(b)=4$, $d(h)=8$, with $P(b)=P(h)=a$.

2. Remove $b$ (key $4$, edge $ab$). Its neighbours: $c$ gets $d(c)=8$ with $P(c)=b$; for $h$, $w(b,h)=11>8$, no change.

3. Remove $c$ (key $8$, edge $bc$; the key of $h$ is also $8$, and either choice is allowed). Update: $d(i)=2$, $d(f)=4$, $d(d)=7$, with $P=c$ for all three.

4. Remove $i$ (key $2$). Update: $w(i,h)=7<8$, so $d(h)=7$, $P(h)=i$; $w(i,g)=6$, so $d(g)=6$, $P(g)=i$.

5. Remove $f$ (key $4$, edge $cf$). Update: $w(f,g)=2<6$, so $d(g)=2$, $P(g)=f$; $d(e)=10$, $P(e)=f$; $w(f,d)=14>7$, no change.

6. Remove $g$ (key $2$, edge $fg$). Update: $w(g,h)=1<7$, so $d(h)=1$, $P(h)=g$.

7. Remove $h$ (key $1$, edge $gh$): no neighbour left in the queue improves.

8. Remove $d$ (key $7$, edge $cd$). Update: $w(d,e)=9<10$, so $d(e)=9$, $P(e)=d$.

9. Remove $e$ (key $9$, edge $de$). The queue is empty.

| step | removed | key | edge added |
|---|---|---|---|
| 1 | $a$ | 0 | none |
| 2 | $b$ | 4 | $ab$ |
| 3 | $c$ | 8 | $bc$ |
| 4 | $i$ | 2 | $ci$ |
| 5 | $f$ | 4 | $cf$ |
| 6 | $g$ | 2 | $fg$ |
| 7 | $h$ | 1 | $gh$ |
| 8 | $d$ | 7 | $cd$ |
| 9 | $e$ | 9 | $de$ |

10. The total is $4+8+2+4+2+1+7+9=37$, the same weight as Kruskal finds on this graph (@exm-kruskal-nine-vertices), and the same tree. Each step adds a lightest edge across the cut between the tree and the rest, so @thm-prim applies; at step 3 the choice between $bc$ and $ah$ is a tie, as in @exm-mst-cut-nine-vertices.

:::
