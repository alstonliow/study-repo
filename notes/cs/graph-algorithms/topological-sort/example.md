<!-- Added 2026-12-09: examples after CLRS 3e (Figure 22.7) in our own words. -->

::: {#exm-topological-sort-dressing .example name="Getting dressed" level="easy"}

*Problem:* Nine garments must be put on in an order that respects these constraints (an edge $a\to b$ means $a$ comes before $b$): $\textit{undershorts}\to\textit{pants}$, $\textit{undershorts}\to\textit{shoes}$, $\textit{pants}\to\textit{belt}$, $\textit{pants}\to\textit{shoes}$, $\textit{belt}\to\textit{jacket}$, $\textit{shirt}\to\textit{belt}$, $\textit{shirt}\to\textit{tie}$, $\textit{tie}\to\textit{jacket}$, $\textit{socks}\to\textit{shoes}$; the watch is unconstrained. Find a valid order by Full-DFS (@thm-dfs-topological-sort).

*Solution:*

1. Run Full-DFS, with the outer loop trying shirt, watch, undershorts, socks in this order, and counting one step at every start and every finish. Take the lists $\operatorname{Adj}(\textit{shirt})=(\textit{tie},\textit{belt})$, $\operatorname{Adj}(\textit{undershorts})=(\textit{pants},\textit{shoes})$ and $\operatorname{Adj}(\textit{pants})=(\textit{belt},\textit{shoes})$.

2. Start at shirt ($1$). Its first edge leads to tie ($2$), whose edge leads to jacket ($3$). Jacket has no outgoing edge: it finishes at $4$. Tie finishes at $5$.

3. Back in shirt, the edge to belt starts belt ($6$). Its only edge goes to jacket, which is done, so belt finishes at $7$, and shirt at $8$.

4. The next start is watch ($9$), which finishes at $10$ at once.

5. Start at undershorts ($11$). It leads to pants ($12$). Pants leads to belt (done) and to shoes ($13$); shoes finishes at $14$, pants at $15$, and undershorts at $16$ (its edge to shoes finds shoes done).

6. The last start is socks ($17$); its edge to shoes finds it done, so socks finishes at $18$.

| vertex | finish |
|---|---|
| shirt | 8 |
| tie | 5 |
| jacket | 4 |
| belt | 7 |
| watch | 10 |
| undershorts | 16 |
| pants | 15 |
| shoes | 14 |
| socks | 18 |

7. List the vertices by decreasing finish time: socks, undershorts, pants, shoes, watch, shirt, belt, tie, jacket.

8. Check every edge goes forward in this list. Positions are socks $1$, undershorts $2$, pants $3$, shoes $4$, watch $5$, shirt $6$, belt $7$, tie $8$, jacket $9$. The edges go $2\to3$, $2\to4$, $3\to7$, $3\to4$, $7\to9$, $6\to7$, $6\to8$, $8\to9$, $1\to4$, each from a smaller to a larger position, as @thm-dfs-topological-sort promises.

9. The order is not unique: the watch, for instance, can go anywhere, and shirt may come before undershorts. A different start order of the outer loop gives another valid order.

:::
