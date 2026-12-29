<!-- Added 2026-12-09: examples after CLRS 3e (Figures 26.4 and 26.6) in our own words. -->

::: {#exm-ford-fulkerson-six-vertices .example name="Ford–Fulkerson from the zero flow" level="medium"}

*Problem:* The flow network has the vertices $s,v_1,v_2,v_3,v_4,t$ and the capacities $c(s,v_1)=16$, $c(s,v_2)=13$, $c(v_1,v_3)=12$, $c(v_2,v_1)=4$, $c(v_3,v_2)=9$, $c(v_2,v_4)=14$, $c(v_4,v_3)=7$, $c(v_3,t)=20$, $c(v_4,t)=4$. Run Edmonds–Karp (@def-ford-fulkerson): BFS from $s$ looks at neighbours in the order $s,v_1,v_2,v_3,v_4,t$ and keeps the first predecessor found. Give the residual capacities after every augmentation and certify the result by a cut.

*Solution:*

1. Start with $f=0$, so $G_f=G$.

2. *Path* $s,v_1,v_3,t$: residual capacities $16,12,20$, so $c_f(p)=12$. After pushing, $|f|=12$; $v_1\to v_3$ is saturated, $s\to v_1$ has $4$ left, $v_3\to t$ has $8$ left.

3. *Path* $s,v_2,v_4,t$: capacities $13,14,4$, so $c_f(p)=4$. Now $|f|=16$; $v_4\to t$ is saturated.

4. *Path* $s,v_2,v_4,v_3,t$: capacities $13-4=9$, $14-4=10$, $7$, $20-12=8$, so $c_f(p)=7$. Now $|f|=23$; $v_4\to v_3$ is saturated, $v_2\to v_4$ carries $11$, and $v_3\to t$ carries $19$.

5. *Termination.* Look for a path in $G_f$. From $s$: $s\to v_1$ (residual $4$), $s\to v_2$ (residual $13-11=2$). From $v_1$: $v_1\to v_3$ is saturated, $v_1\to s$ is useless. From $v_2$: $v_2\to v_4$ ($14-11=3$) and $v_2\to v_1$ ($4$); also $v_1\to v_2$ is not residual. From $v_4$: $v_4\to v_3$ and $v_4\to t$ are saturated. So the reachable set is $S=\{s,v_1,v_2,v_4\}$ and $t\notin S$: no augmenting path.

6. *Residual capacities* after each augmentation. Each row is a pair $u\to v$; column $k$ is after augmentation $k$ (column $0$ is $G$ itself).

| pair | 0 | 1 | 2 | 3 |
|:--|--:|--:|--:|--:|
| $s\to v_1$ / back | 16 / 0 | 4 / 12 | 4 / 12 | 4 / 12 |
| $s\to v_2$ / back | 13 / 0 | 13 / 0 | 9 / 4 | 2 / 11 |
| $v_1\to v_3$ / back | 12 / 0 | 0 / 12 | 0 / 12 | 0 / 12 |
| $v_2\to v_1$ / back | 4 / 0 | 4 / 0 | 4 / 0 | 4 / 0 |
| $v_3\to v_2$ / back | 9 / 0 | 9 / 0 | 9 / 0 | 9 / 0 |
| $v_2\to v_4$ / back | 14 / 0 | 14 / 0 | 10 / 4 | 3 / 11 |
| $v_4\to v_3$ / back | 7 / 0 | 7 / 0 | 7 / 0 | 0 / 7 |
| $v_3\to t$ / back | 20 / 0 | 8 / 12 | 8 / 12 | 1 / 19 |
| $v_4\to t$ / back | 4 / 0 | 4 / 0 | 0 / 4 | 0 / 4 |

7. *Certificate.* The edges leaving $S$ are $v_1\to v_3$ ($12$), $v_4\to v_3$ ($7$), $v_4\to t$ ($4$), all saturated, and nothing flows back into $S$ ($v_3\to v_2$ is unused). So $c(S,T)=12+7+4=23=|f|$, and the flow is maximum by @thm-max-flow-min-cut (this is the cut of @prp-min-cut-from-residual).

8. All capacities and flows are integers and so is every augmentation ($12,4,7$), as @cor-integral-flow requires.

:::

::: {#exm-ford-fulkerson-cancellation .example name="Cancelling flow" level="hard"}

*Problem:* On the same network (@exm-ford-fulkerson-six-vertices), start from the flow $f$ of @exm-flow-network-six-vertices, which has value $19$ and sends $4$ units along $v_3\to v_2$. Augment along $s,v_2,v_3,t$ and decide whether the result is maximum.

*Solution:*

1. In $G_f$ the edge $v_2\to v_3$ has capacity $c(v_2,v_3)-f(v_2,v_3)=0-(-4)=4$: it is the reverse of the used edge $v_3\to v_2$. The path $s\to v_2\to v_3\to t$ has residual capacities $13-8=5$, $4$, $20-15=5$, so $c_f(p)=4$.

2. Push $4$ units: $f(s,v_2)=12$, $f(v_3,t)=19$, and $f(v_3,v_2)$ drops from $4$ to $0$ (the update $f(v_2,v_3)\gets-4+4=0$). The flow on $v_3\to v_2$ is cancelled rather than added to.

3. The new value is $19+4=23$. Conservation still holds: at $v_2$ the inflow is $12$ and the outflow $1+11=12$; at $v_3$ the inflow is $12+7=19$ and the outflow $19$.

4. The cut $S=\{s,v_1,v_2,v_4\}$ again has capacity $12+7+4=23$, so $|f|=23$ is maximum; it is the same value as from the zero flow, though the flow itself differs (it uses $v_2\to v_1$ with $1$ unit and $s\to v_1$ with $11$ units).

5. Without the reverse edge $v_2\to v_3$ in $G_f$, every route from $s$ towards $t$ would end at a saturated edge, and the flow of value $19$ would look maximum although it is not. Cancelling flow is what lets the method undo a bad earlier choice.

:::
