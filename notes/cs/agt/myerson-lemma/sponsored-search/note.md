---
title: "Sponsored Search Auctions"
sources: [cs364a-2, cs364a-3]
requires: [cs/agt/myerson-lemma/myersons-lemma]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lectures 2 and 3, in our own wording. -->

When a user types a query, a search engine sells the advertising slots next to the results. Each slot yields a click with a known probability, and advertisers value clicks.

::: {#def-sponsored-search .definition name="Sponsored search auction"}

There are $k$ slots with *click-through rates* $\alpha_1\ge\alpha_2\ge\dots\ge\alpha_k>0$, known to the seller, and $n$ advertisers. Advertiser $i$ has a private value $v_i$ *per click* and bids $b_i$. The mechanism assigns each advertiser to at most one slot and each slot to at most one advertiser, and charges $p_i$ per assignment. If $i$ gets slot $j$, then $x_i=\alpha_j$ (and $x_i=0$ if it gets no slot) and the utility is $v_ix_i-p_i$. This is a single-parameter environment (@def-single-parameter-environment).

:::

::: {#prp-sponsored-search-greedy .proposition name="Surplus-maximizing allocation"}

The social surplus $\sum_iv_ix_i$ is maximized by giving the slot $j$ to the advertiser with the $j$-th highest value, for $j=1,\dots,k$.

:::

::: {.proof}

Suppose an assignment puts advertiser $a$ in slot $j$ and advertiser $b$ in slot $j'>j$ with $v_a<v_b$ (a slot may also be empty, with $\alpha=0$ and a bidder of value $0$ placed there). Swapping them changes the surplus by
$$
(v_b\alpha_j+v_a\alpha_{j'})-(v_a\alpha_j+v_b\alpha_{j'})=(v_b-v_a)(\alpha_j-\alpha_{j'})\ \ge 0 .
$$
Repeated swaps turn any assignment into the sorted one without losing surplus. An advertiser outside the $k$ slots is replaced by a better one in the same way.

:::

::: {#prp-sponsored-search-monotone .proposition name="The greedy rule is monotone"}

Assign the advertiser with the $j$-th highest bid to slot $j$. Raising $b_i$ can only move $i$ to an earlier slot, so $x_i$ never decreases: the rule is monotone.

:::

By Myerson's lemma (@thm-myerson-lemma) the payments are forced. Sort the bids as $b_1\ge\dots\ge b_n$ and put $b_{k+1}$, $\alpha_{k+1}=0$.

::: {#thm-sponsored-search-payments .theorem name="Payments in the truthful sponsored search auction"}

In the truthful mechanism with the greedy allocation, the advertiser in slot $i\le k$ pays in total
$$
p_i(\mathbf b)=\sum_{j=i}^{k}b_{j+1}\,(\alpha_j-\alpha_{j+1}),
$$
and advertisers outside the slots pay $0$.

:::

::: {.proof}

Fix the advertiser in slot $i$ and the bids of the others, sorted as $c_1\ge\dots\ge c_{n-1}$; in terms of the sorted bids above, $c_j=b_j$ for $j<i$ and $c_j=b_{j+1}$ for $j\ge i$.

1. Bidding $z$, the advertiser gets slot $j+1$ when $c_{j+1}\le z<c_j$. So as $z$ grows it passes $c_j$ and its rate jumps from $\alpha_{j+1}$ to $\alpha_j$, a jump of $\alpha_j-\alpha_{j+1}$ at $z=c_j$ ($j=1,\dots,k$).

2. The advertiser bids at least $b_i=c_i$, so the breakpoints in $[0,b_i]$ are $c_j$ for $j\ge i$, that is, $b_{j+1}$ for $j=i,\dots,k$.

3. Myerson's formula $\sum z_jc_j$ gives $p_i=\sum_{j=i}^kb_{j+1}(\alpha_j-\alpha_{j+1})$.

:::

::: {#exm-sponsored-search .example name="Three advertisers, two slots"}

Let $\alpha=(1,0.4)$ and the bids be $b=(10,6,3)$. The first advertiser pays $6\cdot 0.6+3\cdot 0.4=4.8$ in total, i.e. $4.8$ per click. The second pays $3\cdot 0.4=1.2$, i.e. $3$ per click. The third gets nothing and pays $0$. The per-click price of the last slot is the next bid, as in the Vickrey auction, and higher slots pay a weighted mixture of lower bids.

:::

::: {#rmk-sponsored-search-gsp}

Search engines do not use this mechanism. They use the *generalized second-price* (GSP) auction, in which the advertiser in slot $j$ pays the next bid $b_{j+1}$ per click. GSP is simpler, but truthful bidding is not a dominant strategy in it (Problem Set 1, Problem 3); it does have an equilibrium whose outcome equals that of the truthful auction.

:::

::: {#fig-sponsored-search-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=0.8cm]
\node[box] at (0,2) {slot 1, $\alpha_1=1$};
\node[box] at (0,1) {slot 2, $\alpha_2=0.4$};
\node[lab,right] at (1.3,2) {bid $10$, pays $4.8$};
\node[lab,right] at (1.3,1) {bid $6$, pays $3$ per click};
\node[lab,right] at (1.3,0) {bid $3$, no slot};
\end{tikzpicture}
\end{center}
```

Outcome of @exm-sponsored-search.

:::
