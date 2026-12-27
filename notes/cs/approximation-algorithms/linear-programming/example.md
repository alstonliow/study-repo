<!-- Added 2026-12-09: examples after CLRS 3e (Section 29.2, shortest paths as a linear program) in our own words. -->

::: {#exm-lp-shortest-path .example name="Shortest path as a linear program" level="medium"}

*Problem:* The directed graph has vertices $s,a,b,t$ and edges $s\to a$ of weight $2$, $s\to b$ of weight $5$, $a\to b$ of weight $1$, $a\to t$ of weight $6$ and $b\to t$ of weight $2$. Write the shortest-path weight from $s$ to $t$ as a linear program (@def-linear-program), solve it, and explain why the objective is a maximum.

*Solution:*

1. Use one variable $d_v$ per vertex. The shortest-path weights satisfy $d_v\le d_u+w(u,v)$ for every edge $(u,v)$, and $d_s=0$. Here that gives five inequalities and one equality:
$$
d_a\le d_s+2,\quad d_b\le d_s+5,\quad d_b\le d_a+1,\quad d_t\le d_a+6,\quad d_t\le d_b+2,\quad d_s=0.
$$

2. The program is: maximise $d_t$ subject to these constraints. It has $|V|=4$ variables and $|E|+1=6$ constraints.

3. Solve by hand. With $d_s=0$ we get $d_a\le2$. Then $d_b\le\min(5,\ d_a+1)\le3$, and $d_t\le\min(d_a+6,\ d_b+2)\le\min(8,5)=5$.

4. All the bounds are reached by $d=(d_s,d_a,d_b,d_t)=(0,2,3,5)$: check $2\le2$, $3\le5$, $3\le3$, $5\le8$, $5\le5$. So the optimum is $d_t=5$, the weight of the path $s\to a\to b\to t$, which is $2+1+2=5$.

5. Why maximise? The constraints only give upper bounds on each $d_v$. If we minimised $d_t$, the choice $d_s=d_a=d_b=d_t=0$ would be feasible with value $0$, a useless answer. Maximising pushes every $d_v$ on the way up until some constraint stops it, and the stopping constraints form a path from $s$.

6. The same path proves optimality. Adding the three tight constraints on it, with multiplier $1$ each, gives
$$
d_a+d_b+d_t\le(d_s+2)+(d_a+1)+(d_b+2),
$$
and cancelling $d_a$ and $d_b$ leaves $d_t\le d_s+5=5$. This is a feasible dual solution of value $5$ in the sense of @def-dual-lp and @thm-weak-duality: the dual variables are $1$ on the edges of the shortest path and $0$ elsewhere.

:::
