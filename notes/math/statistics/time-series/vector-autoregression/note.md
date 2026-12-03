---
title: "Vector Autoregressions"
sources: [mit18s096fin-11]
requires: [math/statistics/time-series/arma-estimation, math/statistics/linear-models/gauss-markov]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 11 (Time Series Analysis II), in our own wording; proofs written out in steps. The example was computed by us with numpy. -->

Several related series (yields of different maturities, macroeconomic indicators) move together and predict one another. A vector autoregression models them jointly. Throughout, $\mathbf X_t\in\mathbb R^m$.

::: {#def-multivariate-stationarity .definition name="Multivariate stationarity, vector white noise"}

$(\mathbf X_t)$ is *covariance stationary* if $E\mathbf X_t=\boldsymbol\mu$ and the *autocovariance matrices*
$$\Gamma(h)=\mathrm{Cov}(\mathbf X_t,\mathbf X_{t-h})=E\big[(\mathbf X_t-\boldsymbol\mu)(\mathbf X_{t-h}-\boldsymbol\mu)^{\mathsf T}\big]$$
do not depend on $t$. Then $\Gamma(-h)=\Gamma(h)^{\mathsf T}$; in general $\Gamma(h)\ne\Gamma(h)^{\mathsf T}$, because $X_1$ may lead $X_2$. A sequence $\boldsymbol\varepsilon_t$ is *vector white noise* $\mathrm{WN}(\mathbf0,\Sigma)$ if $E\boldsymbol\varepsilon_t=\mathbf0$, $\mathrm{Cov}(\boldsymbol\varepsilon_t)=\Sigma$ and $\mathrm{Cov}(\boldsymbol\varepsilon_t,\boldsymbol\varepsilon_s)=0$ for $s\ne t$.

:::

The Wold decomposition (@thm-wold-decomposition) holds in the same form with matrix coefficients: $\mathbf X_t=\boldsymbol\mu+\sum_{k\ge0}\Psi_k\boldsymbol\varepsilon_{t-k}+\mathbf V_t$, $\Psi_0=I$.

::: {#def-var-model .definition name="VAR(p) model"}

$(\mathbf X_t)$ follows a *vector autoregression* VAR$(p)$ if
$$\mathbf X_t=\mathbf c+\Phi_1\mathbf X_{t-1}+\dots+\Phi_p\mathbf X_{t-p}+\boldsymbol\varepsilon_t,\qquad \boldsymbol\varepsilon_t\sim\mathrm{WN}(\mathbf0,\Sigma),$$
with $m\times m$ coefficient matrices $\Phi_i$. Each component is regressed on $p$ lags of every component.

:::

::: {#thm-var-stationarity .theorem name="Stationarity and moments of a VAR"}

1. Stacking $\mathbf Z_t=(\mathbf X_t,\dots,\mathbf X_{t-p+1})$ turns a VAR$(p)$ into a VAR(1) $\mathbf Z_t=\mathbf d+F\mathbf Z_{t-1}+\mathbf e_t$ with the *companion matrix* $F$ (first block row $\Phi_1,\dots,\Phi_p$, identity blocks below the diagonal).
2. If every eigenvalue of $F$ has modulus less than $1$, equivalently $\det(I-\Phi_1z-\dots-\Phi_pz^p)\ne0$ for $|z|\le1$, the VAR has a causal stationary solution with mean $\boldsymbol\mu=(I-\Phi_1-\dots-\Phi_p)^{-1}\mathbf c$.
3. For a stationary VAR(1), $\mathbf X_t=\mathbf c+\Phi\mathbf X_{t-1}+\boldsymbol\varepsilon_t$,
$$\Gamma(0)=\Phi\Gamma(0)\Phi^{\mathsf T}+\Sigma,\qquad \Gamma(h)=\Phi^h\Gamma(0)\ (h\ge0),$$
and $\mathrm{vec}\,\Gamma(0)=(I-\Phi\otimes\Phi)^{-1}\mathrm{vec}\,\Sigma$.

:::

::: {.proof}

1. The first block row of $\mathbf Z_t=\mathbf d+F\mathbf Z_{t-1}+\mathbf e_t$ is the VAR equation (with $\mathbf d=(\mathbf c,\mathbf 0,\dots)$, $\mathbf e_t=(\boldsymbol\varepsilon_t,\mathbf 0,\dots)$); the other rows say $\mathbf X_{t-i}=\mathbf X_{t-i}$.

2. If the spectral radius of $F$ is below $1$, then $\|F^k\|\le C r^k$ for some $r<1$, so $\mathbf Z_t=\sum_{k\ge0}F^k(\mathbf d+\mathbf e_{t-k})$ converges in mean square and is stationary, as in @prp-linear-process. The determinant condition is equivalent because $\det(I-Fz)=\det(I-\sum_i\Phi_iz^i)$ (block elimination). Taking expectations in the VAR equation gives $\boldsymbol\mu=\mathbf c+\sum_i\Phi_i\boldsymbol\mu$.

3. For VAR(1) write $\mathbf Y_t=\mathbf X_t-\boldsymbol\mu=\Phi\mathbf Y_{t-1}+\boldsymbol\varepsilon_t$, where $\boldsymbol\varepsilon_t$ is uncorrelated with $\mathbf Y_{t-1}$. Then $\mathrm{Cov}(\mathbf Y_t)=\Phi\,\mathrm{Cov}(\mathbf Y_{t-1})\Phi^{\mathsf T}+\Sigma$, and for $h\ge1$, $E\mathbf Y_t\mathbf Y_{t-h}^{\mathsf T}=\Phi E\mathbf Y_{t-1}\mathbf Y_{t-h}^{\mathsf T}=\Phi\Gamma(h-1)$; iterate.

4. Using $\mathrm{vec}(AXB)=(B^{\mathsf T}\otimes A)\mathrm{vec}X$, the first equation becomes $(I-\Phi\otimes\Phi)\mathrm{vec}\,\Gamma(0)=\mathrm{vec}\,\Sigma$; the matrix is invertible because the eigenvalues of $\Phi\otimes\Phi$ are products $\lambda_i\lambda_j$ of modulus below $1$.

:::

::: {#exm-var1-moments .example name="A two-dimensional VAR(1)"}

Take $\Phi=\begin{pmatrix}0.5&0.1\\0.4&0.5\end{pmatrix}$, $\mathbf c=(1,1)^{\mathsf T}$, $\Sigma=\begin{pmatrix}1&0.3\\0.3&1\end{pmatrix}$. The eigenvalues of $\Phi$ are $0.7$ and $0.3$, so the model is stationary, with $\boldsymbol\mu=(I-\Phi)^{-1}\mathbf c=(20/7,30/7)^{\mathsf T}\approx(2.857,4.286)^{\mathsf T}$ and
$$\Gamma(0)\approx\begin{pmatrix}1.496&0.998\\0.998&2.184\end{pmatrix},\qquad \Gamma(1)=\Phi\Gamma(0)\approx\begin{pmatrix}0.848&0.717\\1.097&1.491\end{pmatrix}.$$
$\Gamma(1)$ is not symmetric: $\mathrm{Cov}(X_{2,t},X_{1,t-1})=1.097$ exceeds $\mathrm{Cov}(X_{1,t},X_{2,t-1})=0.717$, since the first series feeds the second with the larger coefficient $0.4$.

:::

::: {#fig-vector-autoregression-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=3cm]
\draw[->, muted] (0,0) -- (12.8,0) node[lab, right] {$h$};
\draw[->, muted] (0,0) -- (0,1.15);
\node[tick, left] at (0,1) {$1$};
\node[tick, left] at (0,0.5) {$0.5$};
\foreach \h in {0,4,8,12} \node[tick, below] at (\h,0) {$\h$};
\draw[emph, primary] plot[mark=*, mark size=1pt] coordinates {(0,1) (1,0.5) (2,0.29) (3,0.185) (4,0.1241) (5,0.0853) (6,0.0592) (7,0.0413) (8,0.0289) (9,0.0202) (10,0.0141) (11,0.0099) (12,0.0069)};
\draw[emph, secondary] plot[mark=*, mark size=1pt] coordinates {(0,0) (1,0.4) (2,0.4) (3,0.316) (4,0.232) (5,0.1656) (6,0.1169) (7,0.0821) (8,0.0576) (9,0.0403) (10,0.0282) (11,0.0198) (12,0.0138)};
\node[lab, primary, anchor=west] at (1.3,0.6) {response of $X_1$};
\node[lab, secondary, anchor=west] at (3.3,0.38) {response of $X_2$};
\end{tikzpicture}
\end{center}
```

Impulse responses $\Phi^h\mathbf e_1$ of the example: a unit shock to $X_1$ at time $0$ reaches $X_2$ one step later and peaks there at lags $1$ and $2$, then both decay at the rate of the largest eigenvalue $0.7$.

:::

::: {#thm-var-equation-ols .theorem name="Equation-by-equation least squares is efficient"}

Write the VAR$(p)$ for $t=1,\dots,n$ as a multivariate regression $\mathbf Y=\mathbf Z B+\mathbf E$, where row $t$ of $\mathbf Y$ is $\mathbf X_t^{\mathsf T}$, row $t$ of $\mathbf Z$ is $(1,\mathbf X_{t-1}^{\mathsf T},\dots,\mathbf X_{t-p}^{\mathsf T})$ and $B=(\mathbf c,\Phi_1,\dots,\Phi_p)^{\mathsf T}$. Then the generalised least squares estimator of $B$ for error covariance $\Sigma$ equals ordinary least squares applied to each equation separately, $\hat B=(\mathbf Z^{\mathsf T}\mathbf Z)^{-1}\mathbf Z^{\mathsf T}\mathbf Y$; for Gaussian noise it is also the conditional maximum likelihood estimator, with $\hat\Sigma=\frac1n(\mathbf Y-\mathbf Z\hat B)^{\mathsf T}(\mathbf Y-\mathbf Z\hat B)$.

:::

::: {.proof}

1. Stack the columns: $\mathrm{vec}\,\mathbf Y=(I_m\otimes\mathbf Z)\mathrm{vec}\,B+\mathrm{vec}\,\mathbf E$ with $\mathrm{Cov}(\mathrm{vec}\,\mathbf E)=\Sigma\otimes I_n$.

2. The generalised least squares estimator is $\big((I\otimes\mathbf Z)^{\mathsf T}(\Sigma\otimes I)^{-1}(I\otimes\mathbf Z)\big)^{-1}(I\otimes\mathbf Z)^{\mathsf T}(\Sigma\otimes I)^{-1}\mathrm{vec}\,\mathbf Y$.

3. By the mixed-product rule $(A\otimes B)(C\otimes D)=AC\otimes BD$ this is $(\Sigma^{-1}\otimes\mathbf Z^{\mathsf T}\mathbf Z)^{-1}(\Sigma^{-1}\otimes\mathbf Z^{\mathsf T})\mathrm{vec}\,\mathbf Y=\big(I\otimes(\mathbf Z^{\mathsf T}\mathbf Z)^{-1}\mathbf Z^{\mathsf T}\big)\mathrm{vec}\,\mathbf Y$: $\Sigma$ cancels.

4. That is $\mathrm{vec}\big((\mathbf Z^{\mathsf T}\mathbf Z)^{-1}\mathbf Z^{\mathsf T}\mathbf Y\big)$, ordinary least squares column by column.

5. The Gaussian conditional log-likelihood is $-\frac n2\log\det\Sigma-\frac12\mathrm{tr}\big(\Sigma^{-1}(\mathbf Y-\mathbf ZB)^{\mathsf T}(\mathbf Y-\mathbf ZB)\big)$ up to constants; for fixed $\Sigma$ it is maximised by the generalised least squares estimator, which by step 4 does not depend on $\Sigma$, and maximising then over $\Sigma$ gives $\hat\Sigma$.

:::

The lag order $p$ is chosen by multivariate AIC or BIC, with $\log\det\hat\Sigma$ in place of $\log\hat\sigma^2$ and $m^2p$ parameters. Under stationarity the least squares estimates are asymptotically normal, $\sqrt n(\hat{\boldsymbol\beta}-\boldsymbol\beta)\xrightarrow{d}N(\mathbf 0,\Sigma\otimes Q^{-1})$ with $Q=\lim\frac1n\mathbf Z^{\mathsf T}\mathbf Z$, so the usual $t$-statistics of each equation are valid. A lagged series that significantly predicts another is said to *Granger-cause* it.
