---
title: "ARIMA Models and Unit-Root Tests"
sources: [mit18s096fin-8]
requires: [math/statistics/time-series/arma-models]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 8 (Time Series Analysis), in our own wording; proofs written out in steps. The lecture states the Dickey–Fuller limit loosely; the limits here are the standard ones (Dickey and Fuller 1979), stated without proof. The figure uses one simulated path of each model (seed 3). -->

Many economic and financial series (price levels, exchange rates, GDP) wander without returning to a fixed mean. Two ways to model this lead to different forecasts: a deterministic trend plus stationary noise, or a *stochastic trend* that differencing removes.

::: {#def-integrated-process .definition name="Trend-stationary and integrated series, ARIMA"}

A series is *trend-stationary* if $X_t=a+bt+Y_t$ with $(Y_t)$ covariance stationary. It is *integrated of order $d$*, written $I(d)$, if $\Delta^dX_t=(1-L)^dX_t$ is covariance stationary while $\Delta^{d-1}X_t$ is not. It follows an *ARIMA$(p,d,q)$ model* if $\Delta^dX_t$ follows a stationary ARMA$(p,q)$ model (@def-arma):
$$\phi(L)(1-L)^dX_t=c+\theta(L)\varepsilon_t .$$

:::

The random walk $X_t=X_{t-1}+\varepsilon_t$ is $I(1)$: it is ARIMA$(0,1,0)$, and its AR polynomial $1-z$ has a *unit root* $z=1$.

::: {#prp-differencing-trends .proposition name="Differencing removes polynomial trends"}

1. If $X_t=a+bt+Y_t$ with $(Y_t)$ stationary, then $\Delta X_t=b+\Delta Y_t$ is stationary with mean $b$. More generally $\Delta^d$ turns a polynomial trend of degree $d$ into a constant.
2. If $(Y_t)$ is a causal AR(1) series, then $\Delta Y_t=(1-L)(1-\phi L)^{-1}\varepsilon_t$ has an MA polynomial with a root on the unit circle, so it is not invertible: differencing a trend-stationary series *over-differences* it.

:::

::: {.proof}

1. $\Delta(a+bt)=b$, and $\Delta Y_t=Y_t-Y_{t-1}$ is covariance stationary: its mean is $0$ and $\mathrm{Cov}(\Delta Y_{t+h},\Delta Y_t)=2\gamma_Y(h)-\gamma_Y(h+1)-\gamma_Y(h-1)$ does not depend on $t$. For degree $d$, each application of $\Delta$ lowers the degree of a polynomial in $t$ by one.

2. $\Delta Y_t=(1-L)\psi(L)\varepsilon_t$ with $\psi(L)=(1-\phi L)^{-1}$; the factor $1-L$ vanishes at $z=1$, so $(1-z)\psi(z)$ has the root $z=1$ and cannot be inverted by a power series converging on $|z|\le1$.

:::

::: {#fig-arima-and-unit-roots-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.32cm]
\draw[->, muted] (0,0) -- (9.4,0) node[lab, right] {$t$};
\draw[->, muted] (0,-5.2) -- (0,7.6);
\draw[faint, dashed] (0,0) -- (9,6);
\draw[emph, secondary] plot coordinates {(0.00,0.06) (0.15,0.91) (0.30,0.45) (0.45,1.14) (0.60,1.09) (0.75,1.03) (0.90,2.27) (1.05,2.47) (1.20,2.54) (1.35,3.08) (1.50,3.85) (1.65,3.93) (1.80,4.39) (1.95,3.9) (2.10,3.78) (2.25,3.62) (2.40,2.92) (2.55,2.12) (2.70,1.24) (2.85,1.2) (3.00,1.19) (3.15,1.1) (3.30,1.24) (3.45,0.54) (3.60,0.59) (3.75,0.84) (3.90,1.39) (4.05,0.98) (4.20,0.84) (4.35,-0.27) (4.50,-0.47) (4.65,-1.69) (4.80,-2.44) (4.95,-1.68) (5.10,-2.9) (5.25,-2.32) (5.40,-2.03) (5.55,-2.11) (5.70,-1.74) (5.85,-1.32) (6.00,-0.59) (6.15,-0.63) (6.30,-0.89) (6.45,-1.15) (6.60,-1.64) (6.75,-1.57) (6.90,-1.94) (7.05,-1.2) (7.20,-2.22) (7.35,-2.78) (7.50,-3.25) (7.65,-4.4) (7.80,-3.16) (7.95,-4.51) (8.10,-4.58) (8.25,-4.79) (8.40,-3.7) (8.55,-4.79) (8.70,-4.05) (8.85,-4.39) (9.00,-4.38)};
\draw[emph, primary] plot coordinates {(0.00,0.06) (0.15,0.22) (0.30,0.04) (0.45,0.03) (0.60,0.02) (0.75,0.79) (0.90,0.39) (1.05,-0.06) (1.20,1.41) (1.35,0.65) (1.50,1.31) (1.65,0.46) (1.80,0.08) (1.95,0.44) (2.10,0.78) (2.25,0.6) (2.40,-0.11) (2.55,1.49) (2.70,1.54) (2.85,1.75) (3.00,0.95) (3.15,1.72) (3.30,1.16) (3.45,2.1) (3.60,1.83) (3.75,0.77) (3.90,1.64) (4.05,3.36) (4.20,2.55) (4.35,2.67) (4.50,2.38) (4.65,1.47) (4.80,2.25) (4.95,1.7) (5.10,2.29) (5.25,3.69) (5.40,3.67) (5.55,3.47) (5.70,3.73) (5.85,2.65) (6.00,3.57) (6.15,3.52) (6.30,3.34) (6.45,2.68) (6.60,4.18) (6.75,5.07) (6.90,3.98) (7.05,4.34) (7.20,3.3) (7.35,4.43) (7.50,4.74) (7.65,6.11) (7.80,5.27) (7.95,5.18) (8.10,5.69) (8.25,5.5) (8.40,6.05) (8.55,6.59) (8.70,6.87) (8.85,7.08) (9.00,6.42)};
\node[lab, primary, anchor=west] at (9.1,6.4) {trend-stationary};
\node[lab, secondary, anchor=west] at (9.1,-4.4) {random walk with drift};
\end{tikzpicture}
\end{center}
```

Both series have the same drift $0.1$ per step (dashed line). The trend-stationary series (AR(1) noise around the line) keeps returning to the trend; the random walk with drift accumulates its shocks and can drift far from it.

:::

To decide between the two, one tests for a unit root.

::: {#def-dickey-fuller-test .definition name="Dickey–Fuller test"}

Fit $X_t=\phi X_{t-1}+\varepsilon_t$ by least squares to $X_0,\dots,X_T$ and let $t_{\phi=1}=(\hat\phi-1)/\widehat{\mathrm{se}}(\hat\phi)$ be the usual $t$-statistic. The *Dickey–Fuller test* of
$$H_0:\phi=1\ \ (\text{unit root})\qquad\text{against}\qquad H_1:|\phi|<1\ \ (\text{stationary})$$
rejects $H_0$ when $t_{\phi=1}$ is below the lower $\alpha$-quantile of its null distribution, the *Dickey–Fuller distribution* (5% critical value about $-1.95$; about $-2.86$ when a constant is fitted and $-3.41$ with a constant and a linear trend). The *augmented* test (ADF) adds lagged differences $\Delta X_{t-1},\dots,\Delta X_{t-k}$ to the regression to absorb short-run correlation.

:::

::: {#thm-dickey-fuller-limits .theorem name="Limits under stationarity and under a unit root"}

1. If $|\phi|<1$ and $\varepsilon_t$ are i.i.d. with variance $\sigma^2$, then $\sqrt T(\hat\phi-\phi)\xrightarrow{d}N(0,1-\phi^2)$.
2. If $\phi=1$, then with a standard Brownian motion $W$
$$T(\hat\phi-1)\xrightarrow{d}\frac{W(1)^2-1}{2\int_0^1W(s)^2ds},\qquad t_{\phi=1}\xrightarrow{d}\frac{W(1)^2-1}{2\sqrt{\int_0^1W(s)^2ds}} .$$

:::

Under a unit root $\hat\phi$ converges at rate $1/T$ (it is *super-consistent*) rather than $1/\sqrt T$, and the $t$-statistic is not asymptotically normal: it is skewed to the left, so normal critical values would reject a true unit root too often. Tests with the opposite null hypothesis, stationarity, also exist (KPSS); using both guards against the low power of unit-root tests near $\phi=1$.
