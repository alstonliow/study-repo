<!-- Added 2026-12-21 in our own words (owner decision 2026-12-21: pseudocode and an example for every algorithm note). -->

::: {#exm-two-pointers-container-six .example name="Container with most water, six lines" level="easy"}

*Problem:* Find the largest container for the heights $h=[2,7,3,6,5,4]$.

*Solution:*

1. $\ell=1,\ r=6$: the area is $5\cdot\min(2,4)=10$. The left line is shorter, so $\ell=2$.

2. $\ell=2,\ r=6$: $4\cdot\min(7,4)=16$. The right line is shorter, so $r=5$.

3. $\ell=2,\ r=5$: $3\cdot\min(7,5)=15$, so $r=4$. Then $2\cdot\min(7,6)=12$, so $r=3$. Then $1\cdot\min(7,3)=3$, so $r=2$ and the scan stops.

4. The largest area seen is $16$, between lines $2$ and $6$. It took $5$ steps instead of the $15$ pairs of a brute-force search.

:::
