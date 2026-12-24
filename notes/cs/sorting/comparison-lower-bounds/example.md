<!-- Added 2026-12-09: examples after CLRS 3e (Section 8.1, the bound $\lceil\log_2n!\rceil$ in numbers) in our own words. -->

::: {#exm-sorting-bound-numbers .example name="The sorting bound in numbers" level="easy"}

*Problem:* By @thm-comparison-sort-lower-bound, a decision tree that sorts $n$ distinct items has $n!$ leaves and height at least $\lceil\log_2n!\rceil$. Evaluate this bound for $n=4,5,6,10$, and compare it with the worst-case number of comparisons of merge sort (@def-merge-sort).

*Solution:*

1. By @lem-binary-tree-leaves a binary tree of height $h$ has at most $2^h$ leaves, so $2^h\ge n!$.

2. *Bounds.* For $n=4$: $4!=24$, and $2^4=16<24\le32=2^5$, so $h\ge5$. For $n=5$: $120$, and $2^6=64<120\le128=2^7$, so $h\ge7$. For $n=6$: $720$, and $2^9=512<720\le1024=2^{10}$, so $h\ge10$. For $n=10$: $3628800$, and $2^{21}=2097152<3628800\le4194304=2^{22}$, so $h\ge22$.

3. *Merge sort.* Merging lists of lengths $s$ and $t$ takes at most $s+t-1$ comparisons, since each comparison places one item and the last item is placed free. With $W(1)=0$ the worst case satisfies $W(n)=W(\lceil n/2\rceil)+W(\lfloor n/2\rfloor)+n-1$:
   $$\begin{aligned}
   W(2)&=1, & W(3)&=1+0+2=3, & W(4)&=1+1+3=5,\\
   W(5)&=3+1+4=8, & W(6)&=3+3+5=11, & &
   \end{aligned}$$
   and $W(10)=W(5)+W(5)+9=25$.

4. *Compare.*

   | $n$ | lower bound | merge sort |
   |---|---|---|
   | $4$ | $5$ | $5$ |
   | $5$ | $7$ | $8$ |
   | $6$ | $10$ | $11$ |
   | $10$ | $22$ | $25$ |

5. For $n=4$ merge sort is optimal. For the others it is within a few comparisons of the bound, which shows how tight the $\Omega(n\log n)$ bound is, not only that it is asymptotic. The bound $\lceil\log_2n!\rceil$ itself need not be reachable, because a tree of that height with all leaves used may not exist.

:::
