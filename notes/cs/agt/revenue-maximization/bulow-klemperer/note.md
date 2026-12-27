---
title: "The Bulow–Klemperer Theorem"
sources: [cs364a-6]
requires: [cs/agt/revenue-maximization/optimal-auctions]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS364A (Fall 2013), Lecture 6, in our own wording; proof written out in steps. -->

The optimal auction needs the distribution $F$. In thin markets the seller may not know it. A *prior-independent* auction has a description that does not depend on $F$, though its performance is still measured against distributions. The Vickrey auction with no reserve is the simplest such auction, and a classical theorem says that it beats the optimal auction once one more bidder is present.

::: {#thm-bulow-klemperer .theorem name="Bulow–Klemperer theorem"}

Let $F$ be a regular distribution and $n\ge 1$. Then, with bidder values i.i.d. from $F$,
$$
\mathbb{E}\bigl[\mathrm{Rev}(\text{Vickrey},\ n+1\text{ bidders})\bigr]\ \ge\ \mathbb{E}\bigl[\mathrm{Rev}(\mathrm{OPT}_F,\ n\text{ bidders})\bigr],
$$
where $\mathrm{OPT}_F$ is the optimal auction for $F$, the Vickrey auction with reserve $\varphi^{-1}(0)$ (@cor-optimal-single-item-iid).

:::

::: {.proof}

1. Define a fictitious auction $A$ for $n+1$ bidders: run $\mathrm{OPT}_F$ on bidders $1,\dots,n$; if it does not sell the item, give it to bidder $n+1$ for free.

2. $A$ is DSIC, its expected revenue with $n+1$ bidders equals that of $\mathrm{OPT}_F$ with $n$ bidders (bidder $n+1$ pays nothing), and $A$ *always allocates* the item.

3. Among all DSIC auctions that always allocate the item, the one with maximum expected revenue maximizes expected virtual welfare (@thm-revenue-virtual-welfare) subject to selling, so it gives the item to the bidder with the highest virtual valuation, even if negative.

4. All bidders share the strictly increasing $\varphi$, so the highest virtual valuation belongs to the highest bidder. That is the Vickrey auction with $n+1$ bidders and no reserve.

5. Hence Vickrey with $n+1$ bidders earns at least as much as $A$, and so at least as much as $\mathrm{OPT}_F$ with $n$ bidders.

:::

::: {#cor-bulow-klemperer-factor .corollary name="Approximation with the same number of bidders"}

For $n\ge 2$ i.i.d. regular bidders, the Vickrey auction with $n$ bidders earns at least $\tfrac{n-1}{n}$ of the optimal revenue with $n$ bidders.

:::

::: {.proof}

1. By symmetry each bidder contributes $\tfrac1n$ of the expected revenue of the optimal $n$-bidder auction. Run this auction with $n-1$ real bidders and a fake bidder $n$, whose value the seller draws from $F$ and whose payments do not count. The real bidders pay $\tfrac{n-1}{n}\mathrm{Rev}(\mathrm{OPT}_F,n)$ in expectation. For every fixed value of the fake bidder this is a DSIC auction for $n-1$ bidders, so it earns at most $\mathrm{Rev}(\mathrm{OPT}_F,n-1)$, and so does the average. Hence $\mathrm{Rev}(\mathrm{OPT}_F,n-1)\ge\tfrac{n-1}{n}\mathrm{Rev}(\mathrm{OPT}_F,n)$.

2. By @thm-bulow-klemperer with $n-1$ in place of $n$, Vickrey with $n$ bidders earns at least $\mathrm{Rev}(\mathrm{OPT}_F,n-1)$, hence at least $\tfrac{n-1}{n}\mathrm{Rev}(\mathrm{OPT}_F,n)$.

:::

::: {#exm-bulow-klemperer-uniform .example name="Uniform values"}

For i.i.d. uniform values on $[0,1]$ the Vickrey auction with $m$ bidders earns $\tfrac{m-1}{m+1}$, and the optimal auction with $n$ bidders earns $\tfrac{2n}{n+1}\bigl(1-2^{-(n+1)}\bigr)-\bigl(1-2^{-n}\bigr)$. For $n=1,2,3$ the optimum is $\tfrac14,\tfrac5{12},\tfrac{17}{32}$, while Vickrey with $n+1$ bidders earns $\tfrac13,\tfrac12,\tfrac35$: always larger, as the theorem says.

:::

::: {#fig-bulow-klemperer-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=4cm]
\foreach \n/\o/\v in {1/0.25/0.3333, 2/0.4167/0.5, 3/0.53125/0.6} {
  \fill[tintB] (\n*2-0.7,0) rectangle (\n*2-0.1,\o);
  \fill[tintA] (\n*2+0.1,0) rectangle (\n*2+0.7,\v);
  \node[tick] at (\n*2,-0.12) {$n=\n$};
}
\draw[->] (0.4,0)--(7,0);
\node[lab,right] at (6.2,0.7) {Vickrey, $n+1$ bidders};
\node[lab,right] at (6.2,0.55) {optimal, $n$ bidders};
\end{tikzpicture}
\end{center}
```

Expected revenue for uniform values: the optimal auction with $n$ bidders (left bars) against Vickrey with $n+1$ bidders (right bars).

:::

::: {#rmk-bulow-klemperer-moral}

The usual reading: extra competition is worth more than exact knowledge of the distribution, so recruiting one more bidder beats tuning the auction.

:::
