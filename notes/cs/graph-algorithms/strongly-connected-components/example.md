<!-- Added 2026-12-09: examples after CLRS 3e (Figure 22.9) in our own words. -->

::: {#exm-scc-eight-vertices .example name="Two passes on eight vertices" level="medium"}

*Problem:* Let $G$ have the vertices $a,\dots,h$ and the edges $a\to b$, $b\to c$, $b\to e$, $b\to f$, $c\to d$, $c\to g$, $d\to c$, $d\to h$, $e\to a$, $e\to f$, $f\to g$, $g\to f$, $g\to h$, $h\to h$. Find its SCCs by @thm-kosaraju.

*Solution:*

1. *First search.* Run Full-DFS on $G$. Use the adjacency orders $\operatorname{Adj}(c)=(g,d)$, $\operatorname{Adj}(g)=(f,h)$, $\operatorname{Adj}(b)=(c,e,f)$ (the others have one choice or only finished targets), and let the outer loop start at $c$ and then at $b$. A counter increases at every start and finish; write $d/f$ for the two values. Here $f$ is the time on this counter, not the finishing position of the note; both give the same order.

2. From $c$: $d(c)=1$. Go to $g$ ($2$), then to $f$ ($3$); $f$ has only the edge back to $g$, so $f$ finishes at $4$. Then $g\to h$: $h$ starts at $5$, its loop edge leads to itself, and it finishes at $6$. So $g$ finishes at $7$. Back in $c$, the edge to $d$ starts $d$ at $8$; its edges lead to $c$ (running) and $h$ (finished), so $d$ finishes at $9$, and $c$ at $10$.

3. The next start is $b$ ($11$) with $\operatorname{Adj}(b)=(c,e,f)$: $c$ and $f$ are finished, $e$ starts at $12$, and $e\to a$ starts $a$ ($13$). The edge $a\to b$ goes back to the running $b$. So $a$ finishes at $14$, $e$ at $15$, $b$ at $16$.

| vertex | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ | $h$ |
|---|---|---|---|---|---|---|---|---|
| $d/f$ | 13/14 | 11/16 | 1/10 | 8/9 | 12/15 | 3/4 | 2/7 | 5/6 |

4. *Transpose.* $G^{\mathsf T}$ has the edges $b\to a$, $c\to b$, $e\to b$, $f\to b$, $d\to c$, $g\to c$, $c\to d$, $h\to d$, $a\to e$, $f\to e$, $g\to f$, $f\to g$, $h\to g$, $h\to h$.

5. *Second search* in $G^{\mathsf T}$, starting vertices by decreasing $f$: $b\,(16)$, $e\,(15)$, $a\,(14)$, $c\,(10)$, $d\,(9)$, $g\,(7)$, $h\,(6)$, $f\,(4)$.

    a. Start at $b$: $b\to a$, then $a\to e$; $e\to b$ is seen. Tree $\{b,a,e\}$.

    b. Next unvisited is $c$: $c\to b$ is visited, $c\to d$ is new; $d\to c$ is seen. Tree $\{c,d\}$.

    c. Next unvisited is $g$: $g\to c$ is visited, $g\to f$ is new, $f\to b,e$ are visited, $f\to g$ is seen. Tree $\{g,f\}$.

    d. Next unvisited is $h$: its edges lead to $g$, $d$ (visited) and itself. Tree $\{h\}$.

6. So the SCCs are $\{a,b,e\}$, $\{c,d\}$, $\{f,g\}$, $\{h\}$.

7. *Component graph.* The edges between components are $b\to c$ and $b\to f$ from $\{a,b,e\}$, $c\to g$ from $\{c,d\}$, $d\to h$ and $g\to h$. So $G^{\mathrm{SCC}}$ has the edges $\{a,b,e\}\to\{c,d\}$, $\{a,b,e\}\to\{f,g\}$, $\{c,d\}\to\{f,g\}$, $\{c,d\}\to\{h\}$, $\{f,g\}\to\{h\}$, a DAG. The components came out of the second search in the order $\{a,b,e\},\{c,d\},\{f,g\},\{h\}$, a topological order of it, as @thm-kosaraju states: $\mathrm{comp}=1,2,3,4$ in this order. The largest finishing time of each component, $16,10,7,6$, decreases along every edge.

:::
