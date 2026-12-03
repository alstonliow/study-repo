---
title: "Cointegration and Vector Error Correction Models"
sources: [mit18s096fin-12]
requires: [math/statistics/time-series/vector-autoregression, math/statistics/time-series/arima-and-unit-roots]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 12 (Time Series Analysis III, first half), in our own wording; proofs written out in steps. Johansen's tests and the asymptotics of least squares are described without proof, as in the lecture. The figure uses one simulated path (seed 5). -->

Two prices can each wander like random walks while a combination of them stays close to a constant: the prices of one asset on two venues, a spot and a futures price, yields of nearby maturities. Such series share a stochastic trend.

::: {#def-cointegration .definition name="Cointegration"}

Let $\mathbf X_t\in\mathbb R^m$ have every component $I(1)$ (@def-integrated-process). The series is *cointegrated* if some non-zero $\boldsymbol\beta\in\mathbb R^m$ makes $\boldsymbol\beta^{\mathsf T}\mathbf X_t$ stationary. Such $\boldsymbol\beta$ is a *cointegrating vector*; the cointegrating vectors (with $\mathbf 0$) form a subspace whose dimension $r$ is the *cointegration rank*, $0\le r<m$.

:::

With the normalisation $\beta_1=1$, $\boldsymbol\beta^{\mathsf T}\mathbf X_t=u_t$ reads $x_{1,t}=-\beta_2x_{2,t}-\dots-\beta_mx_{m,t}+u_t$: a long-run equilibrium relation, with $u_t$ the stationary *disequilibrium error*. A pairs trader bets on $u_t$ returning to its mean.

::: {#fig-cointegration-and-vecm-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=0.45cm]
\draw[->, muted] (0,0) -- (9.4,0) node[lab, right] {$t$};
\draw[->, muted] (0,-1.5) -- (0,7.6);
\draw[emph, primary] plot coordinates {(0.00,0.57) (0.15,0.38) (0.30,0.07) (0.45,1.23) (0.60,2.00) (0.75,2.32) (0.90,2.13) (1.05,1.45) (1.20,1.89) (1.35,2.37) (1.50,1.91) (1.65,1.77) (1.80,1.51) (1.95,2.61) (2.10,2.93) (2.25,3.79) (2.40,4.21) (2.55,3.00) (2.70,3.88) (2.85,2.27) (3.00,2.60) (3.15,2.71) (3.30,2.92) (3.45,3.05) (3.60,3.60) (3.75,3.48) (3.90,3.24) (4.05,3.40) (4.20,3.13) (4.35,3.22) (4.50,2.64) (4.65,3.86) (4.80,3.83) (4.95,3.90) (5.10,5.05) (5.25,5.44) (5.40,5.80) (5.55,5.71) (5.70,4.63) (5.85,5.56) (6.00,5.11) (6.15,6.65) (6.30,7.20) (6.45,5.84) (6.60,5.99) (6.75,5.31) (6.90,5.29) (7.05,5.50) (7.20,3.83) (7.35,4.42) (7.50,5.17) (7.65,5.09) (7.80,3.99) (7.95,3.72) (8.10,5.03) (8.25,5.57) (8.40,5.49) (8.55,4.65) (8.70,4.04) (8.85,5.04) (9.00,6.17)};
\draw[emph, secondary] plot coordinates {(0.00,-0.59) (0.15,-0.25) (0.30,-0.33) (0.45,0.22) (0.60,0.90) (0.75,1.10) (0.90,0.73) (1.05,0.10) (1.20,0.45) (1.35,0.25) (1.50,0.28) (1.65,0.36) (1.80,0.16) (1.95,1.18) (2.10,1.26) (2.25,2.27) (2.40,1.96) (2.55,1.23) (2.70,1.56) (2.85,1.09) (3.00,1.42) (3.15,1.23) (3.30,1.34) (3.45,1.12) (3.60,1.87) (3.75,1.65) (3.90,1.89) (4.05,1.66) (4.20,1.61) (4.35,1.72) (4.50,1.71) (4.65,2.59) (4.80,2.15) (4.95,2.30) (5.10,2.83) (5.25,3.11) (5.40,4.18) (5.55,3.92) (5.70,3.07) (5.85,3.72) (6.00,4.01) (6.15,5.18) (6.30,5.56) (6.45,4.71) (6.60,4.10) (6.75,3.68) (6.90,3.55) (7.05,3.81) (7.20,3.17) (7.35,3.26) (7.50,3.87) (7.65,3.57) (7.80,2.79) (7.95,2.29) (8.10,3.33) (8.25,3.90) (8.40,4.04) (8.55,3.90) (8.70,3.30) (8.85,3.72) (9.00,4.29)};
\draw[faint] plot coordinates {(0.00,-0.34) (0.15,-0.86) (0.30,-1.11) (0.45,-0.49) (0.60,-0.40) (0.75,-0.28) (0.90,-0.10) (1.05,-0.16) (1.20,-0.06) (1.35,0.63) (1.50,0.14) (1.65,-0.09) (1.80,-0.15) (1.95,-0.07) (2.10,0.17) (2.25,0.02) (2.40,0.75) (2.55,0.27) (2.70,0.82) (2.85,-0.32) (3.00,-0.32) (3.15,-0.02) (3.30,0.08) (3.45,0.43) (3.60,0.22) (3.75,0.33) (3.90,-0.15) (4.05,0.24) (4.20,0.02) (4.35,0.00) (4.50,-0.58) (4.65,-0.23) (4.80,0.18) (4.95,0.09) (5.10,0.73) (5.25,0.84) (5.40,0.11) (5.55,0.29) (5.70,0.06) (5.85,0.35) (6.00,-0.40) (6.15,-0.03) (6.30,0.13) (6.45,-0.36) (6.60,0.39) (6.75,0.12) (6.90,0.23) (7.05,0.20) (7.20,-0.84) (7.35,-0.34) (7.50,-0.20) (7.65,0.02) (7.80,-0.30) (7.95,-0.06) (8.10,0.20) (8.25,0.17) (8.40,-0.05) (8.55,-0.75) (8.70,-0.76) (8.85,-0.18) (9.00,0.38)};
\node[lab, primary, anchor=west] at (9.1,6.2) {$x_{1,t}$};
\node[lab, secondary, anchor=west] at (9.1,4.3) {$x_{2,t}$};
\node[lab, anchor=west] at (9.1,0.4) {$x_{1,t}-x_{2,t}-1.5$};
\end{tikzpicture}
\end{center}
```

Two simulated $I(1)$ series driven by one random walk $w_t$: $x_{2,t}=w_t$ and $x_{1,t}=w_t+1.5+u_t$ with stationary AR(1) noise $u_t$. Each wanders, but the spread (thin line) stays near $0$; $\boldsymbol\beta=(1,-1)$ is a cointegrating vector.

:::

::: {#thm-vecm .theorem name="Error-correction form of a VAR"}

Every VAR$(p)$ model $\mathbf X_t=\mathbf c+\sum_{i=1}^p\Phi_i\mathbf X_{t-i}+\boldsymbol\varepsilon_t$ can be rewritten as the *vector error correction model* (VECM)
$$\Delta\mathbf X_t=\mathbf c+\Pi\mathbf X_{t-1}+\sum_{k=1}^{p-1}\Gamma_k\Delta\mathbf X_{t-k}+\boldsymbol\varepsilon_t,\qquad \Pi=\sum_{i=1}^p\Phi_i-I,\quad \Gamma_k=-\sum_{j=k+1}^p\Phi_j .$$
If $\mathbf X_t$ is $I(1)$ and $\Delta\mathbf X_t$ is stationary, then $\Pi\mathbf X_{t-1}$ is stationary, $\Pi$ is singular, and its rank $r$ is the cointegration rank. For $0<r<m$, $\Pi=\boldsymbol\alpha\boldsymbol\beta^{\mathsf T}$ with $m\times r$ matrices of rank $r$, whose columns $\boldsymbol\beta$ span the cointegrating vectors.

:::

::: {.proof}

1. Expand the right-hand side: $\Pi\mathbf X_{t-1}+\sum_{k=1}^{p-1}\Gamma_k(\mathbf X_{t-k}-\mathbf X_{t-k-1})$. The coefficient of $\mathbf X_{t-1}$ is $\Pi+\Gamma_1=\Phi_1-I$.

2. For $2\le k\le p-1$ the coefficient of $\mathbf X_{t-k}$ is $\Gamma_k-\Gamma_{k-1}=\Phi_k$, and that of $\mathbf X_{t-p}$ is $-\Gamma_{p-1}=\Phi_p$.

3. Adding $\mathbf X_{t-1}$ to both sides of the VECM therefore gives back the VAR equation, so the two forms are equivalent.

4. In the VECM, $\Delta\mathbf X_t$, every $\Delta\mathbf X_{t-k}$ and $\boldsymbol\varepsilon_t$ are stationary, so $\Pi\mathbf X_{t-1}$ is stationary too. Each row $\boldsymbol\pi_i^{\mathsf T}$ of $\Pi$ is thus zero or a cointegrating vector.

5. $\Pi$ cannot be invertible: otherwise $\mathbf X_{t-1}=\Pi^{-1}(\Pi\mathbf X_{t-1})$ would be stationary, contradicting $I(1)$. So $r=\mathrm{rank}\,\Pi<m$, and any rank-$r$ matrix factors as $\boldsymbol\alpha\boldsymbol\beta^{\mathsf T}$ with $\boldsymbol\beta$ a basis of its row space; that the row space is the whole cointegrating space is part of Granger's representation theorem, which we do not prove.

:::

The factorisation is not unique: $\boldsymbol\alpha G$ and $\boldsymbol\beta G^{-\mathsf T}$ give the same $\Pi$ for any invertible $r\times r$ matrix $G$, so only the space spanned by $\boldsymbol\beta$ is identified. The *loadings* $\boldsymbol\alpha$ say how fast each series corrects a disequilibrium $\boldsymbol\beta^{\mathsf T}\mathbf X_{t-1}$.

::: {#exm-pairs-ecm .example name="An error-correcting pair"}

Let $\Delta x_{1,t}=-0.2(x_{1,t-1}-x_{2,t-1})+\varepsilon_{1,t}$ and $\Delta x_{2,t}=0.1(x_{1,t-1}-x_{2,t-1})+\varepsilon_{2,t}$. Here $\Pi=\begin{pmatrix}-0.2&0.2\\0.1&-0.1\end{pmatrix}=\boldsymbol\alpha\boldsymbol\beta^{\mathsf T}$ with $\boldsymbol\alpha=(-0.2,0.1)^{\mathsf T}$, $\boldsymbol\beta=(1,-1)^{\mathsf T}$, rank $1$. The spread $s_t=x_{1,t}-x_{2,t}$ satisfies $s_t=(1-0.3)s_{t-1}+\varepsilon_{1,t}-\varepsilon_{2,t}$, a stationary AR(1); $x_1$ falls and $x_2$ rises when $x_1$ is above $x_2$. The common trend $x_{1,t}+2x_{2,t}$ has increments $\varepsilon_{1,t}+2\varepsilon_{2,t}$ (the $\Pi$ terms cancel), so it is a random walk.

:::

Estimation. Least squares on the unrestricted VAR in levels is consistent even under cointegration (Sims, Stock and Watson 1990; Park and Phillips 1989), and the rank restriction holds asymptotically. Johansen's method fits the VECM by maximum likelihood as a reduced-rank regression and tests the rank $r$ with the *trace* and *maximum-eigenvalue* likelihood ratio statistics, whose null distributions are non-standard, like the Dickey–Fuller law (@def-dickey-fuller-test).
