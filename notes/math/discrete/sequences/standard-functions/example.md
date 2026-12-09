<!-- Added 2026-12-09: examples after CLRS 3e (Section 3.2, polynomial against exponential growth) in our own words. -->

::: {#exm-exponential-overtakes-polynomial .example name="When an exponential overtakes a power" level="easy"}

*Problem:* By @thm-growth-hierarchy, $1.1^n=\omega(n^3)$. From which $n$ on does $1.1^n$ stay above $n^3$?

*Solution:*

1. The limit only says "eventually", so we look at the ratio $t_n=n^3/1.1^n$ and find where it drops below $1$.

2. The ratio of consecutive terms is $t_{n+1}/t_n=\bigl(1+\frac1n\bigr)^3/1.1$. This is below $1$ exactly when $1+\frac1n<1.1^{1/3}\approx1.0323$, that is for $n\ge31$. So $t_n$ first grows (for $n\le31$) and only then decreases.

3. Checking values: $99^3=970\,299$ against $1.1^{99}\approx12\,528$, so $n^3$ is still much larger. At $n=100$ the values are $10^6$ and $\approx13\,781$.

4. Evaluating $n^3$ and $1.1^n$ for $n$ up to $500$ shows that the last $n$ with $n^3\ge1.1^n$ is $n=159$. So $1.1^n>n^3$ for every $n\ge160$ in that range, and by step 2 the ratio keeps decreasing afterwards.

5. The constants hide a long way: asymptotics describe the limit, while for $n\le159$ the cubic is the larger function. An algorithm with an $n^3$ cost can beat one with a $1.1^n$ cost for all inputs up to that size.

:::
