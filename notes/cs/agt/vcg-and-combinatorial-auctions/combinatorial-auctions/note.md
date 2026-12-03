---
title: "Combinatorial Auctions and the Weaknesses of VCG"
sources: [cs364a-7]
requires: [cs/agt/vcg-and-combinatorial-auctions/vcg-mechanism]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 7, in our own wording. -->

::: {#def-combinatorial-auction .definition name="Combinatorial auction"}

There are $n$ bidders and a set $M$ of $m$ distinct items. An outcome is a vector $(S_1,\dots,S_n)$ of disjoint bundles $S_i\subseteq M$, so $|\Omega|=(n+1)^m$. Bidder $i$ has a private valuation $v_i(S)$ for each bundle $S$, with $v_i(\emptyset)=0$ and $v_i(S)\le v_i(T)$ for $S\subseteq T$ (*free disposal*). The welfare of an outcome is $\sum_iv_i(S_i)$.

:::

Combinatorial auctions are used for spectrum licenses and airport slots. They are hard in four ways.

::: {#rmk-combinatorial-challenges}

1. *Preference elicitation.* A bidder has $2^m-1$ private numbers, about a thousand for $m=10$ and a million for $m=20$. Direct-revelation mechanisms, VCG included, are out of the question except for small $m$ or very structured valuations (for *unit-demand* bidders, $v_i(S)=\max_{j\in S}v_{ij}$, VCG runs in polynomial time using matching algorithms). This motivates indirect mechanisms such as ascending auctions (@sec-cs-agt-vcg-and-combinatorial-auctions-spectrum-auctions).

2. *Computation.* Welfare maximization is NP-hard even for simple valuations (Problem Set 1, Problem 5), and no cleverness in the auction format avoids it. Approximation is used instead; for subadditive valuations there is a polynomial-time DSIC $\Omega(1/\sqrt m)$-approximation (Problem Set 2, Problem 12).

3. *Revenue and incentives of VCG.* See the example below.

4. *Iterative auctions invite strategic play*, such as signalling through the low-order digits of bids.

:::

::: {#exm-vcg-revenue-nonmonotone .example name="VCG revenue can fall when a bidder is added"}

Two items $A,B$. Bidder 1 values only the bundle $AB$, at $1$. Bidder 2 values $A$ or $AB$ at $1$. Bidder 3 values $B$ or $AB$ at $1$ (and every other bundle at $0$).

1. *Bidders 1 and 2 only.* The maximum welfare is $1$ (give $AB$ to bidder 1, or $A$ to bidder 2). In the first case bidder 1 pays $1-0=1$ (without bidder 1, bidder 2 would take $A$ and gain $1$). The revenue is $1$.

2. *All three.* The maximum welfare is $2$ ($A$ to bidder 2 and $B$ to bidder 3). Bidder 2 pays $\max_\omega\sum_{j\ne2}v_j(\omega)-\sum_{j\ne2}v_j(\omega^*)=1-1=0$, and so does bidder 3. The revenue is $0$.

Adding a bidder doubled the welfare but cut the revenue from $1$ to $0$. Nothing like this happens in the Vickrey auction.

:::

Such revenue non-monotonicity implies incentive problems: bidders can collude (bidders who get nothing when truthful can both gain by bidding falsely), and a single bidder can profit by submitting several bids under different names (*false-name bids*); see the exercises (Exercises 32 and 33). None of this can happen in the single-item Vickrey auction.

::: {#fig-combinatorial-auctions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=0.9cm]
\node[box] (1) at (0,1) {1: $AB$};
\node[box] (2) at (2,1) {2: $A$};
\node[box] (3) at (4,1) {3: $B$};
\draw[hl] (-0.6,0.2) rectangle (2.6,1.8);
\node[tick] at (1,-0.1) {bidders 1, 2: revenue $1$};
\node[tick] at (2,-0.8) {bidders 1, 2, 3: revenue $0$};
\end{tikzpicture}
\end{center}
```

The three bidders of @exm-vcg-revenue-nonmonotone; each bidder is labelled by the bundle it wants (value $1$).

:::
