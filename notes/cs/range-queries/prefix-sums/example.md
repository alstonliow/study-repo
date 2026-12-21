<!-- Added 2026-12-21 in our own words (owner decision 2026-12-21: pseudocode and an example for every algorithm note). -->

::: {#exm-prefix-sums-count-five .example name="Subarrays with sum five" level="easy"}

*Problem:* Count the subarrays of $A=[3,-1,4,1,5,-2]$ whose sum is $t=5$, by @prp-prefix-sums-count.

*Solution:*

1. Start with $cnt=\{0\mapsto1\}$ and $s=0$. The running sums are $S_1,\dots,S_6=3,2,6,7,12,10$.

2. $j=1,2,3$: $S_j-5=-2,-3,1$ are not in the table, so the answer stays $0$; the table gains $3,2,6$.

3. $j=4$: $S_4=7$ and $7-5=2=S_2$ is in the table once, so one subarray ends here, $A[3..4]=4+1$. Add $7$.

4. $j=5$: $S_5=12$ and $12-5=7=S_4$ is in the table, so $A[5..5]=5$ counts. Add $12$.

5. $j=6$: $S_6=10$ and $10-5=5$ is not in the table. The answer is $2$, using one pass and no sliding window, although $A$ has negative entries.

:::
