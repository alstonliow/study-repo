---
title: "ARCH and GARCH Models"
sources: [mit18s096fin-9]
requires: [math/statistics/time-series/volatility-estimation, math/statistics/time-series/arma-estimation]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 9 (Volatility Modeling, second half: ARCH and GARCH), in our own wording; proofs written out in steps. The ARCH(1) moment computation is Problem Set 5, problem 3, written out here. -->

Returns of financial assets are nearly uncorrelated, yet large moves cluster: a large squared return tends to be followed by another. ARCH and GARCH models make the conditional variance a function of the past, which produces this *volatility clustering* and heavier tails than a normal law.

::: {#def-arch-garch .definition name="ARCH and GARCH"}

Let $\mathcal F_{t-1}$ be the information up to time $t-1$ and $y_t=\mu_t+\varepsilon_t$ a return with conditional mean $\mu_t$. In an *ARCH$(p)$ model* (Engle 1982)
$$\varepsilon_t=\sigma_tZ_t,\qquad \sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_i\varepsilon_{t-i}^2,$$
with $Z_t$ i.i.d., $EZ_t=0$, $EZ_t^2=1$, $Z_t$ independent of $\mathcal F_{t-1}$, and $\alpha_0>0$, $\alpha_i\ge0$. A *GARCH$(p,q)$ model* (Bollerslev 1986) adds lagged variances:
$$\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_i\varepsilon_{t-i}^2+\sum_{j=1}^q\beta_j\sigma_{t-j}^2,\qquad \beta_j\ge0 .$$
Then $E(\varepsilon_t\mid\mathcal F_{t-1})=0$ and $\mathrm{Var}(\varepsilon_t\mid\mathcal F_{t-1})=\sigma_t^2$: the noise is *conditionally heteroscedastic*.

:::

::: {#prp-garch-arma .proposition name="Squared GARCH(1,1) noise is ARMA(1,1)"}

In a GARCH(1,1) model put $u_t=\varepsilon_t^2-\sigma_t^2$. Then $E(u_t\mid\mathcal F_{t-1})=0$ and
$$\varepsilon_t^2=\alpha_0+(\alpha_1+\beta_1)\varepsilon_{t-1}^2+u_t-\beta_1u_{t-1}.$$
If $\alpha_1+\beta_1<1$, the unconditional variance is
$$\sigma_*^2=E\varepsilon_t^2=\frac{\alpha_0}{1-\alpha_1-\beta_1},$$
and the forecasts revert to it geometrically: $E(\sigma_{t+h}^2\mid\mathcal F_t)-\sigma_*^2=(\alpha_1+\beta_1)^{h-1}(\sigma_{t+1}^2-\sigma_*^2)$ for $h\ge1$.

:::

::: {.proof}

1. $E(\varepsilon_t^2\mid\mathcal F_{t-1})=\sigma_t^2E(Z_t^2)=\sigma_t^2$, so $E(u_t\mid\mathcal F_{t-1})=0$.

2. Substitute $\sigma_t^2=\varepsilon_t^2-u_t$ and $\sigma_{t-1}^2=\varepsilon_{t-1}^2-u_{t-1}$ into $\sigma_t^2=\alpha_0+\alpha_1\varepsilon_{t-1}^2+\beta_1\sigma_{t-1}^2$ and rearrange.

3. Take expectations in a stationary solution: $m=\alpha_0+(\alpha_1+\beta_1)m$ for $m=E\varepsilon_t^2$, since $Eu_t=0$. Solve for $m$.

4. For $h\ge2$, $E(\sigma_{t+h}^2\mid\mathcal F_t)=\alpha_0+(\alpha_1+\beta_1)E(\sigma_{t+h-1}^2\mid\mathcal F_t)$, because $E(\varepsilon_{t+h-1}^2\mid\mathcal F_t)=E(\sigma_{t+h-1}^2\mid\mathcal F_t)$ by step 1 and the tower property. Subtract $\sigma_*^2=\alpha_0+(\alpha_1+\beta_1)\sigma_*^2$ and iterate down to $h=1$, where $\sigma_{t+1}^2$ is known at time $t$.

:::

By the same substitution an ARCH$(p)$ model makes $\varepsilon_t^2$ an AR$(p)$ series with innovations $u_t$, and a GARCH$(p,q)$ model makes it ARMA$(\max(p,q),q)$; stationarity requires $\sum\alpha_i+\sum\beta_j<1$. Volatility therefore mean-reverts like an AR(1) series with coefficient $\alpha_1+\beta_1$, which in daily equity data is typically close to $1$.

::: {#fig-arch-and-garch-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.28cm,y=0.9cm]
\draw[->, muted] (0,0) -- (42,0) node[lab, right] {$h$};
\draw[->, muted] (0,0) -- (0,4.4) node[lab, above] {$E(\sigma^2_{t+h}\mid\mathcal F_t)$};
\draw[faint, dashed] (0,1) -- (40,1) node[lab, right] {$\sigma_*^2$};
\draw[emph, primary, domain=1:40, samples=40] plot (\x,{1+3*0.95^(\x-1)});
\draw[emph, secondary, domain=1:40, samples=40] plot (\x,{1+3*0.8^(\x-1)});
\node[lab, primary, anchor=west] at (22,2.3) {$\alpha_1+\beta_1=0.95$};
\node[lab, secondary, anchor=west] at (8,1.4) {$0.8$};
\foreach \h in {10,20,30,40} \node[tick, below] at (\h,0) {$\h$};
\end{tikzpicture}
\end{center}
```

GARCH(1,1) variance forecasts after a shock that set $\sigma_{t+1}^2=4\sigma_*^2$: the excess decays like $(\alpha_1+\beta_1)^{h-1}$, slowly when persistence is high.

:::

::: {#prp-arch-kurtosis .proposition name="ARCH(1) has heavier tails than its innovations"}

In a stationary ARCH(1) model with $EZ_t^3=0$, $EZ_t^4=\kappa$ and $\kappa\alpha_1^2<1$,
$$E\varepsilon_t^2=\frac{\alpha_0}{1-\alpha_1},\qquad E\varepsilon_t^4=\frac{\kappa\alpha_0^2(1+\alpha_1)}{(1-\alpha_1)(1-\kappa\alpha_1^2)},\qquad \frac{E\varepsilon_t^4}{(E\varepsilon_t^2)^2}=\kappa\,\frac{1-\alpha_1^2}{1-\kappa\alpha_1^2}.$$
For $\kappa>1$ (for instance $\kappa=3$, normal $Z_t$) and $\alpha_1>0$ the kurtosis of $\varepsilon_t$ exceeds $\kappa$.

:::

::: {.proof}

1. $E\varepsilon_t^2=E\sigma_t^2=\alpha_0+\alpha_1E\varepsilon_{t-1}^2$; stationarity gives $m_2=\alpha_0/(1-\alpha_1)$.

2. $E\varepsilon_t^4=E(\sigma_t^4)E(Z_t^4)=\kappa E(\alpha_0+\alpha_1\varepsilon_{t-1}^2)^2=\kappa(\alpha_0^2+2\alpha_0\alpha_1m_2+\alpha_1^2m_4)$, using independence of $Z_t$ from $\sigma_t$.

3. With stationarity, $m_4(1-\kappa\alpha_1^2)=\kappa\alpha_0^2\big(1+\tfrac{2\alpha_1}{1-\alpha_1}\big)=\kappa\alpha_0^2\tfrac{1+\alpha_1}{1-\alpha_1}$, the stated formula; it is finite and positive exactly when $\kappa\alpha_1^2<1$.

4. Dividing by $m_2^2=\alpha_0^2/(1-\alpha_1)^2$ gives $\kappa(1+\alpha_1)(1-\alpha_1)/(1-\kappa\alpha_1^2)$. This exceeds $\kappa$ iff $1-\alpha_1^2>1-\kappa\alpha_1^2$, i.e. iff $\kappa>1$ when $\alpha_1>0$.

:::

::: {#def-garch-estimation .definition name="Gaussian likelihood and the ARCH test"}

With $Z_t\sim N(0,1)$ and $\mu_t=c$, the parameters are estimated by maximising
$$\ell(c,\alpha,\beta)=-\frac12\sum_{t=1}^T\Big(\log(2\pi\sigma_t^2)+\frac{(y_t-c)^2}{\sigma_t^2}\Big),$$
where $\sigma_t^2$ is computed recursively from the data (by @prp-prediction-error-decomposition this is the exact conditional likelihood), subject to $\alpha_i,\beta_j\ge0$ and $\sum\alpha_i+\sum\beta_j<1$. If $Z_t$ is not normal the same maximiser is a *quasi-maximum likelihood* estimator. To test $H_0:\alpha_1=\dots=\alpha_p=0$ (no ARCH effect), regress $\hat\varepsilon_t^2$ on $1,\hat\varepsilon_{t-1}^2,\dots,\hat\varepsilon_{t-p}^2$; the *Lagrange multiplier statistic* $TR^2$ is approximately $\chi^2_p$ under $H_0$.

:::

A fitted model is checked through the standardised residuals $\hat\varepsilon_t/\hat\sigma_t$: they and their squares should be uncorrelated, and their distribution should match the assumed law of $Z_t$ (QQ plots, Jarque–Bera or Kolmogorov–Smirnov tests). Heavy tails that remain are often handled with Student-$t$ innovations; asymmetric responses to positive and negative returns with EGARCH or threshold GARCH.
