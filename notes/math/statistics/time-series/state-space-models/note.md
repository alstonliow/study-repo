---
title: "Linear State-Space Models and the Kalman Filter"
sources: [mit18s096fin-12]
requires: [math/statistics/time-series/arma-estimation, math/probability/estimation/kalman-filter]
status: draft
---

<!-- Added 2026-12-03 from MIT 18.S096 Topics in Mathematics with Applications in Finance (Fall 2013), Lecture 12 (Time Series Analysis III, second half: linear state-space models, Kalman filter), in our own wording; proofs written out in steps. The scalar filter of 6.041 (thm-kalman-filter) is the case of one-dimensional state and observation; the vector filter here generalises it (merge with rmk-kalman-vector proposed to the owner). -->

Many time series models, ARMA processes, regressions with time-varying coefficients and models with unobserved components, share one form: an unobserved state evolves linearly and is observed with noise.

::: {#def-state-space-model .definition name="Linear Gaussian state-space model"}

An observation $\mathbf y_t\in\mathbb R^k$ and a state $\mathbf s_t\in\mathbb R^m$ follow a *linear state-space model* if
$$\mathbf s_{t+1}=T_t\mathbf s_t+R_t\boldsymbol\eta_t\quad\text{(state equation)},\qquad \mathbf y_t=Z_t\mathbf s_t+\boldsymbol\varepsilon_t\quad\text{(observation equation)},$$
with $\boldsymbol\eta_t\sim N(\mathbf0,Q_t)$, $\boldsymbol\varepsilon_t\sim N(\mathbf0,H_t)$, all noise vectors independent of each other and of $\mathbf s_1\sim N(\mathbf a_1,P_1)$. The matrices $T_t,R_t,Z_t,Q_t,H_t$ are known (or depend on parameters to be estimated).

:::

::: {#fig-state-space-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.3cm,y=1.4cm]
\foreach \i/\l in {0/{t-1},1/t,2/{t+1}} {
  \node[box] (s\i) at (\i,1) {$\mathbf s_{\l}$};
  \node[hl box] (y\i) at (\i,0) {$\mathbf y_{\l}$};
  \draw[->] (s\i) -- node[lab, right] {$Z$} (y\i);
}
\draw[->] (s0) -- node[lab, above] {$T$} (s1);
\draw[->] (s1) -- node[lab, above] {$T$} (s2);
\node[lab] (l) at (-0.8,1) {$\cdots$};
\node[lab] (r) at (2.8,1) {$\cdots$};
\draw[->] (l) -- (s0); \draw[->] (s2) -- (r);
\end{tikzpicture}
\end{center}
```

Structure of a state-space model: the hidden states form a Markov chain driven by $T$; each observation (highlighted) depends only on the current state, through $Z$, plus independent noise.

:::

::: {#exm-arma-state-space .example name="AR(2) and MA(1) in state-space form"}

1. AR(2), $X_t=\phi_1X_{t-1}+\phi_2X_{t-2}+\eta_t$: take $\mathbf s_t=(X_t,X_{t-1})^{\mathsf T}$, $y_t=X_t$, and
$$T=\begin{pmatrix}\phi_1&\phi_2\\1&0\end{pmatrix},\quad R=\begin{pmatrix}1\\0\end{pmatrix},\quad Z=(1\ \ 0),\quad H=0,$$
with $\eta_{t+1}$ the innovation driving $\mathbf s_{t+1}$. The second row only shifts $X_t$ into the lag slot.

2. MA(1), $X_t=\eta_t+\theta\eta_{t-1}$: take $\mathbf s_t=(\eta_t,\eta_{t-1})^{\mathsf T}$, $T=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, $R=(1,0)^{\mathsf T}$, $Z=(1\ \ \theta)$, $H=0$.

Every ARMA$(p,q)$ model has such a form with state dimension $\max(p,q+1)$.

:::

Write $\mathcal Y_t=(\mathbf y_1,\dots,\mathbf y_t)$. The *filtering* problem is to compute the law of $\mathbf s_t$ given $\mathcal Y_t$; in the Gaussian model it is normal, so its mean and covariance suffice.

::: {#thm-kalman-filter-vector .theorem name="Kalman filter" generalizes="thm-kalman-filter"}

Let $\mathbf s_t\mid\mathcal Y_{t-1}\sim N(\mathbf a_t,P_t)$ (with $\mathcal Y_0$ empty). Define the *innovation* and its covariance
$$\mathbf v_t=\mathbf y_t-Z_t\mathbf a_t,\qquad F_t=Z_tP_tZ_t^{\mathsf T}+H_t,$$
and the *Kalman gain* $K_t=P_tZ_t^{\mathsf T}F_t^{-1}$. Then $\mathbf s_t\mid\mathcal Y_t\sim N(\mathbf a_{t\mid t},P_{t\mid t})$ and $\mathbf s_{t+1}\mid\mathcal Y_t\sim N(\mathbf a_{t+1},P_{t+1})$ with
$$\mathbf a_{t\mid t}=\mathbf a_t+K_t\mathbf v_t,\qquad P_{t\mid t}=P_t-K_tZ_tP_t,$$
$$\mathbf a_{t+1}=T_t\mathbf a_{t\mid t},\qquad P_{t+1}=T_tP_{t\mid t}T_t^{\mathsf T}+R_tQ_tR_t^{\mathsf T}.$$

:::

::: {.proof}

1. Given $\mathcal Y_{t-1}$, the pair $(\mathbf s_t,\mathbf y_t)$ is jointly Gaussian, since $\mathbf y_t=Z_t\mathbf s_t+\boldsymbol\varepsilon_t$ with $\boldsymbol\varepsilon_t$ independent of $\mathbf s_t$ and of $\mathcal Y_{t-1}$.

2. Its conditional moments are $E(\mathbf y_t\mid\mathcal Y_{t-1})=Z_t\mathbf a_t$, $\mathrm{Cov}(\mathbf y_t\mid\mathcal Y_{t-1})=Z_tP_tZ_t^{\mathsf T}+H_t=F_t$ and $\mathrm{Cov}(\mathbf s_t,\mathbf y_t\mid\mathcal Y_{t-1})=P_tZ_t^{\mathsf T}$.

3. Conditioning a Gaussian vector on one block (@thm-jointly-gaussian-conditional) gives $E(\mathbf s_t\mid\mathcal Y_t)=\mathbf a_t+P_tZ_t^{\mathsf T}F_t^{-1}(\mathbf y_t-Z_t\mathbf a_t)$ and $\mathrm{Cov}(\mathbf s_t\mid\mathcal Y_t)=P_t-P_tZ_t^{\mathsf T}F_t^{-1}Z_tP_t$, which are the update formulas.

4. Given $\mathcal Y_t$, $\boldsymbol\eta_t$ is independent of $\mathbf s_t$ and has mean $\mathbf 0$, so $\mathbf s_{t+1}=T_t\mathbf s_t+R_t\boldsymbol\eta_t$ is Gaussian with mean $T_t\mathbf a_{t\mid t}$ and covariance $T_tP_{t\mid t}T_t^{\mathsf T}+R_tQ_tR_t^{\mathsf T}$.

5. Starting from $N(\mathbf a_1,P_1)$, induction on $t$ gives the claim for all $t$.

:::

The innovations $\mathbf v_t$ are independent with $\mathbf v_t\sim N(\mathbf0,F_t)$, so by @prp-prediction-error-decomposition the log-likelihood of the parameters is
$$\ell=-\frac12\sum_{t=1}^n\big(k\log2\pi+\log\det F_t+\mathbf v_t^{\mathsf T}F_t^{-1}\mathbf v_t\big),$$
computed in one pass of the filter. This is how exact maximum likelihood for ARMA models is carried out. A backward pass (the *smoother*) gives the law of $\mathbf s_t$ given all of $\mathcal Y_n$, and running the recursions without observations gives forecasts.

::: {#exm-local-level .example name="Local level model"}

Let $s_{t+1}=s_t+\eta_t$ and $y_t=s_t+\varepsilon_t$ with variances $q$ and $h$ (a random walk observed with noise). The filter is $a_{t+1}=a_t+k_t(y_t-a_t)$ with $k_t=P_t/(P_t+h)$ and $P_{t+1}=P_t(1-k_t)+q$. In the steady state $P=P(1-P/(P+h))+q$, i.e. $P^2=q(P+h)$, so $P=\tfrac12(q+\sqrt{q^2+4qh})$. With $q=1$, $h=4$: $P=\tfrac12(1+\sqrt{17})\approx2.56$ and $k=P/(P+h)\approx0.39$. The forecast is then an exponential moving average of past observations with weight $0.39$ on the newest, the same form as the volatility forecast in @def-volatility-forecasts.

:::
