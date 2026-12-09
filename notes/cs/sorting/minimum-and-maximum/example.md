<!-- Added 2026-12-09: examples after CLRS 3e (Section 9.1, simultaneous minimum and maximum) in our own words. -->

::: {#exm-min-max-seven .example name="Minimum and maximum of seven numbers" level="easy"}

*Problem:* Find the minimum and the maximum of $A=[5,9,2,7,4,8,1]$ with @prp-simultaneous-min-max and count the comparisons.

*Solution:*

1. $n=7$ is odd, so start with $m=M=5$ (no comparison).

2. *Pair $(9,2)$.* Compare $9$ with $2$ (1 comparison): $2$ is the smaller. Compare $2$ with $m=5$ (2): new minimum $m=2$. Compare $9$ with $M=5$ (3): new maximum $M=9$.

3. *Pair $(7,4)$.* $4<7$ (4). Compare $4$ with $m=2$ (5): no change. Compare $7$ with $M=9$ (6): no change.

4. *Pair $(8,1)$.* $1<8$ (7). Compare $1$ with $m=2$ (8): new minimum $m=1$. Compare $8$ with $M=9$ (9): no change.

5. The result is $m=1$, $M=9$ after $9=3\lfloor7/2\rfloor$ comparisons. Two separate scans would have used $2\cdot7-2=12$.

:::
