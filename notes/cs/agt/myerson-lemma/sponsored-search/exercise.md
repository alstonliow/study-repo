::: {.problem #prob-cs364ae-1-q8 origin="external" source="cs364ae-1-q8"}
Recall the sponsored search setting, in which bidder $i$ has a valuation $v_i$ per click. There are $k$ slots with click-through-rates (CTRs) $\alpha_1\ge\alpha_2\ge\cdots\ge\alpha_k$. Recall that the social surplus of an assignment of bidders to slots is $\sum_{i=1}^n v_ix_i$, where $x_i$ equals the CTR of the slot to which $i$ is assigned (or $0$ if bidder $i$ is not assigned to any slot).

Prove that the social surplus is maximized by assigning the bidder with the $j$th highest valuation to the $j$th slot for $j=1,2,\ldots,k$.
:::

::: {.problem #prob-cs364ae-2-q13 origin="external" source="cs364ae-2-q13"}
Consider the following extension of the sponsored search setting discussed in lecture. Each bidder $i$ now has a publicly known quality $\beta_i$ (in addition to a private valuation $v_i$ per click). As usual, each slot $j$ has a CTR $\alpha_j$, and $\alpha_1\ge\alpha_2\cdots\ge\alpha_k$. We assume that if bidder $i$ is placed in slot $j$, its probability of a click is $\beta_i\alpha_j$ — thus, bidder $i$ derives value $v_i\beta_i\alpha_j$ from this outcome.

Describe the surplus-maximizing allocation rule in this generalized sponsored search setting. Argue that this rule is monotone. Give an explicit formula for the per-click payment of each bidder that extends this allocation rule to a DSIC mechanism.
:::

::: {.problem #prob-cs364ap-1-q3 origin="external" source="cs364ap-1-q3"}
Recall the sponsored search auction problem discussed in Lectures #2 and 3: there are $k$ slots, the $j$th slot has a known click-through rate (CTR) of $\alpha_j$ (nonincreasing in $j$), and the payoff of bidder $i$ in slot $j$ is $\alpha_j(v_i-p_j)$, where $v_i$ is the (private) value-per-click of the bidder and $p_j$ is the price charged per-click in that slot. For historical reasons, modern search engines do not use the truthful auction discussed in class. Instead, they use auctions derived from the Generalized Second-Price (GSP) auction, defined as follows:

(1) Rank advertisers by bid; assume without loss of generality that $b_1\ge b_2\ge\cdots\ge b_n$.

(2) For $i=1,2,\ldots,k$, assign the $i$th bidder to the $i$th slot.

(3) For $i=1,2,\ldots,k$, charge the $i$th bidder a price of $b_{i+1}$ per click.

(a) Prove that for every $k\ge2$ and sequence $\alpha_1\ge\cdots\ge\alpha_k>0$ of CTRs, there exist valuations for the bidders such that the GSP auction is not truthful.

(b) [Do not hand in.] Fix CTRs for slots and valuations-per-click for bidders. We can assume that $k=n$ by adding dummy slots with zero CTR (if $k<n$) or dummy bidders with zero valuation (if $k>n$). A bid vector $b$ is an equilibrium of GSP if no bidder can increase its payoff by changing its bid. Verify that this translates to the following conditions, assuming that $b_1\ge b_2\ge\cdots\ge b_n$: for every $i$ and higher slot $j<i$,
$$\alpha_i(v_i-b_{i+1})\ge\alpha_j(v_i-b_j);$$
and for every lower slot $j>i$,
$$\alpha_i(v_i-b_{i+1})\ge\alpha_j(v_i-b_{j+1}).$$
(Derive these by adopting $i$'s perspective and "targeting" the slot $j$.)

(c) [Do not hand in.] A bid vector $b$ with $b_1\ge\cdots\ge b_n$ is envy-free if for every bidder $i$ and higher slot $j<i$,
$$\alpha_i(v_i-b_{i+1})\ge\alpha_j(v_i-b_{j+1});$$
and for every lower slot $j>i$,
$$\alpha_i(v_i-b_{i+1})\ge\alpha_j(v_i-b_{j+1}).$$
Verify that an envy-free bid vector is necessarily an equilibrium. (The terminology "envy-free" stems from the following interpretation: write $p_j=b_{j+1}$ for the current price-per-click of slot $j$; then the above inequalities say: "each bidder $i$ is as happy getting its current slot at its current price as it would be getting any other slot and that slot's current price".)

(d) A bid vector is locally envy-free if the inequalities in (c) hold for adjacent slots (i.e., for every $i$ and $j=i-1,i+1$). Prove that, as long as the CTRs are strictly decreasing, a locally envy-free bid vector must in fact be envy-free.

[Hint: you might want to first prove that the bidders must be sorted in nonincreasing order of valuations.]

(e) Prove that, for every set of $\alpha_j$'s and $v_i$'s, there is an equilibrium of the GSP auction for which the outcome (i.e., the assignment of bidders to slots) and the prices paid precisely match those of the truthful auction discussed in class. If you want, you can assume that the CTRs are strictly decreasing.

[Hint: Recall that you know a closed-form solution for the payments made by the truthful auction. What bids would yield these payments in a GSP auction? Part (d) might be useful for proving that they form an equilibrium.]
:::
