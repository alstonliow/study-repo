<!-- Added 2026-12-09: examples after CLRS 3e (Section 7.1, Figure 7.1; Section 7.4, expected comparisons) in our own words. -->

::: {#exm-partition-by-scan .example name="Partitioning by one scan" level="easy"}

*Problem:* Partition $A=[2,8,7,1,3,5,6,4]$ around its last item $x=4$ in place, in one left-to-right scan, as the partition step of @def-quicksort.

*Solution:*

1. Keep a boundary $b$: the items at indices $0,\dots,b$ are known to be at most $x$, the items at indices $b+1,\dots,j-1$ are known to be larger, and $j$ is the next item to inspect. Start with $b=-1$ and $j=0$. The pivot is set aside at the last index $7$.

2. $j=0$: $A[0]=2\le4$, so it joins the small items: swap $A[0]$ with itself, $b=0$. The array is unchanged.

3. $j=1$: $8>4$. It stays where it is. The same holds for $j=2$: $7>4$. The array is $[2,8,7,1,3,5,6,4]$ with the large items at indices $1,2$.

4. $j=3$: $1\le4$, so swap $A[3]$ with the first large item $A[b+1]=A[1]$ and set $b=1$: $[2,1,7,8,3,5,6,4]$.

5. $j=4$: $3\le4$, swap $A[4]$ with $A[b+1]=A[2]$ and set $b=2$: $[2,1,3,8,7,5,6,4]$.

6. $j=5$ and $j=6$: $5>4$ and $6>4$, nothing moves.

7. Finally swap the pivot with the first large item $A[b+1]=A[3]$: $[2,1,3,4,7,5,6,8]$. The pivot is at index $3$, all items before it are at most $4$, all after it are larger. Quicksort then continues on $[2,1,3]$ and $[7,5,6,8]$.

8. One scan, $n-1=7$ comparisons with the pivot, and at most one swap per item: $O(n)$ time and no extra array.

:::

::: {#exm-quicksort-expected-four .example name="Expected comparisons for four items" level="medium"}

*Problem:* Use the proof of @thm-randomized-quicksort to compute the expected number of comparisons made by randomized quicksort on $n=4$ distinct items, and compare with $2n\ln n$.

*Solution:*

1. Let $z_1<z_2<z_3<z_4$ be the items in sorted order. The items $z_i$ and $z_j$ with $i<j$ are compared exactly when the first pivot chosen among $z_i,\dots,z_j$ is $z_i$ or $z_j$. That has probability $\frac2{j-i+1}$, since each of the $j-i+1$ items is equally likely to be the first pivot there.

2. There are $3$ pairs with $j-i=1$, each with probability $\frac22=1$: neighbours are always compared. There are $2$ pairs with $j-i=2$, each with probability $\frac23$. There is $1$ pair with $j-i=3$, with probability $\frac24=\frac12$.

3. By linearity of expectation (@thm-linearity-of-expectation),
   $$E[X]=3\cdot1+2\cdot\frac23+1\cdot\frac12=3+\frac43+\frac12=\frac{29}6\approx4.83.$$

4. *Check by the recursion.* The expected number $E_n$ satisfies $E_n=(n-1)+\frac1n\sum_{k=0}^{n-1}(E_k+E_{n-1-k})$, since the pivot is compared with all $n-1$ others and each rank $k$ is equally likely. With $E_0=E_1=0$ and $E_2=1$: $E_3=2+\frac13\cdot2(0+0+1)=\frac83$ and $E_4=3+\frac14\cdot2\bigl(0+0+1+\frac83\bigr)=3+\frac{11}6=\frac{29}6$. Both ways give $\frac{29}6$.

5. The bound $2n\ln n=8\ln4\approx11.09$ is far above the exact value $4.83$ for such a small $n$, because the harmonic sum was bounded loosely; but both grow like $n\ln n$.

:::
