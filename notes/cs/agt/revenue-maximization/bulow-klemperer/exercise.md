::: {.problem #prob-cs364ae-3-q27 origin="external" source="cs364ae-3-q27"}
Consider a single-item auction with $n$ bidders with valuations drawn i.i.d. from a regular distribution $F$. Prove that the expected revenue of the Vickrey auction (with no reserve) is at least $\frac{n-1}{n}$ times that of the optimal auction (with the same number $n$ of bidders).

[Hint: deduce this statement from the Bulow-Klemperer theorem. When one new bidder is added, how much can the maximum-possible expected revenue increase?]
:::

::: {.problem #prob-cs364ap-2-q9 origin="external" source="cs364ap-2-q9"}
This problem considers variations on the Bulow-Klemperer theorem (Lecture 6).

(a) Consider selling $k\ge1$ identical items (with at most one given to each bidder) to bidders with valuations drawn i.i.d. from $F$. Prove that for every $n\ge k$, the expected revenue of the Vickrey auction (with no reserve) with $n+k$ bidders is at least that of the Bayesian-optimal auction for $F$ with $n$ bidders.

(c) In the same setup as (a), assume that $n\ge2$ and consider the following alternative mechanism: pick one of the $n$ bidders uniformly at random, say with bid $r$, and run the Vickrey auction with reserve $r$ on the other $n-1$ bidders. Prove that the expected revenue of this auction is at least $(n-1)/2n$ times that of the Bayesian-optimal auction (with $n$ bidders).
:::
