::: {.problem #prob-cs364ae-5-q35 origin="external" source="cs364ae-5-q35"}
Consider single-item auctions with known bidder budgets. Give a DSIC auction (possibly randomized) that is guaranteed to achieve (in expectation) at least a $\frac1n$ fraction of the maximum-possible surplus $\sum_iv_ix_i$.
:::

::: {.problem #prob-cs364ae-5-q36 origin="external" source="cs364ae-5-q36"}
Continuing the previous exercise, prove that for every DSIC auction (possibly randomized), there is a valuation profile on which its expected surplus is $O(1/n)$ times the maximum possible. For partial credit, prove this for deterministic DSIC auctions only.
:::

::: {.problem #prob-cs364ae-5-q37 origin="external" source="cs364ae-5-q37"}
Consider a 0-1 single-parameter environment (as in Exercise 15) in which each bidder $i$ has a publicly known budget $B_i$. Consider the allocation rule $x$ that, given bids $b$, chooses the feasible outcome that maximizes the "truncated welfare" $\sum_{i=1}^n\min\{b_ix_i,B_i\}$. Argue that this rule is monotone (assuming consistent tie-breaking), and that the corresponding DSIC mechanism (given by Myerson's Lemma) never charges a bidder more than its budget.
:::

::: {.problem #prob-cs364ae-5-q38 origin="external" source="cs364ae-5-q38"}
Continuing the previous exercise, give a plausible argument why the mechanism in Exercise 37 might be a reasonable approach to single-item auctions when bidders have publicly known budgets.
:::

::: {.problem #prob-cs364ae-5-q39 origin="external" source="cs364ae-5-q39"}
Continuing the previous exercise, consider instead the setting of the clinching auction — a possibly large number $m$ of identical goods, and each bidder $i$ has a private valuation $v_i$ per good and a publicly known budget $B_i$. Give an argument why the mechanism in Exercise 37 might not be a reasonable approach for these multi-unit auctions. (Hint: what if for each $i$, $B_i/v_i$ is a modestly large number but still far smaller than $m$?)
:::

::: {.problem #prob-cs364ae-5-q40 origin="external" source="cs364ae-5-q40"}
Consider a multi-unit auction where bidders have private valuations per unit and private budgets. We can still try to run the clinching auction, by asking bidders to report their budgets and running the mechanism with the reported budgets and valuations. Prove that this mechanism is not DSIC.

[Hint: Dobzinski, Lavi, and Nisan (2008) offer the follow intuition: "If bidder A slightly delays reporting a demand decrease, bidder B will pay as a result a slightly higher price for his acquired items, which reduces his future demand. In turn, the fact that bidder B now has a lower demand implies that bidder A pays a lower price for future items..."]
:::

::: {.problem #prob-cs364ap-3-q16 origin="external" source="cs364ap-3-q16"}
In this problem we modify the multi-item auction setting of the clinching auction (Lecture 9) in two ways. First, we make the problem easier by assuming that bidders have no budgets. Along a different axis, we make the problem more general: rather than having a common value $v_i$ for every good that it gets, a bidder $i$ has a private marginal valuation $v_{ij}$ for its $j$th good, given that it already has $j-1$ goods. (Previously, $v_{ij}$ was independent of $j$.) Thus, if $i$ receives $k$ goods at a combined price of $p$, its utility is $\left(\sum_{j=1}^kv_{ij}\right)-p$. We assume throughout this problem that every bidder gets diminishing returns from goods: for every bidder $i$, $v_{i1}\ge v_{i2}\ge v_{i3}\ge\cdots\ge v_{im}$.

(a) The VCG mechanism has a fairly simple explicit description in this setting. What is it?

(b) Suppose we adapt the clinching auction from lecture to the present setting, by redefining bidder demand functions in the obvious way. That is, for a bidder $i$ that has already clinched $\ell$ goods, and a price $p$, we define $D_i(p)$ as $\max\{k-\ell,0\}$, where $k\le m$ is the largest value of $j$ with $v_{ij}>p$.

Prove that the allocation and payments of this clinching auction coincide with that of the VCG mechanism.
:::
