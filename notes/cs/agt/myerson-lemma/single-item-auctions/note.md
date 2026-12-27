---
title: "Single-Item Auctions: First and Second Price"
sources: [cs364a-2]
requires: [cs/agt/myerson-lemma/overview]
aliases: [cs/agt/auction-basics/single-item-auctions]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 2, in our own wording; proofs written out in steps. -->

## The sealed-bid auction

::: {#def-sealed-bid-auction .definition name="Sealed-bid single-item auction"}

There is one indivisible item and $n$ bidders. Bidder $i$ has a *private valuation* $v_i\ge 0$, the most it is willing to pay. Each bidder submits a *bid* $b_i\ge 0$ to the seller without seeing the others' bids. The seller then

1. chooses an *allocation rule*: the winner $x(\mathbf b)\in\{1,\dots,n\}$, written $x_i(\mathbf b)\in\{0,1\}$ for "$i$ wins";
2. chooses a *payment rule* $p_i(\mathbf b)\ge 0$ for each bidder.

A bidder has *quasi-linear utility*
$$
u_i(\mathbf b)=v_i\,x_i(\mathbf b)-p_i(\mathbf b).
$$
Bidders are assumed to maximize their own utility. Losers normally pay nothing, so $u_i=0$ for them.

:::

A bid is a strategy; the valuation is private information, so the bid need not equal it. The auction designer wants rules under which bidding the valuation is a safe choice.

::: {#def-dsic .definition name="Dominant strategy, DSIC"}

A bid $b_i$ is a *dominant strategy* for bidder $i$ if for every $\mathbf b_{-i}$ (the bids of the others) and every other bid $b_i'$,
$$
u_i(b_i,\mathbf b_{-i})\ \ge\ u_i(b_i',\mathbf b_{-i}).
$$
An auction is *dominant-strategy incentive compatible* (DSIC), or *truthful*, if for every valuation $v_i$ bidding $b_i=v_i$ is a dominant strategy and then $u_i\ge 0$ (a truthful bidder never loses money).

:::

DSIC is demanding but convenient: a bidder needs no belief about the other bidders, and the seller can predict the bids, so the outcome is easy to analyse.

## First price and second price

::: {#def-first-price-auction .definition name="First-price auction"}

The highest bidder wins and pays its own bid.

:::

The first-price auction is not DSIC. A bidder with value $10$ who bids $10$ gains $0$ even if it wins, so it should bid lower; but how much lower depends on how the others bid.

::: {#def-vickrey-auction .definition name="Second-price (Vickrey) auction"}

The highest bidder wins (ties broken in a fixed way, say by index) and pays the *second-highest* bid. Losers pay $0$.

:::

::: {#thm-vickrey-dsic .theorem name="The Vickrey auction is DSIC"}

In the second-price auction, bidding $b_i=v_i$ is a dominant strategy for every bidder, and a truthful bidder has utility at least $0$.

:::

::: {.proof}

Fix bidder $i$, its valuation $v_i$ and the bids of the others. Let $B=\max_{j\ne i}b_j$ be the highest competing bid.

1. Whatever $i$ bids, it wins exactly when $b_i>B$ (up to ties) and then pays $B$, independent of $b_i$. So its utility is $v_i-B$ if it wins and $0$ otherwise. The bid only decides whether it wins.

2. If $v_i>B$, the best outcome is to win, with utility $v_i-B>0$. Bidding $b_i=v_i$ wins. (Any bid above $B$ does as well against these bids of the others. But a bid $b_i\ne v_i$ is not optimal against all of them: take $B$ strictly between $b_i$ and $v_i$. So truth is the only dominant strategy.)

3. If $v_i<B$, winning would give utility $v_i-B<0$, so the best outcome is to lose, with utility $0$. Bidding $b_i=v_i$ loses.

4. If $v_i=B$ the utility is $0$ either way.

5. In every case truthful bidding gives the maximum utility over all bids, and that utility is $\max(v_i-B,0)\ge 0$.

:::

::: {#fig-single-item-auctions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm]
\draw[->] (0,0)--(11,0) node[right,lab] {$b_i$};
\draw[hl] (0,0)--(4,0);
\draw[emph] (4,0)--(10.5,0);
\draw[dashed,faint] (4,-0.5)--(4,0.9);
\node[tick] at (4,-0.9) {$B=4$};
\node[lab] at (2,0.5) {lose: $u_i=0$};
\node[lab] at (7.5,0.5) {win: $u_i=v_i-4$};
\end{tikzpicture}
\end{center}
```

Utility of bidder $i$ in the Vickrey auction against a highest competing bid $B=4$: the bid only decides which side of $B$ it is on, never the price.

:::

## What makes the auction good

::: {#thm-vickrey-awesome .theorem name="Three properties of the Vickrey auction"}

The Vickrey auction

1. is DSIC (@thm-vickrey-dsic);
2. is *surplus-maximizing*: if all bidders bid truthfully, the winner is the bidder with the highest valuation, so the *social surplus* $\sum_i v_ix_i$ is as large as possible;
3. can be run in time linear in $n$.

:::

Property 2 follows from the definition: under truthful bids the highest bid is the highest valuation. Because of property 1, truthful bids are what the bidders play, so the three properties hold together. A mechanism with such properties is called *awesome*; the rest of this part studies how far the same combination (incentives, surplus, computability) can be kept in harder settings.

::: {#rmk-single-item-auctions-ebay}

The English (ascending) auction run by eBay behaves like a second-price auction: the bidder with the highest proxy bid wins at the second-highest bid plus a small increment. Unlike the sealed-bid version, bidders may react to the others' behaviour during the auction; the sealed-bid version removes this.

:::
