<!-- Added 2026-12-09: examples after CLRS 3e (Figures 26.1, 26.4 and 26.5) in our own words. -->

::: {#exm-flow-network-six-vertices .example name="Checking a flow, a cut and the residual network" level="medium"}

*Problem:* The flow network has the vertices $s,v_1,v_2,v_3,v_4,t$ and the capacities $c(s,v_1)=16$, $c(s,v_2)=13$, $c(v_1,v_3)=12$, $c(v_2,v_1)=4$, $c(v_3,v_2)=9$, $c(v_2,v_4)=14$, $c(v_4,v_3)=7$, $c(v_3,t)=20$, $c(v_4,t)=4$ (all other capacities are $0$). Let $f$ send $11$ on $s\to v_1$, $8$ on $s\to v_2$, $12$ on $v_1\to v_3$, $1$ on $v_2\to v_1$, $4$ on $v_3\to v_2$, $11$ on $v_2\to v_4$, $7$ on $v_4\to v_3$, $15$ on $v_3\to t$, $4$ on $v_4\to t$. (a) Check that $f$ is a flow and find $|f|$ (@def-flow-network). (b) Compute the flow and capacity of the cuts $S=\{s,v_1,v_2\}$ and $S'=\{s,v_1,v_2,v_4\}$ (@def-st-cut). (c) Find the residual network and an augmenting path (@def-residual-network).

*Solution:*

1. *Capacity.* Every flow is at most the capacity of its edge: for instance $12\le12$ on $v_1\to v_3$, $4\le4$ on $v_4\to t$, $11\le14$ on $v_2\to v_4$.

2. *Conservation* at each inner vertex (what enters equals what leaves).

    a. $v_1$: in $11+1=12$, out $12$.

    b. $v_2$: in $8+4=12$, out $1+11=12$.

    c. $v_3$: in $12+7=19$, out $4+15=19$.

    d. $v_4$: in $11$, out $7+4=11$.

3. *Value.* $|f|=f(s,v_1)+f(s,v_2)=11+8=19$, which equals the flow into $t$, $15+4=19$.

4. *Cut* $S=\{s,v_1,v_2\}$, $T=\{v_3,v_4,t\}$. The edges from $S$ to $T$ are $v_1\to v_3$ and $v_2\to v_4$, and $v_3\to v_2$ goes backwards. So $c(S,T)=12+14=26$, and by skew symmetry $f(v_2,v_3)=-4$ so
$$f(S,T)=f(v_1,v_3)+f(v_2,v_3)+f(v_2,v_4)=12-4+11=19=|f|,$$
as @lem-flow-across-cut says; and $19\le26$.

5. *Cut* $S'=\{s,v_1,v_2,v_4\}$, $T'=\{v_3,t\}$. Forward edges: $v_1\to v_3$ ($12$), $v_4\to v_3$ ($7$), $v_4\to t$ ($4$), so $c(S',T')=23$. The net flow is $12+7+4-4=19$ again (the $4$ units on $v_3\to v_2$ come back).

6. *Residual network.* $c_f(u,v)=c(u,v)-f(u,v)$ keeps only positive values: $s\to v_1$: $5$; $v_1\to s$: $11$; $s\to v_2$: $5$; $v_2\to s$: $8$; $v_3\to v_1$: $12$; $v_1\to v_2$: $0-(-1)=1$; $v_2\to v_1$: $4-1=3$; $v_2\to v_3$: $0-(-4)=4$; $v_3\to v_2$: $9-4=5$; $v_2\to v_4$: $3$; $v_4\to v_2$: $11$; $v_3\to v_4$: $7$; $v_3\to t$: $5$; $t\to v_3$: $15$; $t\to v_4$: $4$. The edges $v_1\to v_3$, $v_4\to v_3$ and $v_4\to t$ are saturated and do not appear forwards.

7. *Augmenting path.* $s\to v_2\to v_3\to t$ has residual capacities $5,4,5$, so $c_f(p)=4$. The middle edge is a *cancellation*: it uses the residual edge $v_2\to v_3$, which exists only because $v_3\to v_2$ carries $4$ units. Pushing $4$ units gives $|f|=23$ (continued in @exm-ford-fulkerson-cancellation).

:::
