---
title: "Mean-Variance Portfolios and the Efficient Frontier"
sources: [mit18s096fin-14]
requires: [math/calculus/multivariable/differentiation/lagrange-multipliers, math/probability/random-variables/covariance-and-correlation]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 14 (Portfolio Theory: Markowitz mean-variance analysis), in our own wording; proofs written out in steps. The three-asset example was computed by us with numpy. -->

Markowitz's idea (1952) is to judge a portfolio by two numbers, the mean and the variance of its return, and to look for the portfolios that cannot be improved in one without worsening the other.

::: {#def-portfolio-mean-variance .definition name="Portfolio, mean and variance"}

Over one period, $m$ risky assets have random returns $\mathbf R=(R_1,\dots,R_m)^{\mathsf T}$ with mean $\boldsymbol\alpha=E\mathbf R$ and covariance $\Sigma=\mathrm{Cov}(\mathbf R)$, assumed positive definite. A *portfolio* is a weight vector $\mathbf w$ with $\mathbf 1^{\mathsf T}\mathbf w=1$ ($w_i$ is the fraction of wealth in asset $i$; $w_i<0$ is a short sale). Its return $R_{\mathbf w}=\mathbf w^{\mathsf T}\mathbf R$ has
$$\alpha_{\mathbf w}=\mathbf w^{\mathsf T}\boldsymbol\alpha,\qquad \sigma_{\mathbf w}^2=\mathbf w^{\mathsf T}\Sigma\mathbf w .$$

:::

::: {#thm-markowitz-frontier .theorem name="Minimum-variance frontier"}

Let $a=\boldsymbol\alpha^{\mathsf T}\Sigma^{-1}\boldsymbol\alpha$, $b=\boldsymbol\alpha^{\mathsf T}\Sigma^{-1}\mathbf 1$, $c=\mathbf 1^{\mathsf T}\Sigma^{-1}\mathbf 1$, and assume $\boldsymbol\alpha$ is not a multiple of $\mathbf 1$, so $d=ac-b^2>0$. For a target mean $\alpha_0$, the problem
$$\text{minimise }\tfrac12\mathbf w^{\mathsf T}\Sigma\mathbf w\quad\text{subject to}\quad\mathbf w^{\mathsf T}\boldsymbol\alpha=\alpha_0,\ \ \mathbf w^{\mathsf T}\mathbf 1=1$$
has the unique solution $\mathbf w_0=\lambda_1\Sigma^{-1}\boldsymbol\alpha+\lambda_2\Sigma^{-1}\mathbf 1$ with $\begin{pmatrix}\lambda_1\\\lambda_2\end{pmatrix}=\begin{pmatrix}a&b\\b&c\end{pmatrix}^{-1}\begin{pmatrix}\alpha_0\\1\end{pmatrix}$, and minimum variance
$$\sigma_0^2(\alpha_0)=\frac{c\alpha_0^2-2b\alpha_0+a}{d}.$$
The variance is smallest, $1/c$, at $\alpha_0=b/c$, attained by the *global minimum-variance portfolio* $\mathbf w_g=\Sigma^{-1}\mathbf 1/c$.

:::

::: {.proof}

1. The objective is strictly convex (as $\Sigma\succ0$) and the constraints are linear, so a point satisfying the Lagrange conditions is the unique minimiser.

2. With $L=\tfrac12\mathbf w^{\mathsf T}\Sigma\mathbf w+\lambda_1(\alpha_0-\mathbf w^{\mathsf T}\boldsymbol\alpha)+\lambda_2(1-\mathbf w^{\mathsf T}\mathbf 1)$, setting $\nabla_{\mathbf w}L=0$ gives $\Sigma\mathbf w=\lambda_1\boldsymbol\alpha+\lambda_2\mathbf 1$, so $\mathbf w=\lambda_1\Sigma^{-1}\boldsymbol\alpha+\lambda_2\Sigma^{-1}\mathbf 1$.

3. The constraints become $\alpha_0=\lambda_1a+\lambda_2b$ and $1=\lambda_1b+\lambda_2c$; the matrix has determinant $d>0$ (Cauchy–Schwarz in the inner product $\langle\mathbf u,\mathbf v\rangle=\mathbf u^{\mathsf T}\Sigma^{-1}\mathbf v$, strict as $\boldsymbol\alpha\not\parallel\mathbf 1$), so $\lambda_1,\lambda_2$ are unique.

4. Then $\sigma_0^2=\mathbf w_0^{\mathsf T}\Sigma\mathbf w_0=\mathbf w_0^{\mathsf T}(\lambda_1\boldsymbol\alpha+\lambda_2\mathbf 1)=\lambda_1\alpha_0+\lambda_2=(\alpha_0,1)M^{-1}(\alpha_0,1)^{\mathsf T}$ with $M=\begin{pmatrix}a&b\\b&c\end{pmatrix}$, and $M^{-1}=\frac1d\begin{pmatrix}c&-b\\-b&a\end{pmatrix}$ gives the formula.

5. The parabola $c\alpha_0^2-2b\alpha_0+a$ is minimised at $\alpha_0=b/c$ with value $(a-b^2/c)/d=1/c$; there $\lambda_1=0$, $\lambda_2=1/c$.

:::

In the $(\sigma,\alpha)$ plane the frontier $\sigma_0(\alpha_0)$ is a hyperbola. Its upper half, $\alpha_0\ge b/c$, is the *efficient frontier*: no portfolio has a higher mean for the same variance. Since $\mathbf w_0$ is affine in $\alpha_0$, every frontier portfolio is a combination of two fixed frontier portfolios (*two-fund separation*).

::: {#prp-mean-variance-equivalence .proposition name="Three equivalent formulations"}

For a risk-aversion parameter $\lambda>0$, the maximiser of $\mathbf w^{\mathsf T}\boldsymbol\alpha-\tfrac\lambda2\mathbf w^{\mathsf T}\Sigma\mathbf w$ subject to $\mathbf w^{\mathsf T}\mathbf 1=1$ is
$$\mathbf w_\lambda=\mathbf w_g+\frac1\lambda\Big(\Sigma^{-1}\boldsymbol\alpha-\frac bc\Sigma^{-1}\mathbf 1\Big),$$
a frontier portfolio with mean $b/c+d/(c\lambda)$. As $\lambda$ runs over $(0,\infty)$ it traces the efficient frontier above $\mathbf w_g$, which is also the set of portfolios maximising the mean for a given variance.

:::

::: {.proof}

1. The objective is strictly concave; the Lagrange condition is $\boldsymbol\alpha-\lambda\Sigma\mathbf w-\nu\mathbf 1=0$, so $\mathbf w=\frac1\lambda\Sigma^{-1}(\boldsymbol\alpha-\nu\mathbf 1)$.

2. The budget constraint gives $\frac1\lambda(b-\nu c)=1$, so $\nu=(b-\lambda)/c$, and substituting gives the formula for $\mathbf w_\lambda$.

3. $\mathbf w_\lambda$ is of the form $\lambda_1\Sigma^{-1}\boldsymbol\alpha+\lambda_2\Sigma^{-1}\mathbf 1$, so by step 2 of the previous proof it is the frontier portfolio for its own mean, $\mathbf w_\lambda^{\mathsf T}\boldsymbol\alpha=\frac bc+\frac1\lambda\big(a-\frac{b^2}c\big)=\frac bc+\frac d{c\lambda}$, which decreases from $\infty$ to $b/c$ as $\lambda$ increases.

4. Maximising the mean subject to a variance bound $\sigma_0^2>1/c$ selects the point of the frontier with $\sigma=\sigma_0$ on its upper branch, which is one of these portfolios.

:::

::: {#exm-three-asset-frontier .example name="Three assets"}

Take means $5\%,8\%,12\%$, volatilities $10\%,15\%,25\%$ and all correlations $0.2$. Then $a\approx0.547$, $b\approx7.510$, $c\approx124.29$, $d\approx11.60$. The global minimum-variance portfolio is $\mathbf w_g\approx(0.709,0.249,0.042)$, with mean $b/c\approx6.04\%$ and volatility $1/\sqrt c\approx8.97\%$: below the 10% volatility of the least risky asset, because the assets are imperfectly correlated. For a target mean of $10\%$ the minimum volatility is $\sqrt{(c\cdot0.01-2b\cdot0.1+a)/d}\approx15.8\%$.

:::

::: {#fig-mean-variance-portfolios-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=20cm,y=40cm]
\draw[->, muted] (0,0.03) -- (0.29,0.03) node[lab, right] {$\sigma$};
\draw[->, muted] (0,0.03) -- (0,0.14) node[lab, above] {$\alpha$};
\foreach \x in {0.1,0.2} \node[tick, below] at (\x,0.03) {$\x$};
\foreach \y in {0.05,0.1} \node[tick, left] at (0,\y) {$\y$};
\draw[faint] plot[smooth] coordinates {(0.1119,0.04) (0.096,0.05) (0.0897,0.06) (0.095,0.07)};
\draw[emph, primary] plot[smooth] coordinates {(0.0897,0.0604) (0.095,0.07) (0.1102,0.08) (0.132,0.09) (0.1576,0.10) (0.1854,0.11) (0.2146,0.12) (0.2447,0.13)};
\foreach \s/\m/\n in {0.10/0.05/1,0.15/0.08/2,0.25/0.12/3} {\node[small vertex] at (\s,\m) {}; \node[lab, right] at (\s,\m) {$\n$};}
\node[small vertex, hl] at (0.0897,0.0604) {};
\node[lab, left] at (0.0897,0.0604) {$\mathbf w_g$};
\node[lab, primary] at (0.19,0.125) {efficient frontier};
\end{tikzpicture}
\end{center}
```

The minimum-variance frontier of the example in the $(\sigma,\alpha)$ plane. Its upper branch from the global minimum-variance portfolio $\mathbf w_g$ is efficient; the three assets lie inside the frontier.

:::
