<!-- Added 2026-12-09: examples after CLRS 3e (Section 8.3, Figure 8.3, and the choice of digit size) in our own words. -->

::: {#exm-radix-three-digit .example name="Radix sort on seven three-digit numbers" level="easy"}

*Problem:* Sort $329,457,657,839,436,720,355$ by radix sort (@def-radix-sort) with decimal digits: stable counting sort on the last digit, then the middle digit, then the first.

*Solution:*

1. *Units digit.* The digits of the numbers in input order are $9,7,7,9,6,0,5$. Grouping by digit and keeping input order inside a group gives $720\,(0),355\,(5),436\,(6),457\,(7),657\,(7),329\,(9),839\,(9)$. The numbers $457,657$ and $329,839$ keep their input order.

2. *Tens digit.* In the new order $720,355,436,457,657,329,839$ the tens digits are $2,5,3,5,5,2,3$. Stable grouping gives digit $2$: $720,329$; digit $3$: $436,839$; digit $5$: $355,457,657$. The order is $720,329,436,839,355,457,657$.

3. *Hundreds digit.* The digits are $7,3,4,8,3,4,6$. Stable grouping gives $3$: $329,355$; $4$: $436,457$; $6$: $657$; $7$: $720$; $8$: $839$. The order is $329,355,436,457,657,720,839$, which is sorted.

4. *Why stability matters.* After the tens round, $329$ stands before $355$ only because the pass on the tens digit saw $2<5$. In the hundreds round both have digit $3$, and stability keeps this order. An unstable sort could swap them, and the result would not be sorted.

5. This is the correctness argument of @lem-tuple-sort: after the round for digit $d$, the numbers are sorted by the last digits up to $d$ (the suffix), and the invariant is preserved because ties on the new digit are decided by the earlier suffix order.

:::

::: {#exm-radix-digit-size .example name="Choosing the digit size" level="medium"}

*Problem:* Sort $n=2^{20}$ keys of $32$ bits with radix sort on digits of $r$ bits, each pass a counting sort with $2^r$ counters, costing $\Theta(n+2^r)$. Which $r\in\{8,11,16,20\}$ is best?

*Solution:*

1. A key has $d=\lceil32/r\rceil$ digits, so the cost is $d\,(n+2^r)$ up to a constant factor.

2. For $r=8$: $d=4$ and the cost is $4(2^{20}+2^8)=4194304+1024=4195328$ steps.

3. For $r=11$: $d=3$ (as $3\cdot11=33\ge32$), cost $3(2^{20}+2^{11})=3\cdot1050624=3151872$.

4. For $r=16$: $d=2$, cost $2(2^{20}+2^{16})=2\cdot1114112=2228224$.

5. For $r=20$: $d=2$ (as $2\cdot20=40\ge32$) but the counters now cost as much as the keys, $2(2^{20}+2^{20})=4194304$.

6. The best of the four is $r=16$. Smaller digits mean more passes, larger digits mean more counters than keys. Two passes need $r\ge16$, and among these $r=16$ has the fewest counters. The base $n$ of @thm-radix-sort is $r=20$ here. It also needs two passes and is $O(n)$, as the theorem says for $u=2^{32}=n^{1.6}$, but it costs almost twice as much as $r=16$.

:::
