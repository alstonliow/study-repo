---
title: "Portfolio Constraints, Estimation Error and Risk Parity"
sources: [mit18s096fin-14, mit18s096fin-16]
requires: [math/finance/portfolio-theory/risk-free-asset-and-capm, math/optimization/convex-problems/linear-and-quadratic-programs]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 14 (Portfolio Theory: optimization constraints, estimating return expectations and covariance) and Lecture 16 (Portfolio Management; only its outline is published, which names risk parity), in our own wording; proofs written out in steps. The risk-parity proposition and the examples are ours, computed with numpy. -->

The textbook optimiser of @thm-markowitz-frontier allows any weights and treats $\boldsymbol\alpha$ and $\Sigma$ as known. Practice adds constraints, and the inputs must be estimated, with large errors in the means.

::: {#def-portfolio-constraints .definition name="Common portfolio constraints"}

With target weights $\mathbf w$, current weights $\mathbf w_0$, trades $\mathbf x=\mathbf w-\mathbf w_0$, a benchmark $\mathbf w_B$ and factor exposures $B=(\beta_{ik})$:

1. *long only* $\mathbf w\ge0$, and *holding limits* $L_i\le w_i\le U_i$;
2. *turnover limits* $|x_i|\le U_i$ and $\sum_i|x_i|\le U_*$;
3. *tracking error* $(\mathbf w-\mathbf w_B)^{\mathsf T}\Sigma(\mathbf w-\mathbf w_B)\le\bar\sigma_{TE}^2$, the variance of the return difference from the benchmark;
4. *factor exposure* $\big|\sum_i\beta_{ik}w_i\big|\le U_k$, or $=0$ for a factor-neutral portfolio;
5. minimum trade or holding sizes and integer lots.

:::

::: {#prp-constrained-portfolio-convex .proposition name="Constrained mean-variance problems are convex"}

Maximising $\mathbf w^{\mathsf T}\boldsymbol\alpha-\tfrac\lambda2\mathbf w^{\mathsf T}\Sigma\mathbf w$ under constraints 1–4 of @def-portfolio-constraints is a convex optimisation problem; with only constraints 1, 2 and 4 it is a quadratic program.

:::

::: {.proof}

1. The objective is concave because $\Sigma\succeq0$.

2. Constraints 1 and 4 are linear inequalities. Each absolute value in 2 is the maximum of two linear functions, so $|x_i|\le U_i$ is two linear inequalities, and $\sum_i|x_i|\le U_*$ becomes linear after adding variables $t_i\ge\pm x_i$ with $\sum t_i\le U_*$.

3. Constraint 3 is a convex quadratic inequality, since $\Sigma\succeq0$; the feasible set is an ellipsoid in $\mathbf w$.

4. So the problem maximises a concave function over a convex set; without 3 the constraints are linear and the objective quadratic, which is a quadratic program (@sec-math-optimization-convex-problems-linear-and-quadratic-programs).

:::

Constraint 5 is not convex and needs mixed-integer methods. Risk measures other than variance can replace the objective: mean absolute deviation and expected shortfall (@sec-math-finance-portfolio-theory-risk-measures) lead to linear programs.

Estimation. The inputs are usually sample means and covariances of past returns. The covariance can be estimated well from many observations, but the mean cannot.

::: {#exm-mean-estimation-error .example name="How well can a mean return be estimated?"}

With annual volatility $\sigma=20\%$ and i.i.d. returns, the sample mean over $T$ years has standard error $\sigma/\sqrt T$, whatever the sampling frequency (@thm-sampling-frequency-volatility): $6.3\%$ for $T=10$ and still $2.8\%$ for $T=50$. A typical equity risk premium is about $5\%$, so even half a century of data barely distinguishes it from zero. Optimisers that maximise $\mathbf w^{\mathsf T}\hat{\boldsymbol\alpha}$ favour assets whose means are overestimated ("error maximisation").

:::

Common remedies: shrink $\hat{\boldsymbol\alpha}$ towards a common value or towards CAPM values, estimate $\Sigma$ through a factor model (@sec-math-finance-factor-models-linear-factor-models) or a constant-correlation model, use exponentially weighted estimates that follow changing conditions, and impose the constraints above. Portfolios that use no mean estimates at all are another answer.

::: {#def-risk-parity .definition name="Risk contributions and risk parity"}

For a long-only portfolio with volatility $\sigma_{\mathbf w}=\sqrt{\mathbf w^{\mathsf T}\Sigma\mathbf w}$, the *risk contribution* of asset $i$ is
$$\mathrm{RC}_i=w_i\frac{\partial\sigma_{\mathbf w}}{\partial w_i}=\frac{w_i(\Sigma\mathbf w)_i}{\sigma_{\mathbf w}},\qquad \sum_i\mathrm{RC}_i=\sigma_{\mathbf w}.$$
A *risk-parity* portfolio has all risk contributions equal.

:::

The sum identity holds because $\sum_iw_i(\Sigma\mathbf w)_i=\mathbf w^{\mathsf T}\Sigma\mathbf w$ (Euler's theorem for the degree-one homogeneous function $\sigma_{\mathbf w}$).

::: {#prp-risk-parity-equal-correlation .proposition name="Risk parity under equal correlations"}

If all pairwise correlations equal $\rho\in(-1/(m-1),1)$, the risk-parity portfolio is $w_i\propto1/\sigma_i$.

:::

::: {.proof}

1. With $\Sigma_{ij}=\rho\sigma_i\sigma_j$ for $i\ne j$, $(\Sigma\mathbf w)_i=\sigma_i\big(\rho\sum_jw_j\sigma_j+(1-\rho)w_i\sigma_i\big)$.

2. If $w_i\sigma_i=k$ for every $i$, then $(\Sigma\mathbf w)_i=\sigma_ik(\rho m+1-\rho)$, so $w_i(\Sigma\mathbf w)_i=k^2(\rho m+1-\rho)$ is the same for all $i$.

3. Hence all $\mathrm{RC}_i$ are equal for $w_i=k/\sigma_i$, with $k$ fixed by $\sum w_i=1$.

:::

::: {#fig-portfolio-constraints-and-estimation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=5cm]
\draw[->, muted] (0,0) -- (7.6,0);
\draw[->, muted] (0,0) -- (0,0.68) node[lab, above] {share of risk};
\foreach \y in {0.2,0.4,0.6} \node[tick, left] at (0,\y) {$\y$};
\foreach \i/\e/\r in {1/0.143/0.333,2/0.262/0.333,3/0.595/0.333} {
  \fill[faint] ({2.4*\i-1.6},0) rectangle ({2.4*\i-0.9},\e);
  \fill[primary] ({2.4*\i-0.8},0) rectangle ({2.4*\i-0.1},\r);
  \node[tick, below] at ({2.4*\i-0.85},0) {asset \i};
}
\node[lab, anchor=west] at (4.6,0.62) {equal weights};
\node[lab, primary, anchor=west] at (4.6,0.52) {risk parity};
\end{tikzpicture}
\end{center}
```

Shares $\mathrm{RC}_i/\sigma_{\mathbf w}$ of portfolio risk for the three assets of @exm-three-asset-frontier. With equal weights the most volatile asset carries 60% of the risk; risk parity, here $\mathbf w\approx(0.484,0.323,0.194)$, gives each a third, with lower total volatility ($9.9\%$ against $11.8\%$).

:::
