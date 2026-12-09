<!-- Added 2026-12-09: examples after CLRS 3e (Sections 17.1 to 17.3, stack with multipop) in our own words. -->

::: {#exm-stack-multipop .example name="A stack with multipop" level="easy"}

*Problem:* A stack supports `push(x)`, costing $1$, and `multipop(k)`, which removes the top $\min\{k,s\}$ items when the stack holds $s$ items and costs $\min\{k,s\}$. One `multipop` can cost $n$, so the naive bound for $n$ operations is $O(n^2)$. Show with each of the methods of this note that $n$ operations cost $O(n)$, and check the numbers on the sequence push, push, push, push, push, multipop(3), push, multipop(10).

*Solution:*

1. *Aggregate count.* Every item is popped at most once, and only after it was pushed. So the pops of all operations together cost at most the number of pushes, at most $n$, and the pushes cost at most $n$. The total is at most $2n$, an amortized cost of $2$ per operation.

2. *Accounting.* Charge $2$ for `push` and $0$ for `multipop`. The push pays $1$ for itself and stores $1$ as credit on the new item. Every item on the stack carries one credit, which pays for its removal in a later `multipop`. The credit is never negative, so the total charge $2\cdot(\text{pushes})\le2n$ bounds the actual cost, as in @def-accounting-method.

3. *Potential.* Take $\Phi(D)=s$, the number of items, so $\Phi\ge0=\Phi_0$. By @def-potential-method a push has $\hat c=1+(s+1)-s=2$. A `multipop` that removes $t=\min\{k,s\}$ items has $\hat c=t+(s-t)-s=0$. So the amortized costs are $2$ and $0$, as in step 2.

4. *The sequence.* The eight operations have these actual costs, stack sizes afterwards (the potential) and amortized costs:

   | operation | actual $c_i$ | $\Phi$ after | $\hat c_i=c_i+\Delta\Phi$ |
   |---|---|---|---|
   | push | 1 | 1 | $1+1=2$ |
   | push | 1 | 2 | 2 |
   | push | 1 | 3 | 2 |
   | push | 1 | 4 | 2 |
   | push | 1 | 5 | 2 |
   | multipop(3) | 3 | 2 | $3+(2-5)=0$ |
   | push | 1 | 3 | 2 |
   | multipop(10) | 3 | 0 | $3+(0-3)=0$ |

   The multipop(10) removes only $\min\{10,3\}=3$ items.

5. The actual total is $1+1+1+1+1+3+1+3=12$ and the amortized total is $2\cdot6=12$. They agree here because the stack ends empty, so $\Phi(D_8)-\Phi(D_0)=0$ in the telescoping sum of @thm-potential-method.

:::
