<!-- Added 2026-12-21 in our own words (owner decision 2026-12-21: pseudocode and an example for every algorithm note). -->

::: {#exm-smallest-missing-positive-six .example name="Smallest missing positive of six numbers" level="easy"}

*Problem:* Find the smallest missing positive integer of $A=[2,5,1,-3,4,7]$ by @prp-array-techniques-missing.

*Solution:*

1. $n=6$. At $i=1$: $A[1]=2$ and $A[2]=5\ne2$, so swap them: $[5,2,1,-3,4,7]$. Now $A[1]=5$ and $A[5]=4\ne5$: swap, giving $[4,2,1,-3,5,7]$. Then $A[1]=4$ and $A[4]=-3\ne4$: swap, giving $[-3,2,1,4,5,7]$. The value $-3$ is out of range, so the loop at $i=1$ stops.

2. At $i=2$, $A[2]=2$ is already in place. At $i=3$, $A[3]=1$ and $A[1]=-3\ne1$: swap, giving $[1,2,-3,4,5,7]$; now $A[3]=-3$ stops the loop. Positions $4$ and $5$ are in place, and $A[6]=7>n$ is skipped. In all, $4$ swaps were made.

3. Scan: $A[1]=1$, $A[2]=2$, but $A[3]=-3\ne3$. The smallest missing positive integer is $3$.

:::
