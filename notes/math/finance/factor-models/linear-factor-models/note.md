---
title: "Linear Factor Models: Macroeconomic and Fundamental"
sources: [mit18s096fin-15]
requires: [math/finance/portfolio-theory/risk-free-asset-and-capm, math/statistics/time-series/vector-autoregression]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 15 (Factor Models: linear factor model, single-index model, macroeconomic and fundamental factor models), in our own wording; proofs written out in steps. The parameter count in the example is ours. -->

Returns on many assets move together because they respond to a few common influences: the market, interest rates, industry conditions. A factor model writes each return as exposure to these common factors plus a part specific to the asset.

::: {#def-linear-factor-model .definition name="Linear factor model"}

For $m$ assets with returns $\mathbf x_t\in\mathbb R^m$ in periods $t=1,\dots,T$, a *linear factor model with $K$ factors* is
$$\mathbf x_t=\boldsymbol\alpha+B\mathbf f_t+\boldsymbol\varepsilon_t,$$
where $\boldsymbol\alpha\in\mathbb R^m$ are intercepts, $B\in\mathbb R^{m\times K}$ is the matrix of *factor loadings* (row $\boldsymbol\beta_i^{\mathsf T}$ for asset $i$), $\mathbf f_t\in\mathbb R^K$ are the *common factors*, covariance stationary with mean $\boldsymbol\mu_f$ and covariance $\Omega_f$, and $\boldsymbol\varepsilon_t$ are the *specific returns*: white noise with diagonal covariance $\Psi=\mathrm{diag}(\sigma_1^2,\dots,\sigma_m^2)$, uncorrelated with the factors at all leads and lags.

:::

::: {#prp-factor-covariance .proposition name="Covariance implied by a factor model"}

In a linear factor model
$$E\mathbf x_t=\boldsymbol\alpha+B\boldsymbol\mu_f,\qquad \Sigma_x=\mathrm{Cov}(\mathbf x_t)=B\Omega_fB^{\mathsf T}+\Psi .$$
A portfolio $\mathbf w$ has variance $\mathbf w^{\mathsf T}B\Omega_fB^{\mathsf T}\mathbf w+\sum_iw_i^2\sigma_i^2$: *systematic* risk from its factor exposures $B^{\mathsf T}\mathbf w$ plus *specific* risk.

:::

::: {.proof}

1. Take expectations: $E\boldsymbol\varepsilon_t=\mathbf 0$.

2. $\mathbf x_t-E\mathbf x_t=B(\mathbf f_t-\boldsymbol\mu_f)+\boldsymbol\varepsilon_t$, and the two terms are uncorrelated, so the covariance is $B\Omega_fB^{\mathsf T}+\Psi$.

3. The portfolio variance is $\mathbf w^{\mathsf T}\Sigma_x\mathbf w$, and $\mathbf w^{\mathsf T}\Psi\mathbf w=\sum_iw_i^2\sigma_i^2$ because $\Psi$ is diagonal.

:::

For an equally weighted portfolio of many assets, the specific part $\frac1{m^2}\sum_i\sigma_i^2$ is of order $1/m$ and vanishes, while the systematic part stays: diversification removes specific risk only.

::: {#exm-factor-parameter-count .example name="Fewer parameters to estimate"}

For $m=500$ stocks an unrestricted covariance matrix has $m(m+1)/2=125{,}250$ parameters, more than the number of daily returns in decades of data. A model with $K=10$ factors needs $mK=5{,}000$ loadings, $K(K+1)/2=55$ factor covariances and $m=500$ specific variances, $5{,}555$ in all, and the resulting $\hat\Sigma_x$ is positive definite whenever each $\hat\sigma_i^2>0$.

:::

The models differ in what is observed. In a *macroeconomic* model the factors are observed series and the loadings are estimated; in a *fundamental* model the loadings are observed asset attributes and the factors are estimated; in a *statistical* model both are latent (@sec-math-finance-factor-models-statistical-factor-models).

::: {#def-single-index-model .definition name="Sharpe's single-index model and macroeconomic models"}

In *Sharpe's single-index model*, $K=1$ and the factor is the excess return $R_{M,t}$ of a market index: $x_{i,t}=\alpha_i+\beta_iR_{M,t}+\varepsilon_{i,t}$ for excess returns $x_{i,t}$, so $\Sigma_x=\sigma_M^2\boldsymbol\beta\boldsymbol\beta^{\mathsf T}+\Psi$. A *macroeconomic factor model* uses $K$ observed series such as market return, inflation, industrial production growth, interest-rate changes and credit spreads (Chen, Roll and Ross 1986). In both, each asset's $(\alpha_i,\boldsymbol\beta_i)$ is estimated by a *time-series regression* of $x_{i,1},\dots,x_{i,T}$ on $\mathbf f_1,\dots,\mathbf f_T$, and
$$\hat\sigma_i^2=\frac{\hat{\boldsymbol\varepsilon}_i^{\mathsf T}\hat{\boldsymbol\varepsilon}_i}{T-K-1},\qquad \hat\Sigma_x=\hat B\hat\Omega_f\hat B^{\mathsf T}+\hat\Psi$$
with $\hat\Omega_f$ the sample covariance of the factors.

:::

All $m$ regressions share the same regressors, so by @thm-var-equation-ols separate least squares equals generalised least squares for the system even when the specific returns are correlated across assets; by the Gauss–Markov theorem the estimates are best linear unbiased.

::: {#def-fundamental-factor-model .definition name="Fundamental (cross-sectional) factor models"}

In a *fundamental factor model* the loadings are known attributes of the assets at each date: industry membership indicators, size, value ratios, momentum. With $\boldsymbol\alpha=\mathbf 0$, the factor realisations are estimated period by period from the *cross-sectional regression* of $\mathbf x_t$ on $B$:
$$\hat{\mathbf f}_t=(B^{\mathsf T}B)^{-1}B^{\mathsf T}\mathbf x_t,$$
or by weighted least squares with weights $1/\hat\sigma_i^2$, since $\Psi$ is not a multiple of $I$. This is the BARRA approach. The Fama–French approach instead defines each factor return as the return of a long–short portfolio, long the top and short the bottom quintile of assets sorted on the attribute, and then estimates loadings by time-series regression.

:::

::: {#prp-industry-factor-averages .proposition name="Industry factors are industry averages"}

If each asset belongs to exactly one of $K$ industries and $\beta_{ik}=1$ when asset $i$ is in industry $k$ (else $0$), then the least squares factor estimate $\hat f_{k,t}$ is the average return at time $t$ of the $m_k$ assets in industry $k$.

:::

::: {.proof}

1. Column $k$ of $B$ is the indicator of industry $k$; distinct columns have disjoint supports, so $B^{\mathsf T}B=\mathrm{diag}(m_1,\dots,m_K)$.

2. $(B^{\mathsf T}\mathbf x_t)_k=\sum_{i\in k}x_{i,t}$.

3. Hence $\hat f_{k,t}=\frac1{m_k}\sum_{i\in k}x_{i,t}$.

:::

::: {#fig-linear-factor-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.5cm,y=1cm]
\foreach \k/\n in {1/{$f_1$: market},2/{$f_2$: rates}} \node[hl box] (f\k) at ({1.5*\k},2) {\n};
\foreach \i in {1,...,5} {\node[box] (x\i) at ({0.75*\i},0) {$x_{\i}$}; \node[lab] (e\i) at ({0.75*\i},-1) {$\varepsilon_{\i}$}; \draw[->, faint] (e\i) -- (x\i);}
\foreach \i in {1,...,5} \draw[->] (f1) -- (x\i);
\foreach \i in {2,4,5} \draw[->] (f2) -- (x\i);
\end{tikzpicture}
\end{center}
```

A factor model as a diagram: a few common factors (highlighted) feed many asset returns through the loadings, and each return adds its own uncorrelated specific term. All correlation between assets passes through the factors.

:::
