---
title: "Partial Observability and Linear Quadratic Gaussian Control"
sources: [cs229-20]
requires: [ai/optimal-control/linear-quadratic-regulation, math/probability/estimation/kalman-filter]
aliases: [ai/reinforcement-learning/linear-quadratic-gaussian]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS229 lecture notes (version of 23 August 2026), Chapter 20.4 (partially observable MDPs, belief states, the LQG model, the Kalman filter in vector form, the policy a = -K times the state estimate), in our own wording. The source states the separation theorem without proof. The scalar Kalman filter and its derivation are in @sec-math-probability-estimation-kalman-filter; this note uses the vector form. -->
<!-- 2027-01-01: the proofs of the vector filter with control and of the separation theorem, the cost formula and the run are our own. -->

So far the controller saw the true state. Usually it sees only noisy sensor readings. How should it act then? For linear dynamics, quadratic costs and Gaussian noise the answer is short: estimate the state with a Kalman filter, and control the estimate as if it were the state.

For example, a cart is to be stopped at the origin. A sensor reports its position with noise, and nothing reports its velocity. The filter estimates both from the readings so far, and the LQR gain turns this estimate into a push.

::: {#fig-linear-quadratic-gaussian-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (sys) at (0,0) {system\\state $s_t$ (hidden)};
\node[hl box] (kf) at (4.6,0) {Kalman filter\\estimate $s_{t\mid t}$};
\node[box] (lqr) at (2.3,-2.1) {LQR gain\\$a_t=-K_ts_{t\mid t}$};
\draw[map] (sys) -- node[edge label] {$y_t$} (kf);
\draw[map] (kf) |- (lqr);
\draw[map] (lqr) -| node[edge label, near end] {$a_t$} (sys);
\end{tikzpicture}
\end{center}
```

The LQG controller: the sensor reading updates the estimate, the estimate alone fixes the action, and the action moves the hidden state.

:::

::: {#def-pomdp .definition name="Partially observable MDP, belief"}

A *partially observable MDP* (POMDP) is an MDP together with an observation $y_t$ drawn from a distribution $O(\,\cdot\mid s_t)$ that depends on the hidden state $s_t$. The controller sees $y_0,\dots,y_t$ and its own actions but not the states. Its *belief* at time $t$ is the conditional distribution of $s_t$ given everything it has seen. The belief is a sufficient summary of the past, so a POMDP is an MDP whose states are beliefs.

:::

::: {#def-lqg .definition name="LQG model"}

The *linear quadratic Gaussian* (LQG) problem is LQR (@def-lqr) with observations

$$
y_t=Cs_t+v_t,\qquad v_t\sim N(\mathbf{0},\Sigma_v),
$$

and a Gaussian initial state $s_0\sim N(s_{0\mid-1},\Sigma_{0\mid-1})$. The matrix $\Sigma_v$ is positive definite, and $s_0$ and all $w_t$, $v_t$ are independent, also across times. The controller chooses $a_t$ from $y_0,\dots,y_t$.

:::

::: {#def-kalman-filter-vector .definition name="Kalman filter, vector form" related="thm-kalman-filter"}

For the LQG model, write $s_{t\mid t}$ and $\Sigma_{t\mid t}$ for the mean and covariance of $s_t$ given $y_0,\dots,y_t$, and $s_{t+1\mid t}$, $\Sigma_{t+1\mid t}$ for those of $s_{t+1}$ given the same data. The *Kalman filter* computes them recursively.

1. *Update* with the new observation $y_t$:
$$
\begin{aligned}
R_t&=C\Sigma_{t\mid t-1}C^{\mathsf T}+\Sigma_v,\\
G_t&=\Sigma_{t\mid t-1}C^{\mathsf T}R_t^{-1},\\
s_{t\mid t}&=s_{t\mid t-1}+G_t\bigl(y_t-Cs_{t\mid t-1}\bigr),\\
\Sigma_{t\mid t}&=(I-G_tC)\Sigma_{t\mid t-1}.
\end{aligned}
$$
2. *Predict* through the dynamics with the chosen action $a_t$:
$$
\begin{aligned}
s_{t+1\mid t}&=As_{t\mid t}+Ba_t,\\
\Sigma_{t+1\mid t}&=A\Sigma_{t\mid t}A^{\mathsf T}+\Sigma_w.
\end{aligned}
$$

:::

::: {#thm-kalman-filter-control .theorem name="Kalman filter with control" related="thm-kalman-filter-vector"}

Let each $a_t$ be any function of $y_0,\dots,y_t$ and $a_0,\dots,a_{t-1}$, and let $h_t=(y_0,\dots,y_t,a_0,\dots,a_{t-1})$. Given $h_t$, the state is $N(s_{t\mid t},\Sigma_{t\mid t})$, with the quantities of @def-kalman-filter-vector. The covariances depend neither on the observations nor on the actions.

:::

The idea is induction: a Gaussian belief stays Gaussian through the linear dynamics and through conditioning on a linear observation.

::: {.proof}

1. Before $y_0$, the state is $N(s_{0\mid-1},\Sigma_{0\mid-1})$, and step 3 applies to it.

2. Suppose that given $h_{t-1}$ the state $s_{t-1}$ is $N(s_{t-1\mid t-1},\Sigma_{t-1\mid t-1})$. The action $a_{t-1}$ is fixed by $h_{t-1}$, and $w_{t-1}$ is independent of the past. So $s_t=As_{t-1}+Ba_{t-1}+w_{t-1}$ is Gaussian with mean $s_{t\mid t-1}$ and covariance $\Sigma_{t\mid t-1}$.

3. Since $y_t=Cs_t+v_t$, the pair $(s_t,y_t)$ is jointly Gaussian with
mean $Cs_{t\mid t-1}$ for $y_t$, $\operatorname{Var}(y_t)=R_t$ and $\operatorname{Cov}(s_t,y_t)=\Sigma_{t\mid t-1}C^{\mathsf T}$. The matrix $R_t$ is invertible because $\Sigma_v$ is positive definite.

4. @thm-jointly-gaussian-conditional gives the mean $s_{t\mid t}$ and covariance $\Sigma_{t\mid t}$ of $s_t$ given $y_t$ as well. No $y$ or $a$ enters the formulas for the covariances. $\square$

:::

::: {#thm-lqg-separation .theorem name="Separation of estimation and control"}

For the LQG problem an optimal policy is

$$
a_t^\star=-K_t\,s_{t\mid t},
$$

where $K_t$ is the LQR gain of @thm-lqr-riccati for the fully observed problem and $s_{t\mid t}$ is the Kalman filter estimate.

:::

The proof runs dynamic programming on the data $h_t$: the estimate plays the role of the state, and the uncertainty only adds constants.

::: {.proof}

Let $J_t(h_t)$ be the least expected cost from time $t$ on, and $m=s_{t\mid t}$. We use that $E[s^{\mathsf T}Ms]=\mu^{\mathsf T}M\mu+\operatorname{tr}(M\Sigma)$ for $s\sim N(\mu,\Sigma)$.

1. At the end, by @thm-kalman-filter-control,
$$
J_T=m^{\mathsf T}Um+\operatorname{tr}(U\Sigma_{T\mid T}).
$$
So $J_T=m^{\mathsf T}P_Tm+r_T$ with $P_T=U$ and a constant $r_T$.

2. Suppose $J_{t+1}=s_{t+1\mid t+1}^{\mathsf T}P_{t+1}s_{t+1\mid t+1}+r_{t+1}$ with $r_{t+1}$ a constant.

3. Given $h_t$ and $a_t=a$, the *innovation* $e=y_{t+1}-Cs_{t+1\mid t}$ is $N(\mathbf0,R_{t+1})$, and
$$
s_{t+1\mid t+1}=Am+Ba+G_{t+1}e.
$$

4. From the definition of $G_{t+1}$ and $\Sigma_{t+1\mid t+1}$,
$$
\begin{aligned}
G_{t+1}R_{t+1}G_{t+1}^{\mathsf T}&=G_{t+1}C\,\Sigma_{t+1\mid t}\\
&=\Sigma_{t+1\mid t}-\Sigma_{t+1\mid t+1}.
\end{aligned}
$$

5. Therefore $E[J_{t+1}\mid h_t,a]$ equals
$$
\begin{aligned}
&(Am+Ba)^{\mathsf T}P_{t+1}(Am+Ba)+r_{t+1}\\
&\quad+\operatorname{tr}\bigl(P_{t+1}(\Sigma_{t+1\mid t}-\Sigma_{t+1\mid t+1})\bigr).
\end{aligned}
$$

6. $J_t$ is the minimum over $a$ of the sum of $m^{\mathsf T}Um+\operatorname{tr}(U\Sigma_{t\mid t})$, $a^{\mathsf T}Wa$ and the line in step 5. The terms that depend on $a$ or $m$ are exactly those minimised in the proof of @thm-lqr-riccati. So $a=-K_tm$, and $J_t=m^{\mathsf T}P_tm+r_t$ with
$$
\begin{aligned}
r_t&=r_{t+1}+\operatorname{tr}(U\Sigma_{t\mid t})\\
&\quad+\operatorname{tr}\bigl(P_{t+1}(\Sigma_{t+1\mid t}-\Sigma_{t+1\mid t+1})\bigr).
\end{aligned}
$$

7. Every policy therefore costs at least $J_t$ from $h_t$ on, and $a_t=-K_ts_{t\mid t}$ attains it. $\square$

:::

Before $y_0$ is seen, $s_{0\mid0}$ has mean $s_{0\mid-1}$ and covariance $\Sigma_{0\mid-1}-\Sigma_{0\mid0}$. So the optimal expected total cost is

$$
\begin{aligned}
&s_{0\mid-1}^{\mathsf T}P_0\,s_{0\mid-1}+r_0\\
&\quad+\operatorname{tr}\bigl(P_0(\Sigma_{0\mid-1}-\Sigma_{0\mid0})\bigr).
\end{aligned}
$$

```{=latex}
\begin{algorithm}
\caption{LQG control}
\begin{algorithmic}
\INPUT $A,B,C,U,W,\Sigma_w,\Sigma_v$, $T$
\INPUT prior mean $m$ and covariance $S$ of $s_0$
\STATE $P\gets U$
\FOR{$t=T-1$ \textbf{down to} $0$}
    \STATE $K_t\gets(W+B^{\mathsf T}PB)^{-1}B^{\mathsf T}PA$
    \STATE $P\gets U+A^{\mathsf T}P(A-BK_t)$
\ENDFOR
\FOR{$t=0$ \textbf{to} $T-1$}
    \STATE observe $y_t$
    \STATE $G\gets SC^{\mathsf T}(CSC^{\mathsf T}+\Sigma_v)^{-1}$
    \STATE $m\gets m+G(y_t-Cm)$; $S\gets(I-GC)S$
    \STATE apply $a_t=-K_tm$
    \STATE $m\gets Am+Ba_t$; $S\gets ASA^{\mathsf T}+\Sigma_w$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

All numbers of one three-step problem with a two-dimensional state are in @exm-linear-quadratic-gaussian-run.

The controller is built from two independent pieces: the estimator, which does not depend on the costs, and the fully observed controller, which does not depend on the observation noise. This is special to linear dynamics, quadratic costs and Gaussian noise. In general POMDPs the best action may deliberately gather information, and computing optimal policies is intractable in general (not proved here).
