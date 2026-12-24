<!-- Added 2026-12-09: examples after CLRS 3e (Section 9.2, one run and the worst case of randomized selection) in our own words. -->

::: {#exm-rselect-sixth .example name="Finding the sixth smallest item" level="easy"}

*Problem:* Run `rselect` (@def-randomized-select) on $S=[2,8,7,1,3,5,6,4]$ for $i=6$, the sixth smallest item. Suppose the random pivots turn out to be $4$, then $8$, then $6$.

*Solution:*

1. *Call 1.* The pivot is $x=4$. Then $L=\{2,1,3\}$ and $G=\{8,7,5,6\}$ (in the order of the array), so $k=|L|+1=4$. Since $i=6>4$ recurse on $G$ with $i-k=2$.

2. *Call 2.* On $G=[8,7,5,6]$ the pivot is $8$. Then $L=\{7,5,6\}$ and $G=\emptyset$, so $k=4$. Since $2<4$ recurse on $L$ with the same $i=2$.

3. *Call 3.* On $L=[7,5,6]$ the pivot is $6$. Then $L=\{5\}$ and $k=2=i$, so return $6$.

4. *Check.* The sorted array is $1,2,3,4,5,6,7,8$, and the sixth item is $6$.

5. The sizes of the calls were $8,4,3$, and only one side was processed each time. If the pivot had always been a median, the sizes would be $8,4,2,1$ and the total work $8+4+2+1=15$, which is the geometric sum behind the linear time of @thm-randomized-select.

:::

::: {#exm-rselect-worst-case .example name="The worst case of selection" level="easy"}

*Problem:* Search for the smallest item ($i=1$) of $n=8$ distinct items. What happens if the random pivot is always the largest remaining item, and how likely is that?

*Solution:*

1. If the pivot is the largest of $m$ items, then $|L|=m-1$, $k=m$ and $i=1<m$, so the call recurses on $L$ with $m-1$ items.

2. The sizes of the calls are $8,7,6,\dots,1$, and each call partitions its items by $m-1$ comparisons. The total is $7+6+\dots+1=28=\binom82$, quadratic in $n$.

3. The probability: the pivot is the largest of $m$ items with probability $\frac1m$, so the probability of choosing the largest item in each of the calls of sizes $8,7,\dots,2$ is $\frac18\cdot\frac17\cdots\frac12=\frac1{8!}=\frac1{40320}$.

4. So the quadratic running time exists, but it is as unlikely as one specific order of the items. It is the expected time, $O(n)$ by @thm-randomized-select, that is guaranteed for every input, and no input is bad for the algorithm; only some random choices are.

:::
