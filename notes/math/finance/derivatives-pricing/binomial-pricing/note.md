---
title: "Binomial Pricing and Risk-Neutral Probabilities"
sources: [mit18s096fin-19, mit18s096fin-21]
requires: [math/finance/derivatives-pricing/forwards-and-no-arbitrage, math/probability/martingales/martingales-and-stopping-times]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 19 (one-step binomial tree, replication, risk-neutral probability) and Lecture 21 (section 2.3, the tree method), in our own wording; proofs written out in steps. The two-step example was computed by us. -->

In the simplest model of an uncertain price, the stock can move to one of two values over a period. Then every payoff can be replicated, and its price comes out as a discounted expectation under a probability that has nothing to do with real-world odds.

::: {#def-binomial-model .definition name="One-period binomial model"}

Over a period of length $\Delta$ the stock moves from $S_0$ to $S_u=uS_0$ or $S_d=dS_0$ with $d<u$, each with positive probability, and the money market grows by the factor $R=e^{r\Delta}$. A derivative pays $f_u$ in the up state and $f_d$ in the down state.

:::

::: {#thm-one-step-binomial .theorem name="Replication in one step"}

The model is arbitrage-free if and only if $d<R<u$. Then the derivative is replicated by holding
$$a=\frac{f_u-f_d}{S_u-S_d}\ \text{shares}\quad\text{and}\quad b=\frac{uf_d-df_u}{(u-d)R}\ \text{in the money market},$$
and its arbitrage-free price is
$$f_0=\frac1R\big(qf_u+(1-q)f_d\big),\qquad q=\frac{R-d}{u-d}\in(0,1).$$
Under the probability $(q,1-q)$ the stock also satisfies $S_0=\frac1R\big(qS_u+(1-q)S_d\big)$.

:::

::: {.proof}

1. If $R\le d$, borrow to buy the stock: at the end the stock is worth at least $dS_0\ge RS_0$, the debt, and more in the up state: an arbitrage. If $R\ge u$, short the stock and lend: symmetric. So arbitrage-freeness needs $d<R<u$; conversely, with $d<R<u$ a portfolio of $a$ shares and $b$ in cash worth $0$ today ($aS_0+b=0$) ends at $aS_0(u-R)$ or $aS_0(d-R)$, which have opposite signs unless $a=0$, so no arbitrage exists.

2. Replication: solve $aS_u+bR=f_u$, $aS_d+bR=f_d$. Subtracting gives $a$; substituting gives $b$.

3. By the law of one price $f_0=aS_0+b$. Substituting $a$ and $b$ and collecting $f_u$ and $f_d$: $f_0=\frac1R\Big(\frac{R-d}{u-d}f_u+\frac{u-R}{u-d}f_d\Big)$, which is the formula with $1-q=(u-R)/(u-d)$.

4. $0<q<1$ is exactly $d<R<u$. Applying the formula to the stock itself ($f_u=S_u$, $f_d=S_d$, replicated by one share) gives the last identity.

:::

The probability $q$ is the *risk-neutral* (or *martingale*) probability: under it every asset grows on average at the riskless rate. The real probability $p$ of the up move does not appear: it affects the stock's expected return but not the price of a claim that can be replicated.

::: {#thm-multi-period-binomial .theorem name="Multi-period binomial pricing"}

In an $N$-period tree where each period multiplies the stock by $u$ or $d$ with $d<R<u$, a payoff $f(S_N)$ at the end has price
$$f_0=R^{-N}E^Q f(S_N)=R^{-N}\sum_{k=0}^N\binom Nkq^k(1-q)^{N-k}f(S_0u^kd^{N-k}),$$
computed backwards by $f_n(s)=\frac1R\big(qf_{n+1}(us)+(1-q)f_{n+1}(ds)\big)$. Under $Q$, the discounted price $R^{-n}S_n$ and the discounted value $R^{-n}f_n(S_n)$ of the replicating portfolio are martingales.

:::

::: {.proof}

1. At step $N-1$, in each node apply @thm-one-step-binomial to the next period: the value $f_{N-1}(s)$ is the one-step formula, attained by a replicating portfolio chosen in that node.

2. By induction backwards, each $f_n(s)$ is the cost at node $s$ of a self-financing strategy that ends with $f(S_N)$; so $f_0$ is the arbitrage-free price.

3. The recursion says $f_n(S_n)=\frac1RE^Q\big(f_{n+1}(S_{n+1})\mid S_n\big)$, since under $Q$ the moves are i.i.d. up with probability $q$. Multiplying by $R^{-n}$ gives the martingale property, and iterating gives $f_0=R^{-N}E^Qf(S_N)$. The number of up moves is Binomial$(N,q)$, which gives the sum. The stock is the special case $f(s)=s$.

:::

::: {#exm-two-step-call .example name="A call in a two-step tree"}

Let $S_0=100$, $u=1.2$, $d=0.9$, $R=e^{0.02}$ per step and strike $K=100$. Then $q=(e^{0.02}-0.9)/0.3\approx0.4007$. The terminal payoffs are $44$, $8$, $0$ at $S=144,108,81$. One step back, $f_1(120)=(0.4007\cdot44+0.5993\cdot8)/e^{0.02}\approx21.98$ and $f_1(90)\approx3.14$; at the root $f_0\approx10.48$. The initial hedge holds $a=(21.98-3.14)/(120-90)\approx0.628$ shares.

:::

::: {#fig-binomial-pricing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.6cm,y=1.1cm]
\node[box] (a) at (0,0) {$100 \mid 10.48$};
\node[box] (b) at (1,1) {$120 \mid 21.98$};
\node[box] (c) at (1,-1) {$90 \mid 3.14$};
\node[hl box] (d) at (2,2) {$144 \mid 44$};
\node[hl box] (e) at (2,0) {$108 \mid 8$};
\node[hl box] (f) at (2,-2) {$81 \mid 0$};
\draw[->] (a) -- node[lab, above left] {$q$} (b);
\draw[->] (a) -- node[lab, below left] {$1-q$} (c);
\draw[->] (b) -- (d); \draw[->] (b) -- (e); \draw[->] (c) -- (e); \draw[->] (c) -- (f);
\end{tikzpicture}
\end{center}
```

The two-step tree of the example: each node shows the stock price and the call value. Terminal values (highlighted) are payoffs; earlier values are discounted risk-neutral averages of the two successors.

:::

As the number of steps grows with $u=e^{\sigma\sqrt{\Delta}}$, $d=e^{-\sigma\sqrt\Delta}$, $\Delta=T/N$ (the Cox–Ross–Rubinstein tree), the log price under $Q$ converges in distribution to $N\big((r-\sigma^2/2)T,\sigma^2T\big)$ by the central limit theorem, and the tree prices converge to the Black–Scholes prices (@sec-math-finance-derivatives-pricing-black-scholes). Backward induction also prices American options, by taking at each node the larger of the continuation value and the exercise value.
