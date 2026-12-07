<!-- Own example, checked by an exact computation (source key cs70-20.5, in note.md). -->

::: {#exm-clt-dice .example name="Sum of a hundred dice"}
Roll $100$ fair dice and let $S$ be the total. One die has mean $\frac72$ and variance $\frac{35}{12}$ (@prp-standard-distributions-1), so $S$ has mean $350$ and standard deviation $\sqrt{100\cdot\frac{35}{12}}\approx17.08$. Then
$$\Pr(S\ge380)=\Pr\Bigl(\frac{S-350}{17.08}\ge1.757\Bigr)\approx1-\Phi(1.757)\approx0.039,$$
where $\Phi$ is the standard normal c.d.f. The exact value, from the distribution of $S$, is $0.0420$. Using $379.5$ in place of $380$ (a *continuity correction*, since $S$ takes integer values) gives $0.0421$.
:::
