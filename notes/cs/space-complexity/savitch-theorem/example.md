<!-- Added 2026-12-09: own examples of the midpoint recursion, in the style of Sipser 3e Chapter 8 (no matching book Example). -->

::: {#exm-canyield-trace .example name="CANYIELD traced on a path graph" level="medium"}

*Problem:* The recursion of @thm-savitch works on any graph of configurations. Run it on the directed graph with nodes $1,2,3,4$ and edges $1\to2$, $2\to3$, $3\to4$, asking whether $1$ reaches $4$ in at most $4$ steps, and whether $1$ reaches $4$ in at most $2$ steps.

*Solution:*

1. *Notation.* $\mathrm{CY}(a,b,t)$ asks for a walk from $a$ to $b$ of length at most $t$. At $t=1$ it is true iff $a=b$ or $a\to b$.

2. *$\mathrm{CY}(1,4,4)$.* Try the midpoints $m=1,2,3,4$ in order, each needing $\mathrm{CY}(1,m,2)$ and $\mathrm{CY}(m,4,2)$.

3. *Midpoint $m=1$.* $\mathrm{CY}(1,1,2)$ is true. $\mathrm{CY}(1,4,2)$ is false, see step 6. So $m=1$ fails.

4. *Midpoint $m=2$.* $\mathrm{CY}(1,2,2)$: with midpoint $1$, $\mathrm{CY}(1,1,1)$ is true ($a=b$) and $\mathrm{CY}(1,2,1)$ is true ($1\to2$). So it is true. $\mathrm{CY}(2,4,2)$: with midpoint $3$, $\mathrm{CY}(2,3,1)$ and $\mathrm{CY}(3,4,1)$ are true. So it is true. Both halves hold, and the answer is true.

5. *Stack.* The deepest chain of pending calls is $\mathrm{CY}(1,4,4)$, $\mathrm{CY}(2,4,2)$, $\mathrm{CY}(2,3,1)$, with $t=4,2,1$. Its depth is $\log_24+1$. After $\mathrm{CY}(1,2,2)$ returns, its frame is reused by $\mathrm{CY}(2,4,2)$.

6. *$\mathrm{CY}(1,4,2)$.* A midpoint $m$ needs $\mathrm{CY}(1,m,1)$ and $\mathrm{CY}(m,4,1)$. For $m=1$: $1\to4$ is not an edge. For $m=2$: $2\to4$ is not an edge. For $m=3$: $1\to3$ is not. For $m=4$: $1\to4$ is not. All fail, so it is false: the shortest path has length $3$.

:::

::: {#exm-savitch-space-count .example name="Counting the space in Savitch's bound" level="easy"}

*Problem:* An NTM decides $A$ using at most $n^3$ cells. Give the space of the deterministic simulation of @thm-savitch, counting the stack.

*Solution:*

1. *Configurations.* A configuration has $O(n^3)$ symbols, so at most $2^{dn^3}$ configurations exist for some constant $d$; set $t=2^{dn^3}$ as the initial step bound.

2. *Depth.* Each call halves $t$, so the depth is $\log_2 t=dn^3=O(n^3)$.

3. *Frame size.* A frame holds $c_1,c_2,c_m$ and a counter for $t$, each of $O(n^3)$ bits, so $O(n^3)$ per frame.

4. *Product.* The total is $O(n^3)\cdot O(n^3)=O(n^6)=O((n^3)^2)$, as $s(n)^2$ predicts. A machine using $n^3$ space deterministically uses at most $n^6$; for $\mathrm{NPSPACE}$ the exponent only doubles, and the union over $k$ stays $\mathrm{PSPACE}$.

:::
