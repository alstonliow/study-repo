<!-- Added 2026-12-09: examples after CLRS 3e (Figures 23.1 and 23.2) in our own words. -->

::: {#exm-mst-cut-nine-vertices .example name="A cut and a safe edge" level="medium"}

*Problem:* Let $G$ have the vertices $a,b,c,d,e,f,g,h,i$ and the weighted edges $ab\,(4)$, $ah\,(8)$, $bc\,(8)$, $bh\,(11)$, $cd\,(7)$, $ci\,(2)$, $cf\,(4)$, $de\,(9)$, $df\,(14)$, $ef\,(10)$, $fg\,(2)$, $gh\,(1)$, $gi\,(6)$, $hi\,(7)$. It has an MST $T$ with the edges $gh,ci,fg,ab,cf,cd,bc,de$. Let $A=\{ab,de,gh,ci,fg,cf\}$ and $S=\{a,b,d,e\}$. Use the cut property (@thm-cut-property) to find an edge that can be added to $A$, then show that the MST is not unique.

*Solution:*

1. *The cut respects $A$* (@def-cut-respect). Every edge of $A$ has both ends on one side: $ab$ and $de$ lie inside $S$; $gh$, $ci$, $fg$, $cf$ lie inside $V\setminus S=\{c,f,g,h,i\}$. So no edge of $A$ crosses the cut. Also $A\subseteq T$.

2. *Crossing edges.* The edges with one end in $S$ and one outside are $ah\,(8)$, $bc\,(8)$, $bh\,(11)$, $cd\,(7)$, $df\,(14)$, $ef\,(10)$.

3. The lightest of them is $cd$ with weight $7$, and it is unique, because the next weight is $8$. By @thm-cut-property, $A\cup\{cd\}$ lies in some MST; indeed $cd\in T$.

4. *Total weight.* $w(T)=1+2+2+4+4+7+8+9=37$.

5. *Another MST.* Take the cut $(\{a,b\},V\setminus\{a,b\})$ and the set $A'=T\setminus\{bc\}$. The cut respects $A'$, because $bc$ is the only edge of $T$ crossing it. The crossing edges are $ah\,(8)$, $bc\,(8)$, $bh\,(11)$, with a tie between $ah$ and $bc$.

6. So both $ah$ and $bc$ are lightest crossing edges. The proof of @thm-cut-property swaps one edge of the cycle for the other: $T'=T-bc+ah$ is a spanning tree, with $w(T')=37-8+8=37$, so it is also an MST. Hence the MST of this graph is not unique.

:::
