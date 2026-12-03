---
title: "Estimation and Order Selection for ARMA Models"
sources: [mit18s096fin-8]
requires: [math/statistics/time-series/arma-models, math/statistics/linear-models/model-selection-criteria]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 8 (Time Series Analysis), in our own wording; proofs written out in steps. The example and figure come from one simulated AR(2) path (numpy seed 1, n = 400), computed by us. -->

Fitting an ARMA model means choosing the orders $(p,q)$ and estimating $\mu,\phi_1,\dots,\phi_p,\theta_1,\dots,\theta_q,\sigma^2$ from one observed path $x_1,\dots,x_n$. Under Gaussian noise the likelihood is available in closed form through one-step prediction errors.

::: {#prp-prediction-error-decomposition .proposition name="Prediction-error decomposition of the likelihood"}

Let $(X_t)$ be Gaussian and let $\hat X_{t\mid t-1}=E(X_t\mid X_1,\dots,X_{t-1})$ with prediction variance $v_t=\mathrm{Var}(X_t\mid X_1,\dots,X_{t-1})$. Then the joint density factorises as
$$\log f(x_1,\dots,x_n)=-\frac12\sum_{t=1}^n\Big(\log(2\pi v_t)+\frac{(x_t-\hat x_{t\mid t-1})^2}{v_t}\Big).$$

:::

::: {.proof}

1. By the chain rule for densities, $f(x_1,\dots,x_n)=\prod_{t=1}^nf(x_t\mid x_1,\dots,x_{t-1})$.

2. For a Gaussian vector the conditional law of $X_t$ given the past is normal with mean $\hat x_{t\mid t-1}$ (a linear function of the past) and a variance $v_t$ that does not depend on the observed values.

3. Taking logarithms of the normal densities and summing gives the formula.

:::

The predictions $\hat x_{t\mid t-1}$ and variances $v_t$ are computed recursively by writing the model in state-space form and running the Kalman filter (@sec-math-statistics-time-series-state-space-models). Maximising over the parameters gives the *exact* (full-information) maximum likelihood estimator, which uses the stationary law of the first observations. A simpler *conditional* likelihood treats the first values as fixed.

::: {#thm-ar-conditional-mle .theorem name="Conditional MLE of an AR model is least squares"}

For a Gaussian AR$(p)$ model $X_t=c+\sum_{i=1}^p\phi_iX_{t-i}+\varepsilon_t$, the likelihood conditional on $x_1,\dots,x_p$ is maximised by the least squares regression of $x_t$ on $(1,x_{t-1},\dots,x_{t-p})$, $t=p+1,\dots,n$, with
$$\hat\sigma^2=\frac1{n-p}\sum_{t=p+1}^n\Big(x_t-\hat c-\sum_i\hat\phi_ix_{t-i}\Big)^2 .$$

:::

::: {.proof}

1. Given $x_1,\dots,x_{t-1}$, $X_t\sim N(c+\sum_i\phi_ix_{t-i},\sigma^2)$, so here $v_t=\sigma^2$ for every $t>p$.

2. By @prp-prediction-error-decomposition the conditional log-likelihood is $-\frac{n-p}2\log(2\pi\sigma^2)-\frac1{2\sigma^2}\sum_{t>p}(x_t-c-\sum_i\phi_ix_{t-i})^2$.

3. For fixed $\sigma^2$ this is maximised by minimising the sum of squares, which is least squares on the lagged regressors.

4. Setting the derivative in $\sigma^2$ to zero gives $\hat\sigma^2$ as the mean squared residual.

:::

With an MA part the innovations $\varepsilon_t=\theta(L)^{-1}\phi(L)(X_t-\mu)$ depend non-linearly on $\theta$, and the (conditional) likelihood, computed with $\varepsilon_t=0$ for $t\le0$, is maximised numerically.

::: {#def-arma-order-selection .definition name="Order selection criteria"}

Let $\tilde\sigma^2(p,q)$ be the maximum likelihood estimate of the innovation variance of the fitted ARMA$(p,q)$ model. Among $0\le p\le p_{\max}$, $0\le q\le q_{\max}$ choose the pair minimising
$$\mathrm{AIC}=\log\tilde\sigma^2+\frac{2(p+q)}n,\qquad \mathrm{BIC}=\log\tilde\sigma^2+\frac{(p+q)\log n}n,\qquad \mathrm{HQ}=\log\tilde\sigma^2+\frac{2(p+q)\log\log n}n .$$

:::

These are the Gaussian forms of the criteria in @def-aic-bic, divided by $n$. BIC and HQ penalise extra parameters more as $n$ grows and choose the true order with probability tending to one; AIC tends to choose too large an order but often predicts well.

::: {#exm-ar2-order-selection .example name="Choosing the order of a simulated AR(2)"}

We simulated $n=400$ values of $X_t=1.2X_{t-1}-0.6X_{t-2}+\varepsilon_t$ and fitted AR$(p)$ by least squares on the last 392 values for $p=0,\dots,8$. Both AIC and BIC are smallest at $p=2$, with estimates $\hat\phi_1=1.09$, $\hat\phi_2=-0.50$. Beyond $p=2$ the residual variance barely drops, so AIC rises slowly and BIC (with the larger penalty $\log 392\approx6$ per parameter) rises faster.

:::

::: {#fig-arma-estimation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.9cm,y=12cm]
\draw[->, muted] (0.5,-0.17) -- (8.6,-0.17) node[lab, right] {$p$};
\draw[->, muted] (0.5,-0.17) -- (0.5,0.17);
\foreach \p in {1,...,8} \node[tick, below] at (\p,-0.17) {$\p$};
\foreach \y in {-0.15,0,0.15} \node[tick, left] at (0.5,\y) {$\y$};
\draw[emph, primary] plot[mark=*, mark size=1.2pt] coordinates {(1,0.1321) (2,-0.1569) (3,-0.1526) (4,-0.1502) (5,-0.1452) (6,-0.1414) (7,-0.1367) (8,-0.1337)};
\draw[emph, secondary] plot[mark=*, mark size=1.2pt] coordinates {(1,0.1422) (2,-0.1366) (3,-0.1222) (4,-0.1097) (5,-0.0945) (6,-0.0807) (7,-0.0658) (8,-0.0527)};
\node[lab, primary, anchor=west] at (8.1,-0.14) {AIC};
\node[lab, secondary, anchor=west] at (8.1,-0.05) {BIC};
\end{tikzpicture}
\end{center}
```

AIC and BIC (per observation) of AR$(p)$ fits to the simulated AR(2) path; both are minimised at the true order $p=2$.

:::
