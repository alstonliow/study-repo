<!-- Added 2026-12-09: examples after CLRS 3e (Figures 2.3 and 2.4 and the recursion tree of Section 2.3.2) in our own words. -->

::: {#exm-merge-eight-items .example name="One merge, and a full run on eight items" level="easy"}

*Problem:* (a) Merge the sorted lists $L=[2,4,5,7]$ and $R=[1,2,3,6]$ as in @def-merge-sort. (b) Run merge sort on $A=[5,2,4,7,1,3,2,6]$ and count the comparisons made by the merges.

*Solution:*

1. *(a) The merge.* Compare the heads, take the smaller (from $L$ on a tie), and repeat:
   - $2$ vs $1$: take $1$ from $R$.
   - $2$ vs $2$: tie, take $2$ from $L$.
   - $4$ vs $2$: take $2$ from $R$.
   - $4$ vs $3$: take $3$ from $R$.
   - $4$ vs $6$: take $4$ from $L$.
   - $5$ vs $6$: take $5$ from $L$.
   - $7$ vs $6$: take $6$ from $R$.
   - $R$ is empty, so $7$ is copied without comparison.

   The result is $[1,2,2,3,4,5,6,7]$ after $7$ comparisons, which is $|L|+|R|-1$.

2. *(b) Splitting.* The array splits into $[5,2,4,7]$ and $[1,3,2,6]$, then into $[5,2],[4,7],[1,3],[2,6]$, then into single items.

3. *Merging back, lowest level.* The pairs merge to $[2,5]$, $[4,7]$, $[1,3]$, $[2,6]$ with $1$ comparison each, $4$ in all.

4. *Middle level.* $[2,5]$ and $[4,7]$ merge to $[2,4,5,7]$: $2$ vs $4$, $5$ vs $4$, $5$ vs $7$, then $7$ is copied, so $3$ comparisons. $[1,3]$ and $[2,6]$ merge to $[1,2,3,6]$: $1$ vs $2$, $3$ vs $2$, $3$ vs $6$, then $6$ is copied, $3$ comparisons. Total $6$.

5. *Top level.* The merge of step 1 gives $[1,2,2,3,4,5,6,7]$ with $7$ comparisons.

6. *Count.* The comparisons are $4+6+7=17$. Each level has about $n=8$ items, so each level costs $\Theta(n)$, and there are $\log_28=3$ merging levels: this is the recursion tree $T(n)=2T(n/2)+\Theta(n)$ in numbers, giving $\Theta(n\log n)$ by @thm-merge-sort. The worst case for $n=8$ is $W(8)=2W(4)+7=17$, so this input is a worst case.

:::
