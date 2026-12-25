<!-- Added 2026-12-25: our own numbers on the tree of @exm-lowest-common-ancestor-1. -->

::: {#exm-lowest-common-ancestor-weighted .example name="Jump table and largest edge" level="easy"}

*Problem:* Take the tree of @exm-lowest-common-ancestor-1 and give the edge from $v=2,\dots,10$ to its parent the weight $w(v)=4,10,2,6,1,9,3,5,8$. Fill $A$ and $M$, then find $\operatorname{lca}(10,9)$ and the largest weight on the path from $10$ to $9$.

*Solution:*

1. Here $K=5$. The columns $k=3,4$ of $A$ are all $1$, and those of $M$ equal the column $k=2$.

| $v$ | $d$ | $A[v][0]$ | $A[v][1]$ | $A[v][2]$ | $M[v][0]$ | $M[v][1]$ | $M[v][2]$ |
|----|----|-----------|-----------|-----------|-----------|-----------|-----------|
| 1 | 0 | 1 | 1 | 1 | $-\infty$ | $-\infty$ | $-\infty$ |
| 2 | 1 | 1 | 1 | 1 | 4 | 4 | 4 |
| 3 | 1 | 1 | 1 | 1 | 10 | 10 | 10 |
| 4 | 2 | 2 | 1 | 1 | 2 | 4 | 4 |
| 5 | 2 | 2 | 1 | 1 | 6 | 6 | 6 |
| 6 | 2 | 3 | 1 | 1 | 1 | 10 | 10 |
| 7 | 3 | 4 | 2 | 1 | 9 | 9 | 9 |
| 8 | 3 | 4 | 2 | 1 | 3 | 3 | 4 |
| 9 | 3 | 6 | 3 | 1 | 5 | 5 | 10 |
| 10 | 4 | 7 | 4 | 1 | 8 | 9 | 9 |

2. Start with $u=10$, $v=9$, $s=-\infty$. Since $d(10)-d(9)=1$, only $k=0$ jumps in the first loop: $s=M[10][0]=8$ and $u=7$.

3. Second loop. For $k=4,3,2$ the two ancestors are equal. For $k=1$, $A[7][1]=2\ne3=A[9][1]$: $s=\max(8,9,5)=9$, $u=2$, $v=3$. For $k=0$, $A[2][0]=A[3][0]=1$.

4. The lca is $p(2)=1$. The last line gives $\max(9,M[2][0],M[3][0])=\max(9,4,10)=10$. Without the two edges into the lca the answer would be $9$.

5. The path has $d(10)+d(9)-2d(1)=7$ edges and is $10,7,4,2,1,3,6,9$. Its vertex number $6$, with $a=4$ and $b=3$, is $a+b-6=1$ level above $9$, which is $6$.

:::

::: {#exm-lowest-common-ancestor-paths .example name="Paths through every vertex" level="medium"}

*Problem:* On the same tree, how many of the paths $(10,9)$, $(8,5)$, $(7,3)$, $(6,9)$ contain each vertex (@prp-tree-differences)?

*Solution:*

1. For each path add $1$ at both ends, subtract $1$ at $c$ and at $p(c)$ (no $p(c)$ when $c=1$). The table gives $D$ after each path.

| path | $c$ | $p(c)$ | $D$ at $1,2,\dots,10$ |
|------|---|------|-----------------------------|
| $(10,9)$ | 1 | none | $-1,0,0,0,0,0,0,0,1,1$ |
| $(8,5)$ | 2 | 1 | $-2,-1,0,0,1,0,0,1,1,1$ |
| $(7,3)$ | 1 | none | $-3,-1,1,0,1,0,1,1,1,1$ |
| $(6,9)$ | 6 | 3 | $-3,-1,0,0,1,0,1,1,2,1$ |

2. Now add each value into the parent, in the order $10,9,\dots,2$ (the reverse of the breadth-first order). The subtree sums are

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|-----|--|--|--|--|--|--|--|--|--|--|
| paths | 2 | 3 | 2 | 3 | 1 | 2 | 2 | 1 | 2 | 1 |

3. Check vertex $2$: it lies on $(10,9)$, $(8,5)$ and $(7,3)$, but not on $(6,9)$.

:::
