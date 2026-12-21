<!-- Added 2026-12-21 in our own words (owner decision 2026-12-21: pseudocode and an example for every algorithm note). -->

::: {#exm-array-techniques-rotate .example name="Rotating seven numbers by three" level="easy"}

*Problem:* Rotate $A=[1,2,3,4,5,6,7]$ right by $k=3$ places.

*Solution:*

1. Here $X=[1,2,3,4]$ and $Y=[5,6,7]$, and the goal is $YX=[5,6,7,1,2,3,4]$.

2. Reverse the whole array: $[7,6,5,4,3,2,1]$.

3. Reverse the first $k=3$ entries: $[5,6,7,4,3,2,1]$.

4. Reverse the remaining $n-k=4$ entries: $[5,6,7,1,2,3,4]$. This is $YX$, reached with $O(1)$ extra space.

:::
