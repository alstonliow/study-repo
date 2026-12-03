---
title: "Volatility: Definition and Historical Estimation"
sources: [mit18s096fin-9]
requires: [math/statistics/time-series/stationarity-and-wold, math/probability/stochastic-calculus/sde-examples, math/statistics/foundations/sampling-distributions]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 9 (Volatility Modeling, first half: historical volatility, geometric Brownian motion, range-based estimators, Poisson jump diffusions), in our own wording; proofs written out in steps. The theorem on sampling frequency is the content of Problem Set 5, problem 1, proved here in our own words. Range-based efficiencies are quoted from the lecture (Parkinson 1976, Garman and Klass 1980) without proof. -->

The *volatility* of an asset is the standard deviation of its log return per unit of time, quoted on an annual scale. If $P_t$ is the price at the end of period $t$, the log return is $R_t=\log(P_t/P_{t-1})$; log returns add over periods, which makes them the natural scale for volatility.

::: {#def-historical-volatility .definition name="Historical volatility"}

From prices $P_0,\dots,P_T$ with returns $R_1,\dots,R_T$, assumed covariance stationary, the *historical volatility* per period is the sample standard deviation
$$\hat\sigma=\Big(\frac1{T-1}\sum_{t=1}^T(R_t-\bar R)^2\Big)^{1/2},\qquad \bar R=\frac1T\sum_{t=1}^TR_t .$$
With $N$ periods per year the *annualized volatility* is $\sqrt N\,\hat\sigma$ ($N=252$ trading days, $52$ weeks or $12$ months).

:::

The factor $\sqrt N$ assumes uncorrelated returns, so that variances add over the $N$ periods of a year.

::: {#def-volatility-forecasts .definition name="Moving-average volatility forecasts"}

Let $\hat\sigma_t^2$ be a per-period variance estimate for period $t$ (for daily data and daily periods, $\hat\sigma_t^2=R_t^2$). Forecasts $\tilde\sigma_{t+1}^2$ of the next period's variance include

1. the *simple moving average* $\tilde\sigma_{t+1}^2=\frac1m\sum_{j=0}^{m-1}\hat\sigma_{t-j}^2$ of the last $m$ estimates;
2. the *exponential moving average* $\tilde\sigma_{t+1}^2=(1-\beta)\hat\sigma_t^2+\beta\tilde\sigma_t^2$, $0\le\beta<1$, which unrolls to weights $(1-\beta)\beta^j$ on $\hat\sigma_{t-j}^2$.

:::

The exponential average with $\beta\approx0.94$ on daily data is the RiskMetrics benchmark. More data improves precision, while recent data tracks changes in volatility; GARCH models (@sec-math-statistics-time-series-arch-and-garch) choose this trade-off by maximum likelihood.

::: {#fig-volatility-estimation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.42cm,y=18cm]
\draw[->, muted] (-0.6,0) -- (21,0) node[lab, right] {lag $j$};
\draw[->, muted] (-0.6,0) -- (-0.6,0.23) node[lab, above] {weight};
\foreach \y in {0.1,0.2} \node[tick, left] at (-0.6,\y) {$\y$};
\foreach \j in {0,5,10,15,20} \node[tick, below] at (\j,0) {$\j$};
\foreach \j in {0,...,9} \fill[faint] (\j-0.35,0) rectangle (\j+0.05,0.1);
\foreach \j in {0,...,20} \fill[primary] (\j+0.05,0) rectangle (\j+0.35,{0.2*0.8^\j});
\node[lab, primary, anchor=west] at (4,0.18) {exponential, $\beta=0.8$};
\node[lab, anchor=west] at (10.5,0.1) {simple, $m=10$};
\end{tikzpicture}
\end{center}
```

Weights on past squared returns: the simple moving average gives equal weight $1/m$ to the last $m$ periods; the exponential average gives weight $(1-\beta)\beta^{j}$ to lag $j$, never zero but fading.

:::

Under geometric Brownian motion $dS_t=\mu S_t\,dt+\sigma S_t\,dW_t$ (@exm-geometric-brownian-motion), $\log S_t$ is a Brownian motion with drift $\mu^*=\mu-\sigma^2/2$ and variance $\sigma^2$ per unit time. So returns over intervals of length $h$ are i.i.d. $N(\mu^*h,\sigma^2h)$, and maximum likelihood estimation is that of a normal sample.

::: {#thm-sampling-frequency-volatility .theorem name="Sampling more often helps volatility, not drift"}

Observe $S$ at $t_i=ih$, $i=0,\dots,n$, on a fixed horizon $T=nh$, and let $Y_i=\log(S_{t_i}/S_{t_{i-1}})$. The maximum likelihood estimators of $\mu^*$ and $\sigma^2$ are
$$\hat\mu^*=\frac1{nh}\sum_{i=1}^nY_i=\frac{\log S_T-\log S_0}T,\qquad \hat\sigma^2=\frac1{nh}\sum_{i=1}^n(Y_i-\bar Y)^2,$$
with $\hat\mu^*\sim N(\mu^*,\sigma^2/T)$ and $n\hat\sigma^2/\sigma^2\sim\chi^2_{n-1}$, so
$$E\hat\sigma^2=\frac{n-1}n\sigma^2,\qquad \mathrm{Var}\,\hat\sigma^2=\frac{2(n-1)}{n^2}\sigma^4 .$$
As $n\to\infty$ with $T$ fixed, $\hat\sigma^2\to\sigma^2$ in probability, while the law of $\hat\mu^*$ does not change: the drift is not consistently estimable on a fixed horizon.

:::

::: {.proof}

1. The $Y_i$ are i.i.d. $N(mh,vh)$ with $m=\mu^*$, $v=\sigma^2$. The normal maximum likelihood estimators of mean $mh$ and variance $vh$ are $\bar Y$ and $\frac1n\sum(Y_i-\bar Y)^2$; dividing by $h$ gives $\hat\mu^*$ and $\hat\sigma^2$ (maximum likelihood estimators are equivariant under reparametrisation).

2. $\sum Y_i=\log S_T-\log S_0$ telescopes, so $\hat\mu^*=(\log S_T-\log S_0)/T\sim N(\mu^*T,\sigma^2T)/T=N(\mu^*,\sigma^2/T)$, whatever $n$ is.

3. For a normal sample, $\sum(Y_i-\bar Y)^2/(\sigma^2h)\sim\chi^2_{n-1}$ (@sec-math-statistics-foundations-sampling-distributions). Since $\sum(Y_i-\bar Y)^2=nh\hat\sigma^2$, this says $n\hat\sigma^2/\sigma^2\sim\chi^2_{n-1}$.

4. A $\chi^2_{n-1}$ variable has mean $n-1$ and variance $2(n-1)$, which gives the moments of $\hat\sigma^2$.

5. The bias $\sigma^2/n$ and the variance both tend to $0$, so $E(\hat\sigma^2-\sigma^2)^2\to0$ and Chebyshev's inequality gives convergence in probability.

:::

Intraday data therefore sharpen volatility estimates, which is why daily volatility is often computed from squared intraday returns. *Range-based* estimators use the open, high, low and close prices of each period: for driftless Brownian motion on a unit interval, $E(H-L)^2=4\log2\,\sigma^2$ for the high $H$ and low $L$ of the log price, so Parkinson's estimator $(H-L)^2/(4\log2)$ is unbiased and about $5.2$ times as efficient as the squared close-to-close return; Garman and Klass combine all four prices to reach an efficiency of about $7.4$.

::: {#def-poisson-jump-diffusion .definition name="Poisson jump diffusion"}

The *Poisson jump diffusion* adds jumps to geometric Brownian motion:
$$\frac{dS_t}{S_t}=\mu\,dt+\sigma\,dW_t+\gamma\sigma Z_t\,d\Pi_t,$$
where $\Pi$ is a Poisson process of rate $\lambda$ independent of $W$ and the jump sizes $Z_t$ are i.i.d. $N(0,1)$.

:::

Over one period the return is then a Poisson mixture of normal distributions, with heavier tails than a normal law. Its likelihood is a product of infinite sums; treating the number of jumps in each period as missing data, the EM algorithm fits it and estimates how many jumps each period contained.
