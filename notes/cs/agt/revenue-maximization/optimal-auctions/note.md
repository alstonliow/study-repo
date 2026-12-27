---
title: "Myerson's Optimal Auctions"
sources: [cs364a-5, cs364a-6]
requires: [cs/agt/revenue-maximization/revenue-and-virtual-valuations]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lectures 5 and 6, in our own wording. -->

By @thm-revenue-virtual-welfare, the expected revenue of a DSIC mechanism is its expected virtual welfare. Maximizing the latter pointwise gives the optimum, provided the maximizer is implementable.

::: {#def-virtual-welfare-maximizer .definition name="Virtual welfare maximizer"}

In a single-parameter environment with feasible set $X$ and virtual valuations $\varphi_i$, the *virtual welfare-maximizing allocation rule* is
$$
\mathbf x(\mathbf b)=\arg\max_{\mathbf x\in X}\sum_{i=1}^{n}\varphi_i(b_i)\,x_i ,
$$
with a fixed deterministic tie-breaking rule.

:::

::: {#lem-virtual-welfare-monotone .lemma name="The virtual welfare maximizer is monotone"}

If every $F_i$ is regular, the rule of @def-virtual-welfare-maximizer is monotone.

:::

::: {.proof}

1. Fix $i$ and $\mathbf b_{-i}$ and raise $b_i$ to $b_i'>b_i$. Since $\varphi_i$ is strictly increasing, $\varphi_i(b_i')>\varphi_i(b_i)$, and the objective of every allocation changes by $(\varphi_i(b_i')-\varphi_i(b_i))x_i\ge 0$, with larger gain for larger $x_i$.

2. If the optimum at $b_i$ is $\mathbf x$, then at $b_i'$ every $\mathbf y\in X$ with $y_i<x_i$ loses ground to $\mathbf x$ compared with $b_i$, so it cannot become optimal. Hence $x_i$ does not decrease.

:::

::: {#thm-myerson-optimal-auction .theorem name="Myerson's optimal auction"}

For independent regular distributions $F_1,\dots,F_n$, the DSIC mechanism with the virtual welfare-maximizing allocation rule and the payments of Myerson's lemma maximizes the expected revenue over all DSIC mechanisms with $p_i(0,\mathbf b_{-i})=0$.

:::

::: {.proof}

1. By @thm-revenue-virtual-welfare every such mechanism has expected revenue equal to its expected virtual welfare, which is at most $\mathbb{E}_{\mathbf v}\bigl[\max_{\mathbf x\in X}\sum_i\varphi_i(v_i)x_i\bigr]$.

2. The rule of @def-virtual-welfare-maximizer attains this bound for every $\mathbf v$, and it is monotone by @lem-virtual-welfare-monotone, hence implementable with the payments of Myerson's lemma.

:::

The result extends to irregular distributions by "ironing" $\varphi$, which is not covered here.

::: {#cor-optimal-single-item-iid .corollary name="Optimal single-item auction for i.i.d. regular bidders"}

For a single item and i.i.d. bidders with regular $F$, the optimal auction is the Vickrey auction with the *reserve price* $\varphi^{-1}(0)$ (the monopoly price).

:::

::: {.proof}

1. The virtual welfare is maximized by giving the item to the bidder with the highest $\varphi(b_i)$, if that is at least $0$, and to nobody otherwise.

2. All bidders share the strictly increasing $\varphi$, so the highest virtual valuation belongs to the highest bidder, and it is nonnegative iff $b_i\ge\varphi^{-1}(0)$.

3. The winner's payment is the critical bid: the larger of the second-highest bid and $\varphi^{-1}(0)$.

:::

For the uniform distribution on $[0,1]$ this reserve is $\tfrac12$, and the two-bidder revenue is $\tfrac5{12}$ (@exm-revenue-vickrey-reserve). Notice how crisp this answer is: the reserve depends only on $F$, not on the number of bidders.

::: {#exm-optimal-auction-k-items .example name="Other environments"}

For $k$ identical items with at most one per bidder and i.i.d. regular bidders, the optimal auction is again a surplus-maximizing auction with reserve $\varphi^{-1}(0)$: the top $k$ bidders above the reserve win and each pays the larger of the reserve and the $(k+1)$-st bid. Likewise for sponsored search (@sec-cs-agt-myerson-lemma-sponsored-search), the optimal auction ranks bidders by bid, drops those below $\varphi^{-1}(0)$, and charges the remaining ones as in @thm-sponsored-search-payments, but with the reserve in place of every lower bid: the bidder in slot $i$ pays $\sum_{j=i}^{k}\max\{b_{j+1},\varphi^{-1}(0)\}(\alpha_j-\alpha_{j+1})$ in total, where $b_j=0$ for $j>n$. The reserve price depends on $F$ alone.

:::

::: {#rmk-optimal-auctions-weird}

With non-identical distributions the optimal auction can be strange. The item goes to the bidder with the highest *virtual* valuation, which need not be the highest bidder, and the winner's payment is the smallest bid at which its virtual valuation still beats the others'. This is the price of using $100\%$ of the model; the next notes ask for simpler, approximately optimal auctions.

:::

::: {#fig-optimal-auctions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.7cm]
\draw[->] (0,0)--(6.6,0) node[right,lab] {bid};
\draw[dashed,faint] (3,-0.6)--(3,1.2);
\node[tick] at (3,-1.1) {reserve $\tfrac12$};
\node[hollow dot] at (1.2,0) {}; \node[hollow dot] at (2.4,0) {};
\node[dot] at (3.6,0) {}; \node[hl dot] at (5.2,0) {};
\node[tick] at (5.2,0.7) {wins};
\node[tick] at (3.6,0.7) {pays $b$};
\end{tikzpicture}
\end{center}
```

Optimal auction for i.i.d. uniform bidders: bids below the reserve are discarded; the highest bid wins and pays the larger of the reserve and the second-highest bid, here the second-highest bid.

:::
