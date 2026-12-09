<!-- Added 2026-12-09: examples after CLRS 3e (Section 17.4, expanding a table) in our own words. -->

::: {#exm-table-nine-inserts .example name="Nine insertions into a doubling table" level="medium"}

*Problem:* Start from the empty dynamic array of @def-dynamic-array, with capacity $0$. Insert nine items, charging $1$ per item written, so an insertion into a full array costs (number of items copied) $+1$. Tabulate the actual costs, compare with $O(k)$ as in @thm-dynamic-array-append, and verify the potential $\Phi=2n-m$, where $n$ is the number of items and $m$ the capacity.

*Solution:*

1. Insertion $1$: the capacity is $0=n$, so the array is full. It is replaced by one of capacity $1$, nothing is copied, and the item is written: cost $1$. Now $n=1$, $m=1$.

2. Insertion $2$: $n=m=1$. Capacity becomes $2$, one item is copied, one is written: cost $2$. Insertion $3$: $n=m=2$, capacity becomes $4$, cost $2+1=3$.

3. Insertion $4$: $n=3<4$, so no copying: cost $1$. Insertion $5$: $n=m=4$, capacity $8$, cost $4+1=5$. Insertions $6,7,8$ cost $1$ each.

4. Insertion $9$: $n=m=8$, capacity $16$, cost $8+1=9$. In general insertion $i$ costs $i$ when $i-1$ is a power of $2$ (the array is then full), and $1$ otherwise.

5. Total actual cost for $k=9$: $1+2+3+1+5+1+1+1+9=24$. The expensive insertions contribute $1+2+3+5+9=20$ (their costs $i$ at $i=1,2,3,5,9$) and the four others contribute $4$. The bound of the theorem is $k+\sum2^j<k+2k=27$.

6. Potential method. Take $\Phi=2n-m$, with $\Phi_0=0$ for the empty array. An insertion without expansion costs $1$ and changes $n$ by $1$, so $\hat c=1+2=3$. An insertion into a full array with $n=m$ items costs $n+1$ and leaves $n+1$ items in capacity $2m=2n$, so $\Phi$ goes from $2n-n=n$ to $2(n+1)-2n=2$, giving $\hat c=(n+1)+(2-n)=3$. The first insertion ($n=m=0$) costs $1$ and goes from $\Phi=0$ to $2-1=1$, so $\hat c=2$.

7. So each insertion has amortized cost at most $3$. For nine insertions the amortized total is $2+8\cdot3=26$, and $26=24+\bigl(\Phi(D_9)-\Phi_0\bigr)=24+(18-16)$, so the actual total $24$ is indeed below $26$.

| insertion $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| cost $c_i$ | 1 | 2 | 3 | 1 | 5 | 1 | 1 | 1 | 9 |
| capacity $m$ after | 1 | 2 | 4 | 4 | 8 | 8 | 8 | 8 | 16 |
| $\Phi=2n-m$ | 1 | 2 | 2 | 4 | 2 | 4 | 6 | 8 | 2 |

:::
