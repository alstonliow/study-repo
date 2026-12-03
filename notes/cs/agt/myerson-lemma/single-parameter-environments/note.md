---
title: "Single-Parameter Environments"
sources: [cs364a-3]
requires: [cs/agt/auction-basics/single-item-auctions]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 3, in our own wording. -->

The Vickrey auction handles one item. Many selling problems have the same shape: each bidder has a single private number, its value for "getting what it wants", and the seller decides how much each bidder gets.

::: {#def-single-parameter-environment .definition name="Single-parameter environment"}

There are $n$ bidders. Bidder $i$ has a private valuation $v_i\ge 0$ *per unit of stuff*. A publicly known *feasible set* $X\subseteq\mathbb{R}^n_{\ge 0}$ lists the allocation vectors $(x_1,\dots,x_n)$ the seller may choose, where $x_i$ is the amount bidder $i$ receives. A *sealed-bid mechanism* collects bids $\mathbf b=(b_1,\dots,b_n)$ and chooses

$$
\mathbf x(\mathbf b)\in X\ \text{(allocation rule)},\qquad \mathbf p(\mathbf b)\in\mathbb{R}^n_{\ge 0}\ \text{(payment rule)}.
$$

The utility of bidder $i$ is $u_i(\mathbf b)=v_i\,x_i(\mathbf b)-p_i(\mathbf b)$. The *social surplus* of an allocation is $\sum_i v_ix_i$.

:::

::: {#exm-single-parameter-examples .example name="Examples of feasible sets"}

1. *Single item.* $X$ is the set of unit vectors $\mathbf e_i$ and $\mathbf 0$: at most one bidder wins.

2. *$k$ identical items, at most one per bidder.* $X=\{\mathbf x\in\{0,1\}^n:\sum_ix_i\le k\}$.

3. *Sponsored search.* Slot $j$ has a click-through rate $\alpha_j$. $X$ consists of the vectors that give the $n$ bidders distinct slots' rates (or $0$), see @sec-cs-agt-myerson-lemma-sponsored-search.

4. *Knapsack.* Bidder $i$ needs $c_i$ units of a resource with capacity $C$, and $X=\{\mathbf x\in\{0,1\}^n:\sum_ic_ix_i\le C\}$, see @sec-cs-agt-algorithmic-mechanism-design-knapsack-auctions.

:::

The central tool is a characterization of the allocation rules that can be turned into truthful mechanisms.

::: {#def-monotone-allocation .definition name="Monotone allocation rule, implementable"}

Fix a bidder $i$ and the bids $\mathbf b_{-i}$ of the others. The allocation rule $\mathbf x$ is *monotone* if $z\mapsto x_i(z,\mathbf b_{-i})$ is nondecreasing for every $i$ and $\mathbf b_{-i}$: bidding higher never reduces what you get.

The rule $\mathbf x$ is *implementable* if some payment rule $\mathbf p$ makes the mechanism $(\mathbf x,\mathbf p)$ DSIC (@def-dsic).

:::

::: {#exm-single-parameter-monotone .example name="Monotone and non-monotone rules"}

For a single item, "the highest bidder wins" is monotone: raising your bid can only turn a loss into a win. "The third-highest bidder wins" is not, since a bidder who wins with a middle bid loses by raising it. The second rule is not implementable by @thm-myerson-lemma; this is why a "third-price" auction cannot be truthful (see the exercises).

:::
