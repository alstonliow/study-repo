<!-- Added 2026-12-09: examples after CLRS 3e (Sections 5.1-5.3, ranks of ten candidates) in our own words. -->

::: {#exm-hiring-counts .example name="Counting hires on ten candidates, and on all orders of three" level="easy"}

*Problem:* Ten candidates have ranks $1,\dots,10$ (rank $10$ is the best). Count the hires of Hire-assistant on the orders $\langle1,2,\dots,10\rangle$, $\langle10,9,\dots,1\rangle$ and $\langle5,2,1,8,4,7,10,9,3,6\rangle$. Then check @thm-expected-hires for $n=3$.

*Solution:*

1. *Increasing order.* Each candidate beats the previous maximum, so all $10$ are hired.

2. *Decreasing order.* Candidate $1$ (rank $10$) beats the dummy and nobody later beats rank $10$: one hire.

3. *Mixed order.* Running maximum: $5$ (hire), $2,1$ (no), $8$ (hire), $4,7$ (no), $10$ (hire), $9,3,6$ (no). Three hires, of the candidates with ranks $5$, $8$, $10$.

4. *All orders of three candidates.* The six orders and their number of hires are
   - $123$: $3$ hires
   - $132$: $2$ hires
   - $213$: $2$ hires
   - $231$: $2$ hires
   - $312$: $1$ hire
   - $321$: $1$ hire

   The average is $(3+2+2+2+1+1)/6=11/6$, and $H_3=1+\frac12+\frac13=\frac{11}{6}$.

5. The same agreement holds for larger $n$: averaging over all $n!$ orders gives $3/2,\ 11/6,\ 25/12,\ 137/60$ for $n=2,3,4,5$, which are $H_2,\dots,H_5$ (@thm-expected-hires).

:::
