---
title: "Stationarity, Autocovariance and the Wold Decomposition"
sources: [mit18s096fin-8]
requires: [math/probability/estimation/linear-estimation]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 8 (Time Series Analysis), in our own wording; proofs written out in steps. The Wold theorem is stated without proof, as in the lecture. -->

A time series is a sequence of random variables $(X_t)_{t\in\mathbb Z}$ indexed by time. To estimate anything from one observed path we need the law of the series not to change over time; stationarity makes this precise.

::: {#def-stationary-time-series .definition name="Strict and covariance stationarity"}

A time series $(X_t)_{t\in\mathbb Z}$ is *strictly stationary* if for every $m\ge1$, all times $t_1,\dots,t_m$ and every shift $\tau\in\mathbb Z$
$$(X_{t_1+\tau},\dots,X_{t_m+\tau})\overset{d}{=}(X_{t_1},\dots,X_{t_m}).$$
It is *covariance stationary* (weakly stationary) if $E X_t^2<\infty$ and
$$E X_t=\mu,\qquad \mathrm{Cov}(X_t,X_{t+h})=\gamma(h)\quad\text{for all }t,h,$$
with $\mu$ and $\gamma$ not depending on $t$. Then $\gamma$ is the *autocovariance function* and
$$\rho(h)=\frac{\gamma(h)}{\gamma(0)}$$
the *autocorrelation function* (ACF).

:::

A strictly stationary series with finite second moments is covariance stationary. The converse fails in general but holds for Gaussian series, whose finite-dimensional laws are fixed by means and covariances.

::: {#prp-autocovariance-properties .proposition name="Properties of the autocovariance"}

The autocovariance $\gamma$ of a covariance stationary series satisfies

1. $\gamma(-h)=\gamma(h)$ and $|\gamma(h)|\le\gamma(0)$;
2. $\gamma$ is positive semidefinite: for all $n$, times $t_1,\dots,t_n$ and reals $a_1,\dots,a_n$,
$$\sum_{i,j}a_ia_j\gamma(t_i-t_j)\ge0 .$$

:::

::: {.proof}

1. $\gamma(-h)=\mathrm{Cov}(X_{t},X_{t-h})=\mathrm{Cov}(X_{t-h},X_{t})=\gamma(h)$ by stationarity (shift by $h$).

2. By the Cauchy–Schwarz inequality, $|\mathrm{Cov}(X_t,X_{t+h})|\le\sqrt{\mathrm{Var}X_t\,\mathrm{Var}X_{t+h}}=\gamma(0)$.

3. $\sum_{i,j}a_ia_j\gamma(t_i-t_j)=\mathrm{Var}\big(\sum_ia_iX_{t_i}\big)\ge0$.

:::

::: {#def-white-noise-sequence .definition name="White noise, lag operator"}

A series $(\varepsilon_t)$ is *white noise*, written $\varepsilon_t\sim\mathrm{WN}(0,\sigma^2)$, if
$$E\varepsilon_t=0,\qquad E\varepsilon_t^2=\sigma^2,\qquad E\varepsilon_t\varepsilon_s=0\ (s\ne t).$$
The *lag operator* $L$ acts on series by $LX_t=X_{t-1}$, so $L^kX_t=X_{t-k}$. A polynomial or power series $\psi(L)=\sum_{k\ge0}\psi_kL^k$ acts by $\psi(L)X_t=\sum_k\psi_kX_{t-k}$, and the *difference operator* is $\Delta=1-L$.

:::

::: {#prp-linear-process .proposition name="Linear processes are stationary"}

Let $\varepsilon_t\sim\mathrm{WN}(0,\sigma^2)$ and $\sum_{k\ge0}\psi_k^2<\infty$. Then $X_t=\mu+\sum_{k\ge0}\psi_k\varepsilon_{t-k}$ converges in mean square, and $(X_t)$ is covariance stationary with
$$E X_t=\mu,\qquad \gamma(h)=\sigma^2\sum_{k\ge0}\psi_k\psi_{k+h}\quad(h\ge0).$$

:::

::: {.proof}

1. The partial sums $S_n=\sum_{k=0}^n\psi_k\varepsilon_{t-k}$ satisfy $E(S_m-S_n)^2=\sigma^2\sum_{k=n+1}^m\psi_k^2\to0$, because the terms are uncorrelated. So $(S_n)$ is Cauchy in $L^2$ and converges in mean square.

2. Expectation and covariance are continuous in $L^2$, so they can be computed term by term: $E X_t=\mu$, and
$$\mathrm{Cov}(X_{t+h},X_t)=\sum_{j,k}\psi_j\psi_kE(\varepsilon_{t+h-j}\varepsilon_{t-k})=\sigma^2\sum_k\psi_{k+h}\psi_k,$$
since only the terms with $j=k+h$ survive.

3. This does not depend on $t$, so the series is covariance stationary.

:::

::: {#thm-wold-decomposition .theorem name="Wold decomposition"}

Every zero-mean covariance stationary series $(X_t)$ can be written as
$$X_t=\sum_{k\ge0}\psi_k\varepsilon_{t-k}+V_t,\qquad \psi_0=1,\ \sum_k\psi_k^2<\infty,$$
where $\varepsilon_t=X_t-\hat X_t$ is the *innovation*, the error of the best linear predictor $\hat X_t$ of $X_t$ from $X_{t-1},X_{t-2},\dots$; $\varepsilon_t\sim\mathrm{WN}(0,\sigma^2)$; $V_t$ is *linearly deterministic* (predicted without error by linear combinations of its own past); and $E\varepsilon_tV_s=0$ for all $s,t$.

:::

The coefficients $\psi_j=\partial X_t/\partial\varepsilon_{t-j}$ form the *impulse response function*: the effect on $X_t$ of a unit shock $j$ steps earlier. If $\psi(L)=\sum\psi_kL^k$ has an inverse power series, the series is *invertible* and $\psi(L)^{-1}X_t=\varepsilon_t$ is an autoregressive representation of infinite order. Wold's theorem is the reason finite ARMA models (@sec-math-statistics-time-series-arma-models) are a natural family: they approximate $\psi(L)$ by a ratio of two polynomials with few parameters.

::: {#fig-stationarity-and-wold-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.5cm,y=1.4cm]
\draw[->, muted] (-0.5,0) -- (11,0) node[lab, right] {$h$};
\draw[->, muted] (0,-0.9) -- (0,1.2) node[lab, above] {$\rho(h)$};
\node[tick, left] at (0,1) {$1$};
\foreach \h in {0,...,10} {\draw[emph, primary] (\h,0) -- (\h,{0.7^\h}); \node[small vertex] at (\h,{0.7^\h}) {};}
\node[lab, primary] at (6,0.6) {$\phi=0.7$};
\foreach \h in {1,...,10} {\draw[emph, secondary] (\h+0.3,0) -- (\h+0.3,{(-0.7)^\h});}
\node[lab, secondary] at (6,-0.6) {$\phi=-0.7$};
\end{tikzpicture}
\end{center}
```

The ACF $\rho(h)=\phi^{h}$ of the linear process with $\psi_k=\phi^k$ (an AR(1) series): geometric decay for $\phi=0.7$, decay with alternating sign for $\phi=-0.7$ (bars shifted right).

:::

::: {#exm-random-walk-not-stationary .example name="The random walk is not stationary"}

Let $X_0=0$ and $X_t=X_{t-1}+\varepsilon_t$ for $t\ge1$ with $\varepsilon_t\sim\mathrm{WN}(0,\sigma^2)$. Then $X_t=\sum_{s=1}^t\varepsilon_s$, so $\mathrm{Var}X_t=t\sigma^2$ grows with $t$, and for $0\le j<t$
$$\mathrm{Cov}(X_t,X_{t-j})=(t-j)\sigma^2,\qquad \mathrm{Corr}(X_t,X_{t-j})=\sqrt{1-j/t}.$$
The variance depends on $t$, so the walk is not covariance stationary; its differences $\Delta X_t=\varepsilon_t$ are.

:::
