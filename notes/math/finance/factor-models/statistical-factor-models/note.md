---
title: "Statistical Factor Models: Factor Analysis and Principal Components"
sources: [mit18s096fin-15]
requires: [math/finance/factor-models/linear-factor-models]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 15 (Factor Models: statistical factor models, factor analysis, principal components analysis, principal factor method), in our own wording; proofs written out in steps. The equicorrelation example is ours. PCA itself is in ai/unsupervised-learning/principal-component-analysis. -->

When neither factors nor loadings are observed, the factor structure must be read from the returns themselves, through their covariance matrix. Let $\mathbf x_t=\boldsymbol\mu+B\mathbf f_t+\boldsymbol\varepsilon_t$ as in @def-linear-factor-model, with $\hat\Sigma$ the sample covariance of $\mathbf x_1,\dots,\mathbf x_T$.

::: {#prp-factor-rotation .proposition name="Factors are identified only up to an invertible transformation"}

For any invertible $K\times K$ matrix $H$, the pair $(B H^{-1},H\mathbf f_t)$ gives the same returns as $(B,\mathbf f_t)$, with factor mean $H\boldsymbol\mu_f$ and covariance $H\Omega_fH^{\mathsf T}$. In particular one may assume $\boldsymbol\mu_f=\mathbf 0$ and $\Omega_f=I_K$, and then $(BG,G^{\mathsf T}\mathbf f_t)$ for any orthogonal $G$ is again such a representation.

:::

::: {.proof}

1. $BH^{-1}(H\mathbf f_t)=B\mathbf f_t$, so $\mathbf x_t$ is unchanged; the moments of $H\mathbf f_t$ follow from linearity.

2. Absorb $B\boldsymbol\mu_f$ into $\boldsymbol\mu$. With $\Omega_f=U\Lambda U^{\mathsf T}$ (spectral theorem, $\Lambda\succ0$), take $H=\Lambda^{-1/2}U^{\mathsf T}$, so $H\Omega_fH^{\mathsf T}=I_K$.

3. If $\Omega_f=I$ and $G$ is orthogonal, $G^{\mathsf T}IG=I$, so the new factors are again orthonormal.

:::

::: {#def-factor-analysis-model .definition name="Factor analysis model"}

The *factor analysis model* with $K$ factors assumes $\mathbf f_t\sim N(\mathbf0,I_K)$ and $\boldsymbol\varepsilon_t\sim N(\mathbf0,\Psi)$ independent, $\Psi$ diagonal, so that
$$\mathbf x_t\sim N(\boldsymbol\mu,\Sigma),\qquad \Sigma=BB^{\mathsf T}+\Psi .$$
The diagonal entries of $BB^{\mathsf T}$ are the *communalities* (the share of each variance explained by common factors). $B$ and $\Psi$ are estimated by maximum likelihood, maximising $-\frac T2\big(\log\det\Sigma+\mathrm{tr}(\Sigma^{-1}\hat\Sigma)\big)$ over $\Sigma$ of this form, usually numerically or by the EM algorithm; $B$ is then rotated (for example by varimax) to make it interpretable.

:::

::: {#def-principal-factor-method .definition name="Principal components and the principal factor method"}

Let $\hat\Sigma=\sum_j\hat\lambda_j\hat{\boldsymbol\gamma}_j\hat{\boldsymbol\gamma}_j^{\mathsf T}$ with $\hat\lambda_1\ge\dots\ge\hat\lambda_m$ and orthonormal $\hat{\boldsymbol\gamma}_j$.

1. The *principal components factor model* takes the first $K$ principal components as factors, $\hat f_{j,t}=\hat{\boldsymbol\gamma}_j^{\mathsf T}(\mathbf x_t-\bar{\mathbf x})$, with loadings $\hat B=(\hat{\boldsymbol\gamma}_1,\dots,\hat{\boldsymbol\gamma}_K)$ and $\hat\Psi=\mathrm{diag}\big(\hat\Sigma-\hat B\,\mathrm{diag}(\hat\lambda_1,\dots,\hat\lambda_K)\hat B^{\mathsf T}\big)$.
2. The *principal factor method* iterates: start from $\hat\Psi$; take the top $K$ eigenpairs $(\lambda_j^*,\boldsymbol\gamma_j^*)$ of $\hat\Sigma-\hat\Psi$ and set $\hat B=(\sqrt{\lambda_1^*}\boldsymbol\gamma_1^*,\dots,\sqrt{\lambda_K^*}\boldsymbol\gamma_K^*)$; update $\hat\Psi=\mathrm{diag}(\hat\Sigma-\hat B\hat B^{\mathsf T})$; repeat until stable.

:::

The principal factor step is the best rank-$K$ approximation of $\hat\Sigma-\hat\Psi$ (Eckart–Young, @sec-math-linear-algebra-matrix-methods-low-rank-approximation), so the method alternates between fitting the common part and the diagonal specific part. PCA is quicker and needs no model, but it treats all variance as common, while factor analysis separates the specific variances.

::: {#exm-equicorrelation-factor .example name="One factor behind equal correlations"}

Let $m$ standardised returns have all pairwise correlations $\rho\in(0,1)$: $\Sigma=(1-\rho)I+\rho\mathbf 1\mathbf 1^{\mathsf T}$. This is exactly a one-factor model with $B=\sqrt\rho\,\mathbf 1$ and $\Psi=(1-\rho)I$, communality $\rho$ for every asset. Since $\Sigma\mathbf 1=(1+(m-1)\rho)\mathbf 1$ and $\Sigma\mathbf v=(1-\rho)\mathbf v$ for $\mathbf v\perp\mathbf 1$, the first principal component is the equally weighted average $\mathbf 1/\sqrt m$ with variance $1+(m-1)\rho$, and the other $m-1$ eigenvalues all equal $1-\rho$. For $m=9$, $\rho=0.6$, the first component explains $5.8/9\approx64\%$ of total variance, and its PCA loading $\sqrt{5.8}/3\approx0.80$ per asset exceeds the factor-analysis loading $\sqrt{0.6}\approx0.77$, because PCA also absorbs part of the specific variance.

:::

::: {#fig-statistical-factor-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.7cm,y=0.6cm]
\draw[->, muted] (0.3,0) -- (9.8,0) node[lab, right] {$j$};
\draw[->, muted] (0.3,0) -- (0.3,6.5) node[lab, above] {$\lambda_j$};
\foreach \j in {1,...,9} \node[tick, below] at (\j,0) {$\j$};
\foreach \y in {2,4,6} \node[tick, left] at (0.3,\y) {$\y$};
\fill[primary] (0.65,0) rectangle (1.35,5.8);
\foreach \j in {2,...,9} \fill[faint] ({\j-0.35},0) rectangle ({\j+0.35},0.4);
\draw[dashed, faint] (0.3,1) -- (9.6,1) node[lab, right] {$1$};
\node[lab, primary, anchor=west] at (1.5,5.6) {$1+(m-1)\rho=5.8$};
\node[lab, anchor=west] at (2,1.4) {$1-\rho=0.4$};
\end{tikzpicture}
\end{center}
```

Eigenvalues (scree plot) of the equicorrelation matrix with $m=9$, $\rho=0.6$: one dominant eigenvalue, the common factor, and a flat floor of specific variance. In real data a gap after the first $K$ eigenvalues suggests $K$ factors.

:::
