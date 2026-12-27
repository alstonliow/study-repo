---
title: "Budget Constraints and the Clinching Auction"
sources: [cs364a-9]
requires: [cs/agt/myerson-lemma/myersons-lemma]
aliases: [cs/agt/beyond-quasi-linearity/clinching-auction]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 9, in our own wording; proofs written out in steps. -->

So far utilities were quasi-linear: linear in the payment. With a budget the payment is capped.

::: {#def-budget-utility .definition name="Utility with a budget"}

An agent with budget $B_i$, valuation $v_i(\omega)$ and payment $p_i$ has utility $v_i(\omega)-p_i$ if $p_i\le B_i$ and $-\infty$ if $p_i>B_i$.

:::

Surplus maximization is impossible in general with budgets: in a single-item auction with all budgets $1$, the Vickrey auction, the only DSIC surplus-maximizing auction (see the exercises on @thm-myerson-lemma), may charge the winner more than its budget; and no budget-respecting DSIC auction approximates the surplus well (Exercises 35 and 36). We need new formats.

## The setting

::: {#def-clinching-setting .definition name="Multi-unit auction with public budgets"}

There are $m$ identical goods. Bidder $i$ has a private value $v_i$ for each good received (so $k$ goods are worth $kv_i$) and a *publicly known* budget $B_i$. At price $p$ the *demand* of bidder $i$ is $D_i(p)=\min\{\lfloor B_i/p\rfloor,m\}$ if $p<v_i$ and $0$ if $p>v_i$ (at $p=v_i$ it may be any integer allowed by the budget).

:::

## The clinching auction

The naive idea, sell everything at the *market-clearing price* (smallest $p^*$ with $\sum_iD_i(p^*)=m$), respects budgets but is not DSIC: with two goods, $B_1=\infty$, $v_1=6$ and $B_2=v_2=5$, bidder 1 gets both goods at $5$, utility $2$; by bidding $3$ it ends the auction at price $3$ with one good, utility $3$. A better rule sells goods piecemeal.

::: {#def-clinching-auction .definition name="Clinching auction for budgeted bidders"}

The auction tracks a price $p$, the *supply* $s$ (initially $m$) and residual budgets $\hat B_i$ (initially $B_i$). The residual demand is $\hat D_i(p)=\min\{\lfloor\hat B_i/p\rfloor,s\}$ if $p<v_i$ and $0$ if $p>v_i$; at $p=v_i$ take the value for $p<v_i$. Write $\hat D_i^+(p)$ for the demand just above the price $p$.

1. Set $p=0$, $s=m$.
2. While $s>0$: raise $p$ until some bidder $i$ has $s-\sum_{j\ne i}\hat D_j^+(p)>0$. Take the first such bidder in a fixed order and give it $k=\min\bigl\{s-\sum_{j\ne i}\hat D_j^+(p),\ \hat D_i(p)\bigr\}$ goods at price $p$ each (they are *clinched*). Then set $s\leftarrow s-k$ and $\hat B_i\leftarrow\hat B_i-pk$, and look at the other bidders at the same price before raising it.

:::

When the others' demand at any higher price no longer covers the whole supply, bidder $i$ is guaranteed the remainder, whatever happens at higher prices, so it can buy them at the current price. Different goods are sold at different, increasing prices, and budgets are respected since $k\le\hat D_i(p)$.

::: {#exm-clinching .example name="Two goods"}

With $B_1=\infty$, $v_1=6$, $B_2=v_2=5$, $m=2$:

1. Bidder $2$ can afford two goods while $p\le 5/2$ and one good above. Just above $p=5/2$ the demand of bidder 2 is $1$, so bidder 1 clinches $k=2-1=1$ good at price $5/2$. Now $s=1$.

2. Bidder 2 demands $1$ until $p=5$, when it drops out ($p=v_2$). Then bidder 1 clinches the last good at $p=5$.

Bidder 1 pays $5/2+5=15/2$ and has utility $12-15/2=9/2$ when truthful, more than the $3$ it got by lying in the market-clearing auction.

:::

::: {#thm-clinching-dsic .theorem name="The clinching auction is DSIC for public budgets"}

When the budgets are public, truthful bidding of values is a dominant strategy in the clinching auction.

:::

::: {.proof}

1. Fix bidder $i$ and the bids $\mathbf b_{-i}$. Because $B_i$ is public, $i$ cannot change the budget term $\lfloor\hat B_i/p\rfloor$ of its demand. A bid $b_i$ only fixes the price $p=b_i$ at which $i$ drops out of the auction forever.

2. Every good clinched at a price $p<v_i$ adds positive utility; every good clinched at $p>v_i$ adds negative utility.

3. Compare the bids $b_i<v_i$ and $v_i$ by running the auction twice in parallel. By induction over the iterations the executions agree while the price rises from $0$ to $b_i$. So bidding $b_i$ only forfeits goods that would be clinched in the price range $[b_i,v_i]$, each of nonnegative utility.

4. Similarly, a bid $b_i>v_i$ changes nothing below $v_i$ and only adds goods clinched in $[v_i,b_i]$, each of nonpositive utility. No false bid is better than the truth.

:::

This theorem alone is weak (giving the goods away at random for free is also DSIC and budget-respecting). The original clinching auction (Ausubel), without budgets and with nonincreasing marginal values, implements VCG (Problem Set 3, Problem 16). With budgets it is the unique deterministic DSIC auction that is Pareto optimal (Dobzinski, Lavi, Nisan), is near-optimal for common budgets, and is near-optimal for the objective $\sum_i\min\{B_i,v_ix_i\}$. If budgets are private and bidders report them, it stops being DSIC (Exercise 40).

::: {#fig-clinching-auction-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=0.9cm]
\draw[->] (0,0)--(7,0) node[right,lab] {price $p$};
\foreach \x/\l in {2.5/{$2.5$},5/{$5$}} {\draw (\x,-0.1)--(\x,0.1); \node[tick] at (\x,-0.4) {\l};}
\node[hl dot] at (2.5,0) {}; \node[hl dot] at (5,0) {};
\node[tick] at (2.5,0.5) {1 good clinched};
\node[tick] at (5,0.5) {1 good clinched};
\end{tikzpicture}
\end{center}
```

The two clinches of bidder 1 in @exm-clinching.

:::
