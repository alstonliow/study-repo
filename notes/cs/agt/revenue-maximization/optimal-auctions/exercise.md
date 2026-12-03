::: {.problem #prob-cs364ae-3-q23 origin="external" source="cs364ae-3-q23"}
Consider an auction with $k$ identical goods, with at most one given to each bidder. There are $n$ bidders whose valuations are i.i.d. draws from a regular distribution $F$. Describe the optimal auction in this case. Which of the following does the reserve price depend on: $k$, $n$, and/or $F$?
:::

::: {.problem #prob-cs364ae-3-q24 origin="external" source="cs364ae-3-q24"}
Repeat the previous exercise for sponsored search auctions, with $n$ bidders with valuations-per-click drawn i.i.d. from a regular distribution, and with $k\le n$ slots with $\alpha_1\ge\alpha_2\ge\cdots\ge\alpha_k$.
:::

::: {.problem #prob-cs364ae-3-q25 origin="external" source="cs364ae-3-q25"}
Consider an arbitrary single-parameter environment, with feasible set $X$. Suppose bidder $i$'s valuation is drawn from a regular distribution $F_i$, with strictly increasing virtual valuation function $\varphi_i$. The virtual surplus-maximizing allocation rule is $x(b)=\arg\max_{(x_1,\ldots,x_n)\in X}\sum_{i=1}^n\varphi_i(b_i)x_i$. Prove that this allocation rule is monotone.

[You should assume that ties are broken in a deterministic and consistent way, such as lexicographically.]
:::

::: {.problem #prob-cs364ae-3-q26 origin="external" source="cs364ae-3-q26"}
Consider a single-item auction where bidder $i$'s valuation is drawn from its own regular distribution $F_i$ (i.e., the $F_i$'s can be different).

(a) Give a formula for the winner's payment in an optimal auction, in terms of the bidders' virtual valuation functions.

(b) Show by example that, in an optimal auction, the highest bidder need not win, even if it has a positive virtual valuation. [Hint: two bidders with valuations from different uniform distributions suffices.]

(c) Give an intuitive explanation of why the property in (b) might be beneficial to the revenue of an auction.
:::
