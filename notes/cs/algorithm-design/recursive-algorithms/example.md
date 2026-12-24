<!-- Added 2026-12-09: examples after CLRS 3e (Section 15.3, Figure 15.5 recursion tree, overlapping subproblems) in our own words. -->

::: {#exm-recursion-tree-overlap .example name="Overlapping subproblems in a recursive matrix chain" level="medium"}

*Problem:* A product of matrices $A_i\cdots A_j$ can be computed in different orders, for example $(A_1A_2)A_3$ or $A_1(A_2A_3)$. Multiplying a $p\times q$ matrix by a $q\times r$ matrix costs $pqr$ multiplications of numbers, so the orders have different costs. If the last product joins $A_i\cdots A_k$ and $A_{k+1}\cdots A_j$, both parts must be computed first. So the least cost $m(i,j)$ satisfies $m(i,i)=0$ and $m(i,j)=\min_{i\le k<j}\{m(i,k)+m(k+1,j)+\text{(cost of the last product)}\}$. Draw the calls made by a plain recursive evaluation of $m(1,4)$ and count how many times each subproblem is solved, then compare with remembering results.

*Solution:*

1. The call $m(1,4)$ tries $k=1,2,3$ and calls $m(1,k)$ and $m(k+1,4)$ for each: $m(1,1),m(2,4)$; then $m(1,2),m(3,4)$; then $m(1,3),m(4,4)$.

2. Expand the intervals of length $3$ and $2$ the same way:

   - $m(2,4)$ calls $m(2,2),m(3,4)$ and $m(2,3),m(4,4)$.
   - $m(1,3)$ calls $m(1,1),m(2,3)$ and $m(1,2),m(3,3)$.
   - Each interval of length $2$, such as $m(1,2)$, calls its two single matrices $m(1,1)$ and $m(2,2)$.

3. Count the calls by the interval solved:

   | interval | calls |
   |---|---|
   | $(1,4)$ | 1 |
   | $(1,3)$ | 1 |
   | $(2,4)$ | 1 |
   | $(1,2)$ | 2 |
   | $(2,3)$ | 2 |
   | $(3,4)$ | 2 |
   | $(1,1)$ | 4 |
   | $(2,2)$ | 5 |
   | $(3,3)$ | 5 |
   | $(4,4)$ | 4 |

   The total is $1+1+1+2+2+2+4+5+5+4=27$ calls, for only $10$ different subproblems.

4. The interval $(3,4)$ is reached once from $m(1,4)$ with $k=2$ and once from $m(2,4)$ with $k=2$. Its own work is therefore done twice, and so are $(1,2)$, from $m(1,4)$ with $k=2$ and from $m(1,3)$ with $k=2$, and $(2,3)$. This sharing makes the subproblem graph a DAG and not a tree.

5. With a memo, each of the $6$ intervals with $i<j$ is computed once, with at most $3$ splits, and every repeated call is answered by a lookup. For $5$ matrices the plain recursion makes $81$ calls, and for $n$ matrices the number of calls $T(n)$ obeys $T(n)\ge1+\sum_{k=1}^{n-1}\bigl(T(k)+T(n-k)\bigr)$, which gives $T(n)\ge2^{n-1}$ by induction: $T(1)\ge1$, and if $T(k)\ge2^{k-1}$ for $k<n$ then $T(n)\ge1+2\sum_{k=1}^{n-1}2^{k-1}=1+2(2^{n-1}-1)\ge2^{n-1}$.

:::
