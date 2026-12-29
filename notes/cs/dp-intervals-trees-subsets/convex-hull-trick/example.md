<!-- Added 2026-12-28: a dynamic program and a Li Chao tree with our own numbers, computed by a script. -->

::: {#exm-convex-hull-trick-dp .example name="A dynamic program with a pointer" level="medium"}

*Problem:* Let $a=3,1,0,-1,-3,-3$, $x=0,1,2,4,5,6$ (positions $1,\dots,6$), $f(1)=10$ and $f(i)=\min_{j<i}\bigl(f(j)+a_jx_i\bigr)$. Compute $f$ with the stack and the pointer.

*Solution:*

1. The slopes $a_j$ never increase and the points $x_i$ never decrease, so both pointer conditions hold. Start: add the line $(3,10)$, written (slope, intercept). Positions in the stack start at $0$.

2. For each $i$, query at $x_i$, then add the line $(a_i,f(i))$. The test column shows (left side, right side) of the pop test; the top is popped when left $\le$ right.

| $i$ | $p$ | $f(i)$ | new line | test or rule | stack after |
|---|---|---|---|---|---|
| 2 | 0 | 13 | $(1,13)$ | none | $(3,10),(1,13)$ |
| 3 | 1 | 15 | $(0,15)$ | $(10,9)$ keep | $(3,10),(1,13),(0,15)$ |
| 4 | 1 | 15 | $(-1,15)$ | $(2,4)$ pop, $(10,12)$ pop | $(3,10),(-1,15)$ |
| 5 | 1 | 10 | $(-3,10)$ | $(0,30)$ pop | $(3,10),(-3,10)$ |
| 6 | 1 | $-8$ | $(-3,-8)$ | equal slope, pop | $(3,10),(-3,-8)$ |

3. For instance at $i=3$, $x=2$: the stack lines are worth $16$ and $15$, so the pointer moves to position $1$ and $f(3)=15$. At $i=4$, $x=4$: the three lines are worth $22,17,15$, but the pointer stands at $1$ and moves to $2$, giving $f(4)=15$.

4. So $f=10,13,15,15,10,-8$.

:::

::: {#exm-convex-hull-trick-li-chao .example name="Four lines in a Li Chao tree" level="easy"}

*Problem:* The query points are $0,1,\dots,7$. Insert $y=6$, $y=2x+1$, $y=14-2x$, $y=x+3$ in this order, then take the minimum at each point.

*Solution:* A node is named by its range of points.

1. $y=6$ is stored at $[0,7]$.

2. $y=2x+1$: at the middle $3$ it is $7>6$, so no swap. At the left end it is $1<6$: go left and store it at $[0,3]$.

3. $y=14-2x$: at $3$ it is $8>6$. At the left end it is $14>6$: go right and store it at $[4,7]$.

4. $y=x+3$: at $[0,7]$ it is $6$ at the middle, not below $6$; at $0$ it is $3<6$, go left. At $[0,3]$, middle $1$: it is $4$ against $3$, no swap; at $0$ it is $3$ against $1$, go right. It is stored at $[2,3]$.

| $x$ | values of the lines on the path | minimum |
|---|---|---|
| 0 | 6, 1 | 1 |
| 1 | 6, 3 | 3 |
| 2 | 6, 5, 5 | 5 |
| 3 | 6, 7, 6 | 6 |
| 4 | 6, 6 | 6 |
| 5 | 6, 4 | 4 |
| 6 | 6, 2 | 2 |
| 7 | 6, 0 | 0 |

:::
