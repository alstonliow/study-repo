<!-- Added 2026-12-09: examples after CLRS 3e (Section 35.4, random assignments for MAX-3-CNF) in our own words. -->

::: {#exm-max-3-sat-average .example name="Averaging over all assignments of a small formula" level="easy"}

*Problem:* Take the formula with $n=4$ variables and $m=6$ clauses
$$(x_1\lor x_2\lor x_3),\ (\bar x_1\lor x_2\lor x_4),\ (x_1\lor\bar x_2\lor\bar x_4),\ (\bar x_1\lor\bar x_3\lor x_4),\ (x_2\lor x_3\lor\bar x_4),\ (\bar x_1\lor\bar x_2\lor\bar x_3).$$
Compute the expected number of satisfied clauses under the uniformly random assignment of @thm-max-3-sat-random-assignment, by enumeration.

*Solution:*

1. Each clause has three different variables, so each fails for exactly $2^{4-3}=2$ of the $16$ assignments; it is satisfied by $14$ of them, a fraction $\tfrac78$.

2. Counting the satisfied clauses for each of the $16$ assignments gives: $7$ assignments satisfy $6$ clauses, $6$ satisfy $5$, and $3$ satisfy $4$.

3. The total is $7\cdot6+6\cdot5+3\cdot4=42+30+12=84$ and the average is
   $$\frac{84}{16}=\frac{21}4=5.25=\frac78\cdot6,$$
   in agreement with $\mathbb E[Y]=\tfrac78m$. Counted by clauses, the six clauses contribute $6\cdot14=84$ satisfied (clause, assignment) pairs, the same total.

4. The formula is satisfiable ($C^*=6$), and the ratio is $\tfrac6{21/4}=\tfrac87$ exactly, so the bound of the theorem is attained on this instance. Some assignments do worse than the average ($4$ clauses) and some do better, as the expectation must be between the extremes.

:::
