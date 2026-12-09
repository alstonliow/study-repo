<!-- Added 2026-12-09: examples after CLRS 3e (Figure 8.4, bucket sort of ten numbers) in our own words. -->

::: {#exm-bucket-sort-ten .example name="Bucket sort of ten numbers" level="easy"}

*Problem:* Sort $A=[.78,.17,.39,.26,.72,.94,.21,.12,.23,.68]$ by @def-bucket-sort.

*Solution:*

1. *Distribute.* With $n=10$ the number $a$ goes to bucket $\lfloor10a\rfloor$, the digit after the decimal point. Reading $A$ from the left gives
   - $B_1$: $.17,\ .12$
   - $B_2$: $.26,\ .21,\ .23$
   - $B_3$: $.39$
   - $B_6$: $.68$
   - $B_7$: $.78,\ .72$
   - $B_9$: $.94$
   and $B_0,B_4,B_5,B_8$ stay empty. The ten numbers are all placed.

2. *Sort each bucket* with insertion sort: $B_1=[.12,.17]$, $B_2=[.21,.23,.26]$, $B_7=[.72,.78]$; the others are already sorted.

3. *Concatenate* $B_0,\dots,B_9$:
   $$[.12,.17,.21,.23,.26,.39,.68,.72,.78,.94].$$

4. *Cost.* The bucket sizes are $0,2,3,1,0,0,1,2,0,1$, so $\sum_in_i^2=4+9+1+1+4+1=20=2n$. This matches the expected value $n(2-\tfrac1n)=19$ of @thm-bucket-sort-expected closely; the insertion sorts did work proportional to $20$ in total, not to $n^2=100$.

:::
