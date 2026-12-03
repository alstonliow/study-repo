---
title: "ARMA Models"
sources: [mit18s096fin-8]
requires: [math/statistics/time-series/stationarity-and-wold]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 8 (Time Series Analysis), in our own wording; proofs written out in steps. The lecture gives Var X_t = σ²/(1−φ) for AR(1); the correct value σ²/(1−φ²) is used here. The ARMA(1,1) formulas follow Problem Set 4 and were checked numerically. -->

ARMA models describe a stationary series by a finite linear recursion driven by white noise $\varepsilon_t\sim\mathrm{WN}(0,\sigma^2)$ (@def-white-noise-sequence).

::: {#def-arma .definition name="AR, MA and ARMA models"}

With the lag operator $L$, let
$$\phi(L)=1-\phi_1L-\dots-\phi_pL^p,\qquad \theta(L)=1+\theta_1L+\dots+\theta_qL^q .$$
A series $(X_t)$ follows an *ARMA$(p,q)$ model* with mean $\mu$ if
$$\phi(L)(X_t-\mu)=\theta(L)\varepsilon_t,$$
that is, $X_t-\mu=\sum_{i=1}^p\phi_i(X_{t-i}-\mu)+\varepsilon_t+\sum_{j=1}^q\theta_j\varepsilon_{t-j}$. The case $q=0$ is the *autoregression* AR$(p)$, the case $p=0$ the *moving average* MA$(q)$. Writing $X_t=c+\sum_i\phi_iX_{t-i}+\dots$, the intercept is $c=\phi(1)\mu$.

:::

::: {#thm-ar-stationarity .theorem name="Causal stationary solution of an ARMA equation"}

If the *characteristic polynomial* $\phi(z)$ has no root in the closed unit disc $|z|\le1$, then $\phi(z)^{-1}\theta(z)=\sum_{k\ge0}\psi_kz^k$ for $|z|\le1$ with $\sum_k|\psi_k|<\infty$, and
$$X_t=\mu+\sum_{k\ge0}\psi_k\varepsilon_{t-k}$$
is a covariance stationary solution of the ARMA equation, the *causal* solution.

:::

::: {.proof}

1. Factor $\phi(z)=\prod_{j=1}^p(1-z/\lambda_j)$ over its roots $\lambda_j$, all with $|\lambda_j|>1$.

2. For each $j$, $(1-z/\lambda_j)^{-1}=\sum_{k\ge0}\lambda_j^{-k}z^k$, and $\sum_k|\lambda_j|^{-k}<\infty$ because $|1/\lambda_j|<1$.

3. A product of absolutely summable power series is absolutely summable (Cauchy product), so $\phi(z)^{-1}\theta(z)=\sum_k\psi_kz^k$ with $\sum_k|\psi_k|<\infty$, hence $\sum\psi_k^2<\infty$.

4. By @prp-linear-process, $X_t=\mu+\psi(L)\varepsilon_t$ is covariance stationary. Applying $\phi(L)$ term by term (allowed because the coefficients are absolutely summable) gives $\phi(L)(X_t-\mu)=\phi(L)\psi(L)\varepsilon_t=\theta(L)\varepsilon_t$.

:::

If $\phi$ has a root on the unit circle there is no stationary solution (the random walk, $\phi(z)=1-z$, is the example in @exm-random-walk-not-stationary). Likewise the MA part is *invertible*, $\varepsilon_t=\theta(L)^{-1}\phi(L)(X_t-\mu)$, when $\theta$ has no root in $|z|\le1$.

::: {#exm-ar1 .example name="AR(1)"}

For $X_t-\mu=\phi(X_{t-1}-\mu)+\varepsilon_t$ the root of $1-\phi z$ is $1/\phi$, so the model is stationary when $|\phi|<1$. Then $\psi_k=\phi^k$ and by @prp-linear-process
$$\gamma(0)=\frac{\sigma^2}{1-\phi^2},\qquad \gamma(h)=\phi^{h}\gamma(0),\qquad \rho(h)=\phi^{h}\quad(h\ge0).$$
For $0<\phi<1$ the series reverts to $\mu$ geometrically; for $-1<\phi<0$ it reverts with oscillation; $\phi=1$ is a random walk and $|\phi|>1$ explodes. Mean-reverting interest rates and valuation ratios are often modelled this way.

:::

::: {#prp-ma-autocovariance .proposition name="Autocovariance of MA(q)"}

For $X_t=\mu+\theta(L)\varepsilon_t$ with $\theta_0=1$,
$$\gamma(h)=\sigma^2\sum_{k=0}^{q-h}\theta_k\theta_{k+h}\quad(0\le h\le q),\qquad \gamma(h)=0\quad(h>q).$$

:::

::: {.proof}

1. This is @prp-linear-process with $\psi_k=\theta_k$ for $k\le q$ and $\psi_k=0$ for $k>q$.

2. The product $\psi_k\psi_{k+h}$ is non-zero only if $k+h\le q$, which is impossible for $h>q$.

:::

So the ACF of an MA$(q)$ series vanishes after lag $q$, while the ACF of an AR series decays geometrically. These two patterns are the main tool for choosing a model from the sample ACF.

::: {#thm-yule-walker .theorem name="Yule–Walker equations"}

Let $(X_t)$ be a causal stationary AR$(p)$ series. Then
$$\gamma(h)=\sum_{i=1}^p\phi_i\gamma(h-i)\quad(h\ge1),\qquad \gamma(0)=\sum_{i=1}^p\phi_i\gamma(i)+\sigma^2 .$$
In matrix form, $\Gamma_p\boldsymbol\phi=\boldsymbol\gamma_p$ with $\Gamma_p=(\gamma(i-j))_{i,j=1}^p$ and $\boldsymbol\gamma_p=(\gamma(1),\dots,\gamma(p))^{\mathsf T}$.

:::

::: {.proof}

1. Write $Y_t=X_t-\mu=\sum_i\phi_iY_{t-i}+\varepsilon_t$ and multiply by $Y_{t-h}$, $h\ge0$.

2. Take expectations: $E(Y_tY_{t-h})=\gamma(h)$ and $E(Y_{t-i}Y_{t-h})=\gamma(h-i)$.

3. By causality $Y_{t-h}=\sum_k\psi_k\varepsilon_{t-h-k}$ only involves noise up to time $t-h$, so $E(\varepsilon_tY_{t-h})=0$ for $h\ge1$ and $=\psi_0\sigma^2=\sigma^2$ for $h=0$.

4. Steps 2 and 3 give the two equations; the first for $h=1,\dots,p$ is the matrix form, using $\gamma(-j)=\gamma(j)$.

:::

Replacing $\gamma$ by sample autocovariances and solving gives the *Yule–Walker estimates* of $\phi_1,\dots,\phi_p$, a method-of-moments estimator. The recursion $\phi(L)\gamma(h)=0$ for $h\ge1$ is a linear difference equation: if the roots $z_1,\dots,z_p$ of $\phi$ are distinct, $\gamma(h)=\sum_jC_jz_j^{-h}$, so the ACF is a mixture of geometric decays and, for complex roots, damped oscillations.

::: {#fig-arma-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.45cm,y=1.3cm]
\draw[->, muted] (-0.5,0) -- (13,0) node[lab, right] {$h$};
\draw[->, muted] (0,-0.7) -- (0,1.2) node[lab, above] {$\rho(h)$};
\node[tick, left] at (0,1) {$1$};
\foreach \h/\r in {0/1,1/0.75,2/0.3,3/-0.09,4/-0.288,5/-0.2916,6/-0.1771,7/-0.0376,8/0.0612,9/0.096,10/0.0784,11/0.0366,12/-0.0032} {\draw[emph, primary] (\h,0) -- (\h,\r); \node[small vertex] at (\h,\r) {};}
\node[lab, primary, anchor=west] at (7,0.6) {AR(2): $\phi_1=1.2,\ \phi_2=-0.6$};
\end{tikzpicture}
\end{center}
```

ACF of an AR(2) series whose characteristic roots are complex ($\phi_1^2+4\phi_2<0$): a damped oscillation with damping factor $\sqrt{-\phi_2}\approx0.77$ per lag.

:::

::: {#exm-arma11 .example name="ARMA(1,1)"}

For $X_t-\phi X_{t-1}=\varepsilon_t+\theta\varepsilon_{t-1}$ with $|\phi|<1$, multiplying by $X_t$ and $X_{t-1}$ and using $E(\varepsilon_tX_t)=\sigma^2$, $E(\varepsilon_{t-1}X_t)=(\phi+\theta)\sigma^2$ gives
$$\gamma(0)=\sigma^2\frac{1+2\phi\theta+\theta^2}{1-\phi^2},\qquad \rho(1)=\phi+\frac{\theta\sigma^2}{\gamma(0)},\qquad \rho(h)=\phi\rho(h-1)\ (h\ge2).$$
With $\phi=0.5$, $\theta=0.4$ this is $\gamma(0)=1.56\sigma^2/0.75=2.08\sigma^2$ and $\rho(1)\approx0.692$, then $\rho(h)$ halves at each lag. In AR(1) the first autocorrelation equals the decay rate $\phi$; here they are separate. For instance $\phi>0$ with $\theta<-\phi$ gives $\rho(1)<0$ and then $\rho(h)=\phi^{h-1}\rho(1)<0$ at every lag, a slowly decaying negative ACF that no AR(1) model has.

:::
