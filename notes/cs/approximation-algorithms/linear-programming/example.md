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

<!-- 2026-12-29: the program is that of @exm-lp-duality-three-variables (after CLRS 3e, Chapter 29); the run is ours, checked by computation. -->

::: {#exm-linear-programming-simplex .example name="Two pivots with Bland's rule" level="medium"}

*Problem:* Maximise $3x_1+x_2+2x_3$ subject to $x\ge0$ and
$$
\begin{aligned}
x_1+x_2+3x_3&\le30,\\
2x_1+2x_2+5x_3&\le24,\\
4x_1+x_2+2x_3&\le36.
\end{aligned}
$$
Run the simplex method on the slack form with Bland's rule, and read off the dual solution.

*Solution:*

1. Start: the basic variables are the slacks, and $z=3x_1+x_2+2x_3$.
$$
\begin{aligned}
x_4&=30-x_1-x_2-3x_3\\
x_5&=24-2x_1-2x_2-5x_3\\
x_6&=36-4x_1-x_2-2x_3
\end{aligned}
$$

2. Pivot 1: $x_1$ enters (smallest index with a positive coefficient). The ratios for $x_4,x_5,x_6$ are $30,12,9$, so $x_6$ leaves. Solve its row for $x_1$ and substitute:
$$
\begin{aligned}
x_1&=9-\tfrac14x_2-\tfrac12x_3-\tfrac14x_6\\
x_4&=21-\tfrac34x_2-\tfrac52x_3+\tfrac14x_6\\
x_5&=6-\tfrac32x_2-4x_3+\tfrac12x_6\\
z&=27+\tfrac14x_2+\tfrac12x_3-\tfrac34x_6
\end{aligned}
$$

3. Pivot 2: $x_2$ enters. The ratios for $x_1,x_4,x_5$ are $36,28,4$, so $x_5$ leaves:
$$
\begin{aligned}
x_1&=8+\tfrac16x_3+\tfrac16x_5-\tfrac13x_6\\
x_2&=4-\tfrac83x_3-\tfrac23x_5+\tfrac13x_6\\
x_4&=18-\tfrac12x_3+\tfrac12x_5\\
z&=28-\tfrac16x_3-\tfrac16x_5-\tfrac23x_6
\end{aligned}
$$

4. No coefficient in $z$ is positive, so stop. The points visited are:

| after | basic | $(x_1,x_2,x_3)$ | $z$ |
|---|---|---|---|
| start | 4, 5, 6 | $(0,0,0)$ | 0 |
| pivot 1 | 1, 4, 5 | $(9,0,0)$ | 27 |
| pivot 2 | 1, 2, 4 | $(8,4,0)$ | 28 |

5. The optimum is $x=(8,4,0)$ with value $28$. The slacks $x_4,x_5,x_6$ have coefficients $0,-\frac16,-\frac23$ in $z$, so $y=(0,\frac16,\frac23)$.

6. Check the dual value: $30\cdot0+24\cdot\frac16+36\cdot\frac23=28$.

:::
