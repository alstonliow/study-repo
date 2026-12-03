---
title: "Simple Near-Optimal Auctions"
sources: [cs364a-6]
requires: [cs/agt/revenue-maximization/optimal-auctions, cs/agt/revenue-maximization/prophet-inequality]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 6, in our own wording. -->

The optimal auction for non-identical bidders (see @sec-cs-agt-revenue-maximization-optimal-auctions) is hard to explain and unlike auctions used in practice. Since optimality demands complexity, we settle for approximate optimality with a simple rule.

::: {#thm-simple-auction-prophet .theorem name="A simple $\tfrac12$-optimal single-item auction"}

Consider one item and independent bidders with regular distributions $F_1,\dots,F_n$ and virtual valuations $\varphi_i$. Choose $t$ with $\Pr[\max_i\varphi_i(v_i)^+\ge t]=\tfrac12$ and set the reserve price $r_i=\varphi_i^{-1}(t)$ for each bidder. Let the item go to the highest bidder among those with $b_i\ge r_i$, if any, at its critical bid (the larger of its reserve and the highest other bid that meets its reserve). This DSIC auction earns at least half of the optimal expected revenue.

:::

::: {.proof}

1. By @thm-revenue-virtual-welfare the optimal revenue is $\mathbb{E}\bigl[\max_i\varphi_i(v_i)^+\bigr]$: the optimal auction awards the item to the highest virtual valuation when it is nonnegative. This is the expected value of a prophet who sees the "prizes" $\pi_i=\varphi_i(v_i)^+$, independent because the $v_i$ are.

2. The auction awards the item to a bidder $i$ with $\varphi_i(v_i)\ge t$ whenever one exists (bidder $i$ meets its reserve iff $\varphi_i(b_i)\ge t$). It is monotone, since a higher bid raises the chance of meeting the reserve and of being the highest meeting it.

3. So its expected virtual welfare is the reward of a threshold strategy with threshold $t$ in the prophet game of @def-prophet-game, which by @thm-prophet-inequality (in the strong form: any tie-breaking) is at least $\tfrac12\mathbb{E}[\max_i\varphi_i(v_i)^+]$.

4. By @thm-revenue-virtual-welfare, the expected revenue of the auction equals its expected virtual welfare.

:::

This auction is simpler than the optimal one in two ways: the virtual valuations only set reserve prices (the winner's payment is a maximum of bids and reserves), and the highest bidder wins whenever it meets its reserve. It still uses a different reserve for each bidder, which is rare in practice. Whether the Vickrey auction with *one* reserve (as on eBay) is near-optimal for non-identical regular bidders is only partly settled: there are such auctions with at least $25\%$ of the optimal revenue, and none can promise more than $50\%$.

::: {#fig-simple-near-optimal-auctions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.9cm]
\node[box] (a) at (0,0) {$\varphi_i(v_i)^+$};
\node[box] (b) at (3.6,0) {threshold $t$};
\node[box] (c) at (7.2,0) {highest bidder with $b_i\ge r_i$};
\draw[->] (a)--(b); \draw[->] (b)--(c);
\node[tick] at (1.8,0.6) {prizes};
\node[tick] at (5.4,0.6) {$r_i=\varphi_i^{-1}(t)$};
\end{tikzpicture}
\end{center}
```

From virtual valuations to prizes, then reserve prices.

:::
