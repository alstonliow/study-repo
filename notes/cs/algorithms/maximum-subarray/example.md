<!-- Added 2026-12-09: examples after CLRS 3e (Section 4.1, Figures 4.1 and 4.3, 17 days of stock prices) in our own words. -->

::: {#exm-maximum-subarray-prices .example name="Best buy and sell days for 17 prices" level="medium"}

*Problem:* The closing prices on days $0,\dots,16$ are $100,113,110,85,105,102,86,63,81,101,94,106,101,79,94,90,97$. Find the days to buy and sell for the largest profit, using @thm-maximum-subarray.

*Solution:*

1. *Changes.* Subtracting consecutive prices gives the array of changes for days $1,\dots,16$:
   $$A=[13,-3,-25,20,-3,-16,-23,18,20,-7,12,-5,-22,15,-4,7].$$

2. *Top split.* $lo=1$, $hi=16$, $mid=8$. The left half is $A[1..8]$ and the right half is $A[9..16]$.

3. *Crossing subarray at the top.* Scanning left from $mid=8$, the running sums of $A[i..8]$ are $18,-5,-21,-24,-4,-29,-32,-19$ for $i=8,\dots,1$; the largest is $18$ at $i=8$. Scanning right from $9$, the running sums of $A[9..j]$ are $20,13,25,20,-2,13,9,16$; the largest is $25$ at $j=11$. So the best crossing block is $A[8..11]$ with sum $18+25=43$.

4. *Best inside the halves.* Recursively the best block of the left half is $A[4..4]$ with sum $20$, and the best block of the right half is $A[9..11]$ with sum $25$. A direct check of all $136$ blocks confirms that no block exceeds $43$.

5. *Combine.* The largest of $20$, $25$ and $43$ is $43$, from $A[8..11]$. Buy after day $7$ (price $63$) and sell after day $11$ (price $106$): profit $106-63=43$ per share.

6. *Cost.* The recursion has $\lg16=4$ levels below the top, and each level does at most $16$ units of scanning in total: $T(16)=2T(8)+16$, in line with $\Theta(n\lg n)$.

:::

<!-- Added 2026-12-24 in our own words. -->

::: {#exm-maximum-subarray-negative .example name="All entries negative" level="easy"}

*Problem:* Find a maximum subarray of $A=[-5,-2,-7,-3]$ by @thm-maximum-subarray-scan.

*Solution:*

1. $E_1=-5$.

2. $E_2=-2+\max(-5,0)=-2$, $E_3=-7+\max(-2,0)=-7$, $E_4=-3+\max(-7,0)=-3$.

3. The answer is $\max(-5,-2,-7,-3)=-2$, attained by $A[2..2]$. A scan with $best$ starting at $0$ would report $0$, which no nonempty block attains.

:::
