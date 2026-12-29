<!-- Added 2026-12-28: two runs of 2-SAT with our own numbers, computed by a script. -->

::: {#exm-two-satisfiability-unsat .example name="An unsatisfiable system" level="easy"}

*Problem:* Is there an assignment with $x_0=x_1$, $x_1\ne x_2$ and $x_2=x_0$?

*Solution:*

1. The vertices are $0,\dots,5$ for $x_0,\lnot x_0,x_1,\lnot x_1,x_2,\lnot x_2$. The clauses, in this order, are $(\lnot x_0\lor x_1)$, $(x_0\lor\lnot x_1)$, $(x_1\lor x_2)$, $(\lnot x_1\lor\lnot x_2)$, $(\lnot x_2\lor x_0)$, $(x_2\lor\lnot x_0)$.

2. The clause $(a\lor b)$ appends first $b$ to the list of $a\oplus1$, then $a$ to the list of $b\oplus1$. This gives

| vertex | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| out-neighbours | $2,4$ | $3,5$ | $0,5$ | $1,4$ | $3,0$ | $2,1$ |

3. First search from vertex $0$, neighbours in list order. The finishing order is $4,3,1,5,2,0$.

4. The second search starts at $0$ in the transpose and reaches all six vertices. So every literal has $\mathrm{comp}=1$.

5. $\mathrm{comp}(x_0)=\mathrm{comp}(\lnot x_0)$: the system is unsatisfiable.

:::

::: {#exm-two-satisfiability-assign .example name="Reading off an assignment" level="easy"}

*Problem:* Solve $(x_0\lor x_1)\land(\lnot x_0\lor x_2)\land(\lnot x_2\lor x_3)\land(\lnot x_3)$.

*Solution:*

1. The vertex of $x_i$ is $2i$, of $\lnot x_i$ is $2i+1$. The last clause is $(\lnot x_3\lor\lnot x_3)$, which adds its edge twice. The other clauses add $1\to2$, $3\to0$, $0\to4$, $5\to1$, $4\to6$, $7\to5$.

2. First search: start vertices in increasing order, neighbours in the order the edges were added. The finishing order is $2,1,5,7,6,4,0,3$.

3. The second search takes starts in the reverse of that order, $3,0,4,6,7,5,1,2$. Each tree is a single vertex, so these get the numbers $1,\dots,8$.

| variable | $x_0$ | $x_1$ | $x_2$ | $x_3$ |
|---|---|---|---|---|
| $\mathrm{comp}(x_i)$ | $2$ | $8$ | $3$ | $4$ |
| $\mathrm{comp}(\lnot x_i)$ | $7$ | $1$ | $6$ | $5$ |
| value | false | true | false | false |

4. A literal is true when its component is the later one. Check: $x_1$ satisfies the first clause, $\lnot x_0$ the second, $\lnot x_2$ the third, $\lnot x_3$ the fourth.

:::
