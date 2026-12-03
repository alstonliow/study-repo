---
title: "Value at Risk, Expected Shortfall and Coherent Risk Measures"
sources: [mit18s096fin-7, mit18s096fin-14]
requires: [math/finance/portfolio-theory/mean-variance-portfolios, math/probability/distributions/normal-distribution]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 7 (Value at Risk models: purpose, historical simulation, Monte Carlo, backtesting) and Lecture 14 (alternative risk measures, coherence), in our own wording; proofs written out in steps. The counterexample, the normal formulas and the backtesting numbers are standard and were checked in Python. The minimisation formula for expected shortfall is from Rockafellar and Uryasev (2000), cited in Lecture 14. -->

Variance treats gains and losses alike. A bank's risk manager cares about large losses: how big can the loss over the next day be, except in rare cases? Throughout, $L$ is the loss of a portfolio over a fixed horizon (negative return times value) and $\alpha\in(0,1)$ is a confidence level such as $0.99$.

::: {#def-var-es .definition name="Value at risk and expected shortfall"}

The *value at risk* at level $\alpha$ is the $\alpha$-quantile of the loss,
$$\mathrm{VaR}_\alpha(L)=\inf\{\ell:P(L\le\ell)\ge\alpha\},$$
the smallest loss that is exceeded with probability at most $1-\alpha$. The *expected shortfall* (conditional VaR) is the average of the quantiles beyond it,
$$\mathrm{ES}_\alpha(L)=\frac1{1-\alpha}\int_\alpha^1\mathrm{VaR}_u(L)\,du,$$
which equals $E(L\mid L\ge\mathrm{VaR}_\alpha(L))$ when $L$ has a continuous distribution.

:::

::: {#prp-normal-var-es .proposition name="Normal losses"}

If $L\sim N(\mu,\sigma^2)$ and $z_\alpha=\Phi^{-1}(\alpha)$, then
$$\mathrm{VaR}_\alpha(L)=\mu+\sigma z_\alpha,\qquad \mathrm{ES}_\alpha(L)=\mu+\sigma\frac{\varphi(z_\alpha)}{1-\alpha},$$
with $\varphi$ the standard normal density. For $\alpha=0.99$: $z_\alpha\approx2.326$ and $\varphi(z_\alpha)/(1-\alpha)\approx2.665$.

:::

::: {.proof}

1. $P(L\le\mu+\sigma z)=\Phi(z)$, which equals $\alpha$ at $z=z_\alpha$.

2. Write $L=\mu+\sigma Z$. Then $\mathrm{ES}_\alpha=\mu+\sigma E(Z\mid Z\ge z_\alpha)$, and $E(Z\mathbf 1\{Z\ge z_\alpha\})=\int_{z_\alpha}^\infty z\varphi(z)dz=\big[-\varphi(z)\big]_{z_\alpha}^\infty=\varphi(z_\alpha)$, since $\varphi'(z)=-z\varphi(z)$.

3. Dividing by $P(Z\ge z_\alpha)=1-\alpha$ gives the formula.

:::

::: {#fig-risk-measures-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.2cm,y=6cm]
\fill[regionA, domain=2.326:3.6, samples=40] (2.326,0) -- plot (\x,{exp(-\x*\x/2)/sqrt(2*pi)}) -- (3.6,0) -- cycle;
\draw[->, muted] (-3.6,0) -- (3.9,0) node[lab, right] {loss $\ell$};
\draw[emph, primary, domain=-3.6:3.6, samples=100] plot (\x,{exp(-\x*\x/2)/sqrt(2*pi)});
\draw[emph] (2.326,0) -- (2.326,0.12) node[lab, above] {$\mathrm{VaR}_{0.99}$};
\draw[emph, secondary] (2.665,0) -- (2.665,0.07);
\node[lab, secondary, anchor=west] at (2.7,0.09) {$\mathrm{ES}_{0.99}$};
\node[tick, below] at (0,0) {$\mu$};
\node[lab] at (3.1,0.025) {1\%};
\end{tikzpicture}
\end{center}
```

For a standard normal loss, the 99% VaR is the point with 1% of the probability to its right (shaded); expected shortfall is the mean of the shaded tail, further out.

:::

::: {#def-coherent-risk-measure .definition name="Coherent risk measure"}

A map $\varrho$ from losses to real numbers is a *coherent risk measure* (Artzner, Delbaen, Eber and Heath) if for all losses $L,L'$:

1. *monotone*: $L\le L'$ almost surely implies $\varrho(L)\le\varrho(L')$;
2. *subadditive*: $\varrho(L+L')\le\varrho(L)+\varrho(L')$;
3. *positively homogeneous*: $\varrho(cL)=c\varrho(L)$ for $c>0$;
4. *translation invariant*: $\varrho(L+a)=\varrho(L)+a$ for constants $a$.

:::

Subadditivity says that merging two portfolios never increases measured risk, so diversification is rewarded. Variance is not coherent (it is not monotone and scales with $c^2$).

::: {#exm-var-not-subadditive .example name="VaR punishes diversification"}

Two independent loans each lose $100$ with probability $0.04$ and nothing otherwise. For each loan $P(L>0)=0.04\le0.05$, so $\mathrm{VaR}_{0.95}=0$. The two together lose at least $100$ with probability $1-0.96^2=0.0784>0.05$, so $\mathrm{VaR}_{0.95}(L+L')=100>0+0$: VaR is not subadditive.

:::

::: {#thm-es-coherent .theorem name="Expected shortfall is coherent"}

For integrable $L$,
$$\mathrm{ES}_\alpha(L)=\min_{c\in\mathbb R}\Big\{c+\frac1{1-\alpha}E(L-c)^+\Big\},$$
the minimum being attained at $c=\mathrm{VaR}_\alpha(L)$, and $\mathrm{ES}_\alpha$ is a coherent risk measure.

:::

::: {.proof}

1. Write $L=F^{-1}(U)$ with $U$ uniform on $(0,1)$ and $F^{-1}(u)=\mathrm{VaR}_u(L)$ (the quantile transform). Then $g(c)=c+\frac1{1-\alpha}\int_0^1(F^{-1}(u)-c)^+du$ is convex in $c$.

2. Its right derivative is $1-\frac1{1-\alpha}P(L>c)$, which is $\ge0$ iff $P(L>c)\le1-\alpha$, i.e. iff $c\ge\mathrm{VaR}_\alpha$; similarly the left derivative is $\le0$ for $c\le\mathrm{VaR}_\alpha$. So $c^*=\mathrm{VaR}_\alpha$ is a minimiser.

3. Since $F^{-1}$ is non-decreasing and $c^*=F^{-1}(\alpha)$, $F^{-1}(u)\ge c^*$ for $u>\alpha$ and $F^{-1}(u)\le c^*$ for $u<\alpha$. So $(F^{-1}(u)-c^*)^+$ equals $F^{-1}(u)-c^*$ for $u>\alpha$ and $0$ for $u<\alpha$, and $g(c^*)=c^*+\frac1{1-\alpha}\int_\alpha^1(F^{-1}(u)-c^*)du=\frac1{1-\alpha}\int_\alpha^1F^{-1}(u)du=\mathrm{ES}_\alpha$.

4. Monotonicity, positive homogeneity and translation invariance follow from the formula: $(L-c)^+$ is monotone in $L$, $(cL-cc')^+=c(L-c')^+$, and shifting $L$ by $a$ shifts the optimal $c$ by $a$.

5. Subadditivity: for any $c,c'$, $(L+L'-c-c')^+\le(L-c)^++(L'-c')^+$. Taking expectations, $\mathrm{ES}_\alpha(L+L')\le c+c'+\frac1{1-\alpha}\big(E(L-c)^++E(L'-c')^+\big)$; minimising over $c$ and $c'$ separately gives $\mathrm{ES}_\alpha(L)+\mathrm{ES}_\alpha(L')$.

:::

The minimisation formula also makes ES easy to optimise: over a sample of scenarios, minimising ES of a portfolio is a linear program.

Computing VaR in practice. *Parametric* (variance-covariance) VaR assumes normal returns and uses @prp-normal-var-es with the portfolio's $\sigma$ from an estimated covariance matrix; over $h$ days it is often scaled by $\sqrt h$. *Historical simulation* revalues today's portfolio under each of the last $N$ days' market moves and takes the empirical quantile of the losses, with no distributional assumption but only past scenarios. *Monte Carlo* simulates market moves from a fitted model (for example GARCH) and revalues, which handles options and non-linear positions. Because all three rest on assumptions, VaR is complemented by stress tests.

::: {#exm-var-backtest .example name="Backtesting a 99% VaR"}

If a daily 99% VaR model is correct, the number of days in a year of $250$ with a loss above VaR is Binomial$(250,0.01)$, with mean $2.5$. The probability of $5$ or more such *exceptions* is about $0.108$, of $7$ or more $0.014$, of $10$ or more $0.0003$. So $5$ exceptions is unremarkable, while $10$ is strong evidence that the model understates risk; banking regulators use such zones to penalise models.

:::
