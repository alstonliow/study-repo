<!-- Added 2026-12-21 in our own words (owner decision 2026-12-21: pseudocode and an example for every algorithm note). -->

::: {#exm-boyer-moore-majority-seven .example name="Majority vote on seven numbers" level="easy"}

*Problem:* Run @thm-boyer-moore-majority on $A=[4,1,1,4,1,2,1]$.

*Solution:*

1. $A[1]=4$: the counter is $0$, so $x=4$ and $c=1$.

2. $A[2]=1\ne4$: $c=0$. $A[3]=1$: the counter is $0$ again, so $x=1$ and $c=1$.

3. $A[4]=4\ne1$: $c=0$. $A[5]=1$: $x=1$, $c=1$. $A[6]=2\ne1$: $c=0$. $A[7]=1$: $x=1$, $c=1$.

4. The result is $x=1$. It occurs $4>7/2$ times, so it is the majority value. Each time $c$ dropped to $0$ the prefix read so far consisted of pairs of different values, which the proof discards.

:::
