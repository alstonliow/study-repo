::: {.problem #prob-cs364ae-2-q9 origin="external" source="cs364ae-2-q9"}
Use Myerson's Lemma to prove that the Vickrey auction is the unique single-item auction that is DSIC, always awards the good to the highest bidder, and charges losers $0$.
:::

::: {.problem #prob-cs364ae-2-q10 origin="external" source="cs364ae-2-q10"}
Use the "payment difference sandwich" in the proof of Myerson's Lemma to prove that if an allocation rule is not monotone, then it is not implementable.
:::

::: {.problem #prob-cs364ae-2-q11 origin="external" source="cs364ae-2-q11"}
We concluded the proof of Myerson's Lemma by giving a "proof by picture" that coupling a monotone and piecewise constant allocation rule $x$ with the payment formula
$$p_i(b_i,b_{-i})=\sum_{j=1}^{\ell}z_j\cdot[\text{jump in }x_i(\cdot,b_{-i})\text{ at }z_j],\tag{1}$$
where $z_1,\ldots,z_\ell$ are the breakpoints of the allocation function $x_i(\cdot,b_{-i})$ in the range $[0,b_i]$, yields a DSIC mechanism. Where does the proof-by-picture break down if the piecewise constant allocation rule $x$ is not monotone?
:::

::: {.problem #prob-cs364ae-2-q12 origin="external" source="cs364ae-2-q12"}
Give a purely algebraic proof that coupling a monotone and piecewise constant allocation rule $x$ with the payment rule (1) yields a DSIC mechanism.
:::
