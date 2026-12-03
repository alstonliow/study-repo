---
title: "The Risk-Free Asset, the Capital Market Line and the CAPM"
sources: [mit18s096fin-14]
requires: [math/finance/portfolio-theory/mean-variance-portfolios]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 14 (Portfolio Theory: mean-variance optimization with a risk-free asset, Tobin separation, capital market line), in our own wording; proofs written out in steps. The CAPM beta relation, which the lecture lists through Sharpe (1964) and Lintner (1965) and which Case Study 1 tests by regression, is derived here from the tangency condition. Example numbers computed by us. -->

Adding a riskless asset turns the curved frontier into a straight line: every efficient investor holds the same risky portfolio and only decides how much of it to hold.

::: {#def-risk-free-portfolio .definition name="Portfolios with a risk-free asset"}

Besides the risky assets of @def-portfolio-mean-variance there is an asset with known return $r_0$. A portfolio puts weights $\mathbf w\in\mathbb R^m$ on the risky assets and $1-\mathbf 1^{\mathsf T}\mathbf w$ on the riskless one (negative means borrowing). Its return has
$$\alpha_{\mathbf w}=r_0+\mathbf w^{\mathsf T}(\boldsymbol\alpha-r_0\mathbf 1),\qquad \sigma^2_{\mathbf w}=\mathbf w^{\mathsf T}\Sigma\mathbf w .$$
The *Sharpe ratio* of a portfolio is $(\alpha_{\mathbf w}-r_0)/\sigma_{\mathbf w}$, its expected excess return per unit of risk.

:::

::: {#thm-tobin-separation .theorem name="Tobin separation and the capital market line"}

Let $\mathbf e=\boldsymbol\alpha-r_0\mathbf 1$ with $\mathbf 1^{\mathsf T}\Sigma^{-1}\mathbf e>0$. For a target mean $\alpha_0\ge r_0$, the minimum-variance portfolio is
$$\mathbf w_0=\frac{\alpha_0-r_0}{\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e}\,\Sigma^{-1}\mathbf e,\qquad \sigma_0=\frac{\alpha_0-r_0}{\sqrt{\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e}} .$$
Every such portfolio holds the risky assets in the proportions of the *tangency (market) portfolio*
$$\mathbf w_M=\frac{\Sigma^{-1}\mathbf e}{\mathbf 1^{\mathsf T}\Sigma^{-1}\mathbf e},$$
fully invested in risky assets, plus a position in the riskless asset. The efficient portfolios lie on the *capital market line*
$$\alpha=r_0+\frac{\alpha_M-r_0}{\sigma_M}\,\sigma,$$
whose slope, the Sharpe ratio $\sqrt{\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e}$ of $M$, is the largest Sharpe ratio of any risky portfolio.

:::

::: {.proof}

1. Minimise $\tfrac12\mathbf w^{\mathsf T}\Sigma\mathbf w$ subject to $\mathbf w^{\mathsf T}\mathbf e=\alpha_0-r_0$ (there is no budget constraint on $\mathbf w$). The Lagrange condition $\Sigma\mathbf w=\lambda\mathbf e$ gives $\mathbf w=\lambda\Sigma^{-1}\mathbf e$, and the constraint gives $\lambda=(\alpha_0-r_0)/\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e$. Strict convexity makes it the unique minimiser.

2. $\sigma_0^2=\lambda^2\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e=(\alpha_0-r_0)^2/\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e$, which is the line $\alpha_0=r_0+\sigma_0\sqrt{\mathbf e^{\mathsf T}\Sigma^{-1}\mathbf e}$.

3. $\mathbf w_0$ is a positive multiple of $\Sigma^{-1}\mathbf e$, hence of $\mathbf w_M$: $\mathbf w_0=t\,\mathbf w_M$ with $t=\mathbf 1^{\mathsf T}\mathbf w_0$. So the portfolio is $t$ in $M$ and $1-t$ riskless.

4. $\mathbf w_M$ has $\mathbf 1^{\mathsf T}\mathbf w_M=1$ and is on the line (take $t=1$), so the line's slope equals $M$'s Sharpe ratio. Any risky portfolio $\mathbf w$ with $\mathbf 1^{\mathsf T}\mathbf w=1$ is feasible in step 1 for its own mean, so its $\sigma$ is at least that of the line: its Sharpe ratio is at most the slope.

:::

Tobin's theorem separates the *investment decision* (which risky portfolio: always $M$) from the *financing decision* (how much to lend or borrow, set by risk aversion). The capital market line is tangent to the risky frontier at $M$, hence the name.

::: {#thm-capm .theorem name="Security market line (CAPM)"}

Under the assumptions of @thm-tobin-separation, every risky asset $i$ satisfies
$$\alpha_i-r_0=\beta_i(\alpha_M-r_0),\qquad \beta_i=\frac{\mathrm{Cov}(R_i,R_M)}{\mathrm{Var}(R_M)} .$$
If all investors hold mean-variance efficient portfolios with the same beliefs $(\boldsymbol\alpha,\Sigma)$, then $M$ is the market portfolio of all risky assets in proportion to their value, and this is the *capital asset pricing model*.

:::

::: {.proof}

1. $\mathrm{Cov}(\mathbf R,R_M)=\Sigma\mathbf w_M=\mathbf e/k$ with $k=\mathbf 1^{\mathsf T}\Sigma^{-1}\mathbf e>0$.

2. Then $\mathrm{Var}(R_M)=\mathbf w_M^{\mathsf T}\Sigma\mathbf w_M=\mathbf w_M^{\mathsf T}\mathbf e/k=(\alpha_M-r_0)/k$, using $\mathbf 1^{\mathsf T}\mathbf w_M=1$.

3. Dividing component $i$ of step 1 by step 2 gives $\beta_i=e_i/(\alpha_M-r_0)$, i.e. $\alpha_i-r_0=\beta_i(\alpha_M-r_0)$.

4. If every investor holds $t_j\mathbf w_M$ in risky assets, the total holding of risky assets is proportional to $\mathbf w_M$; market clearing makes it the market portfolio.

:::

Only the *systematic* risk $\beta_i$ is rewarded: writing $R_i-r_0=\beta_i(R_M-r_0)+\varepsilon_i$ with $\mathrm{Cov}(\varepsilon_i,R_M)=0$, the residual risk $\varepsilon_i$ can be diversified away and earns nothing. Empirically the model is examined by regressing excess returns of an asset on those of a market index: CAPM predicts a zero intercept ("alpha") and a slope equal to $\beta_i$. This is the simplest linear factor model (@sec-math-finance-factor-models-linear-factor-models).

::: {#exm-three-asset-tangency .example name="Tangency portfolio of three assets"}

For the assets of @exm-three-asset-frontier and $r_0=2\%$: $\mathbf w_M\approx(0.356,0.403,0.242)$, with mean $\alpha_M\approx7.90\%$, volatility $\sigma_M\approx10.84\%$ and Sharpe ratio $\approx0.544$. The betas are $\beta\approx(0.508,1.017,1.695)$, and indeed $2\%+0.508\times5.90\%\approx5\%$, $2\%+1.017\times5.90\%\approx8\%$, $2\%+1.695\times5.90\%\approx12\%$.

:::

::: {#fig-risk-free-asset-and-capm-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=20cm,y=40cm]
\draw[->, muted] (0,0.015) -- (0.29,0.015) node[lab, right] {$\sigma$};
\draw[->, muted] (0,0.015) -- (0,0.15) node[lab, above] {$\alpha$};
\foreach \x in {0.1,0.2} \node[tick, below] at (\x,0.015) {$\x$};
\foreach \y in {0.05,0.1} \node[tick, left] at (0,\y) {$\y$};
\draw[faint] plot[smooth] coordinates {(0.1119,0.04) (0.096,0.05) (0.0897,0.06) (0.095,0.07) (0.1102,0.08) (0.132,0.09) (0.1576,0.10) (0.1854,0.11) (0.2146,0.12) (0.2447,0.13)};
\draw[emph, primary] (0,0.02) -- (0.2388,0.15);
\node[small vertex] at (0,0.02) {};
\node[lab, left] at (0,0.02) {$r_0$};
\node[small vertex, hl] at (0.1084,0.079) {};
\node[lab, below right] at (0.1084,0.079) {$M$};
\node[lab, primary, anchor=east] at (0.2,0.142) {capital market line};
\end{tikzpicture}
\end{center}
```

The capital market line from $(0,r_0)$ touches the risky frontier (faint) at the tangency portfolio $M$. Points between $r_0$ and $M$ mix lending with $M$; points beyond $M$ borrow to hold more of it.

:::
