---
title: "Spectrum Auctions: Ascending Auctions and Reverse Greedy"
sources: [cs364a-8]
requires: [cs/agt/vcg-and-combinatorial-auctions/combinatorial-auctions]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 8, in our own wording; proofs written out in steps. -->

Governments have raised hundreds of billions of dollars by auctioning wireless spectrum licenses. A license is the right to broadcast on a frequency range in a geographic area.

::: {#def-substitutes-complements .definition name="Substitutes and complements"}

For two items $A,B$ and a bidder with valuation $v$, the items are *substitutes* if $v(AB)\le v(A)+v(B)$ (diminishing returns) and *complements* if $v(AB)>v(A)+v(B)$ (synergy).

:::

Two licenses for the same area with equal frequency ranges are typically substitutes; adjacent geographic areas or frequency ranges are complements. With substitutes, selling the items separately can work well. If the valuations satisfy the stronger condition of *gross substitutes* (raising the prices of some items never lowers the demand for another item), welfare maximization is tractable and VCG's revenue anomalies disappear (not proved here); the inequality above is not enough for this. With complements, welfare maximization is hard and separate auctions are in trouble.

## Simultaneous ascending auctions

::: {#rmk-spectrum-rookie-mistakes}

*Rookie mistake 1: sequential auctions.* With two identical items sold in back-to-back Vickrey auctions, a high-value bidder may prefer to skip the first auction and win the second at a lower price, so bidding truthfully is not dominant and prices are unpredictable. In Switzerland (2000) two identical 28 MHz blocks sold for 121 and 134 million francs, and a larger 56 MHz block then sold for only 55 million.

*Rookie mistake 2: simultaneous sealed-bid auctions.* In New Zealand (1990) licenses were sold by simultaneous sealed-bid Vickrey auctions. Bidders who wanted one of many identical licenses had to guess where others would bid; some licenses had a single bidder and were given away (one sold for \$6 after a top bid of \$100,000), and revenue was \$36 million instead of the projected \$250 million.

:::

::: {#def-saa .definition name="Simultaneous ascending auction (SAA)"}

An SAA runs one ascending (English) auction per item, all at once. In each round every bidder may raise the bid on any items, subject to an *activity rule* that forces it to stay active from the start (the number of items it bids on may only fall as prices rise). Standing high bids are public. The auction ends in the first round with no new bid.

:::

The main advantage is *price discovery*: bidders learn how competitive each license is, can abandon items that are too expensive, grab bargains and rethink their packages, so miscoordination is much rarer. Bidders also need to determine valuations only for the bundles that matter. SAAs have two weaknesses.

::: {#exm-demand-reduction .example name="Demand reduction"}

Two identical items; bidder 1 values one item at $10$ and both at $20$, bidder 2 values one item (and both) at $8$. VCG gives both items to bidder 1 for $8$ (welfare $20$). In an SAA bidder 2 stays until both items cost $8$; bidder 1 fighting for both pays about $16$ and has utility $20-16=4$, while if it asks for only one item, each bidder gets one item at a price near $0$ and bidder 1's utility is close to $10$. The bidder shrinks its demand, and welfare and revenue fall below VCG's. This happens even for substitutes.

:::

::: {#exm-exposure-problem .example name="Exposure problem"}

Two different items. Bidder 1 wants only the pair and values it at $100$. Bidder 2 values either item at $75$ but wants only one. VCG gives both to bidder 1 for $75$. In an SAA bidder 2 stays until each item costs $75$, so bidder 1 can only win both by paying $150>100$. A bidder who needs a bundle is *exposed* to ending up with half of it. The problem is typical for complements and leads to timid bidding.

:::

## Bells and whistles

*Package bidding* lets bidders bid on sets of items, which eases the exposure problem; the main design is a final "proxy" round of package bids, after which a welfare-maximizing allocation is computed treating bids as values. Prices cannot be VCG, because of its revenue and incentive problems, so a more aggressive rule is used that is not DSIC. Alternatively one *predefines* a few allowed packages, hierarchical ones (single licenses, regions, nationwide) being a sweet spot; poorly matched packages can hurt.

## The reverse auction of the FCC incentive auction

The FCC planned to buy back spectrum from TV broadcasters (a *reverse auction*, where sellers have private costs) and resell it. A set $S$ of broadcasters that are bought out is feasible if the remaining ones can be repacked into the reduced band. Checking feasibility is NP-hard (it resembles graph colouring), but a family of *reverse greedy* rules is natural.

::: {#def-reverse-greedy .definition name="Reverse greedy (deferred) allocation rule"}

Bidders $i$ have private costs (valuations) $v_i$, the minimum acceptable payment. A family $\mathcal F$ of feasible sets of winners is upward closed (supersets of feasible sets are feasible). Given bids:

1. Start with $S=B$, the set of all bidders.
2. While some $i\in S$ has $S\setminus\{i\}$ feasible, delete one such $i$ from $S$: the one whose *score* is largest.
3. Return $S$ (the winners).

A *scoring rule* gives each bidder a number that may depend on $i$, on $i$'s own bid, on the bids of bidders already deleted, on $\mathcal F$ and on the history, but not on the bids of bidders that are still in $S$. It is *increasing* if, everything else fixed, the score of $i$ is increasing in $b_i$.

:::

::: {#prp-reverse-greedy-monotone .proposition name="Reverse greedy with increasing scores is monotone"}

For every $i$ and $\mathbf b_{-i}$: if $i$ wins with bid $b_i$ then it wins with any bid $b_i'<b_i$ (a lower bid means being cheaper to buy out).

:::

::: {.proof}

1. Run the rule with $b_i$ and with $b_i'<b_i$ in parallel; in the first run $i$ is never deleted.

2. Claim: the two runs are identical. By induction on iterations. If they have the same $S$ and history, the scores of all $j\ne i$ are equal (they depend only on the history, which includes the bids of deleted bidders, not on $b_i$ while $i\in S$).

3. The score of $i$ is lower with $b_i'$ than with $b_i$. In the first run $i$ was not chosen: either deleting it would break feasibility (the same in the second run) or some $j\ne i$ had a score at least as large (with consistent tie-breaking). In the second run the same $j$ still beats $i$, so the same bidder is deleted.

4. So $i$ is never deleted in the second run either and wins.

:::

Since it is monotone, the rule extends to a DSIC mechanism by the *reverse-auction* version of Myerson's lemma, with payments given by critical bids (the highest bid at which a winner would still win). Descending, bidder-specific implementations are preferred in practice because bidders find them easier than sealed-bid ones.

::: {#fig-spectrum-auctions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.55cm,y=0.9cm]
\foreach \i in {0,...,6} \draw[cell frame] (\i,1) rectangle (\i+1,1.7);
\foreach \i in {0,1,2,3} \draw[hl cell] (\i,0) rectangle (\i+1,0.7);
\foreach \i in {4,5,6} \draw[cell frame] (\i,0) rectangle (\i+1,0.7);
\node[tick,left] at (-0.2,1.35) {before};
\node[tick,left] at (-0.2,0.35) {after repacking};
\node[tick] at (5.5,-0.4) {freed};
\end{tikzpicture}
\end{center}
```

Buying out some broadcasters (before) and repacking the rest (after) frees one contiguous block of channels.

:::
