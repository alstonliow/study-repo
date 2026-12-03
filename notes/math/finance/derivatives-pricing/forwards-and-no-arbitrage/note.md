---
title: "Forwards, Options and No-Arbitrage Pricing"
sources: [mit18s096fin-19]
requires: [math/probability/random-variables/conditional-expectation]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 19 (Risk Neutral Pricing: two-horse race, forward, call and put payoffs, replication of a forward), in our own wording; proofs written out in steps. Put–call parity is our addition. The forward example uses the lecture's numbers S = 80, T = 2, with r = 5% (which reproduces its strike 88.41). -->

A derivative is a contract whose payoff is a function of the price of another asset, the *underlying*. Its price is not a matter of opinion about the future when its payoff can be reproduced by trading in assets whose prices are known: then the derivative must cost what the reproduction costs.

::: {#def-derivative-payoffs .definition name="Forward, call and put"}

Let $S_t$ be the price of a stock paying no dividends and $T>0$ a maturity. With strike $K$:

1. a *forward contract* obliges its holder to buy the stock at $T$ for $K$, a payoff $S_T-K$;
2. a *European call* gives the right, not the obligation, to buy at $K$ at time $T$: payoff $(S_T-K)^+$;
3. a *European put* gives the right to sell at $K$: payoff $(K-S_T)^+$.

A money market account grows at the constant continuously compounded rate $r$: one unit invested at $0$ is worth $e^{rt}$ at $t$.

:::

::: {#def-arbitrage .definition name="Arbitrage"}

An *arbitrage* is a trading strategy that costs nothing (or less than nothing) to set up, never loses, and gains with positive probability. A market model is *arbitrage-free* if no such strategy exists.

:::

The basic consequence is the *law of one price*: in an arbitrage-free market two portfolios with the same payoff at $T$ in every state have the same price at every earlier time (otherwise buy the cheaper, sell the dearer, and keep the difference).

::: {#prp-forward-price .proposition name="The forward price"}

In an arbitrage-free market, the strike that makes a forward contract worth zero today is
$$F_0=S_0e^{rT},$$
and a forward with strike $K$ is worth $S_0-Ke^{-rT}$ at time $0$.

:::

::: {.proof}

1. Consider the portfolio: buy one share for $S_0$ and borrow $S_0$. At $T$ it holds the share and owes $S_0e^{rT}$: its value is $S_T-S_0e^{rT}$, exactly the payoff of a forward with strike $S_0e^{rT}$. It cost $0$ to set up.

2. By the law of one price that forward is worth $0$ today. If a forward with strike $K_0>S_0e^{rT}$ cost nothing, one would sell it and hold the portfolio of step 1, collecting $K_0-S_0e^{rT}>0$ at $T$ in every state: an arbitrage. The case $K_0<S_0e^{rT}$ is symmetric.

3. In general $S_T-K=(S_T-S_0e^{rT})+(S_0e^{rT}-K)$: a zero-value forward plus a sure amount paid at $T$, worth $(S_0e^{rT}-K)e^{-rT}=S_0-Ke^{-rT}$ today.

:::

The forward price does not involve the probabilities of the stock going up or down, nor anyone's attitude to risk. Setting $K$ to the expected price $E S_T$ under some "real-world" probability would in general open an arbitrage.

::: {#exm-forward-strike .example name="A two-year forward"}

With $S_0=80$, $r=5\%$ and $T=2$ years, the forward price is $80e^{0.1}\approx88.41$. A forward with strike $80$ is worth $80-80e^{-0.1}\approx7.61$ to the buyer today.

:::

::: {#prp-put-call-parity .proposition name="Put–call parity"}

In an arbitrage-free market the prices $C_0$ and $P_0$ of a European call and put with the same strike $K$ and maturity $T$ satisfy
$$C_0-P_0=S_0-Ke^{-rT}.$$

:::

::: {.proof}

1. Since $(x-K)^+-(K-x)^+=x-K$ for every $x$, a long call and a short put together pay $S_T-K$ at $T$, the payoff of a forward with strike $K$.

2. By the law of one price their combined price equals the forward's value $S_0-Ke^{-rT}$ from @prp-forward-price.

:::

::: {#fig-forwards-and-no-arbitrage-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.035cm,y=0.035cm]
\draw[->, muted] (0,0) -- (170,0) node[lab, right] {$S_T$};
\draw[->, muted] (0,-85) -- (0,85) node[lab, above] {payoff};
\node[tick, below] at (80,0) {$K$};
\draw[emph, faint] (0,-80) -- (160,80);
\draw[emph, primary] (0,0) -- (80,0) -- (160,80);
\draw[emph, secondary] (0,80) -- (80,0) -- (160,0);
\node[lab, anchor=west] at (161,80) {forward};
\node[lab, primary, anchor=west] at (161,70) {call};
\node[lab, secondary, anchor=east] at (0,80) {put};
\end{tikzpicture}
\end{center}
```

Payoffs at maturity with strike $K=80$: the forward is linear, the call and the put are its positive and negative parts. Call minus put equals the forward, which is put–call parity.

:::

The lecture's two-horse race shows the same idea outside finance. Bets of $10{,}000$ and $50{,}000$ are placed on two horses. If the bookmaker sets the odds so that the payouts are funded by the pool, $5$ to $1$ on the first horse and $1$ to $5$ on the second, he neither gains nor loses whichever horse wins, whatever the true chances are. Those odds correspond to the probabilities $1/6$ and $5/6$ implied by the money, not to the horses' real chances; they are the analogue of the *risk-neutral probabilities* of @sec-math-finance-derivatives-pricing-binomial-pricing.
