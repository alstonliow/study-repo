---
title: "Linear Bandits and LinUCB"
sources: [lattimore-19, lattimore-20]
requires: [ai/reinforcement-learning/upper-confidence-bound, math/linear-algebra/positive-definite/positive-definite-matrices, math/probability/estimation/jointly-gaussian]
status: draft
---

<!-- Added 2027-01-01 from Lattimore and Szepesvári, Bandit Algorithms (2020): LinUCB, its regret and the elliptical potential lemma (chapter 19) and the confidence set for ridge regression by the method of mixtures (chapter 20), in our own wording and steps; the constants in the regret bound are those of our steps. The run and the figure are our own. -->

UCB (@def-ucb) tries every arm, so its regret grows with the number of arms. Suppose each arm is described by $d$ features and its mean reward is a linear function of them. Can the regret depend on $d$ instead? Yes: a pull of one arm then also teaches about every arm with similar features. The method is still optimism, with an ellipsoid of plausible parameters in place of one interval per arm.

::: {#def-linear-bandit .definition name="Stochastic linear bandit"}

In round $t$ a nonempty compact set $D_t\subset\mathbb R^d$ of arms is given (it may depend on the past), the player picks $a_t\in D_t$ and receives $x_t=\theta_*^{\mathsf T}a_t+\eta_t$, where $\theta_*$ is unknown. The noise satisfies $E[e^{s\eta_t}\mid\text{past},a_t]\le e^{s^2/2}$ for all $s$. We assume $\|\theta_*\|\le S$, $\|a\|\le L$ and $|\theta_*^{\mathsf T}a|\le1$ for all arms. The *pseudo-regret* is

$$
\hat R_n=\sum_{t=1}^n\Bigl(\max_{a\in D_t}\theta_*^{\mathsf T}a-\theta_*^{\mathsf T}a_t\Bigr).
$$

:::

The condition on the noise holds when it has mean $0$ and lies in an interval of length $2$ (@lem-hoeffding). A contextual bandit with one parameter per arm is a special case: stack the parameters into one long $\theta_*$.

::: {#def-ridge-estimate .definition name="Ridge estimate"}

Fix $\lambda>0$. After $t$ rounds let

$$
\begin{aligned}
V_t&=\lambda I+\sum_{s\le t}a_sa_s^{\mathsf T},\\
\hat\theta_t&=V_t^{-1}\sum_{s\le t}x_sa_s .
\end{aligned}
$$

For a positive definite matrix $M$ write $\|y\|_M=\sqrt{y^{\mathsf T}My}$.

:::

$V_t$ is positive definite (@def-positive-definite) and records which directions have been explored. The next theorem says that $\theta_*$ lies in an ellipsoid around $\hat\theta_t$ that is narrow in those directions.

::: {#thm-ridge-confidence .theorem name="Confidence ellipsoid"}

With probability at least $1-\delta$, simultaneously for all $t=0,\dots,n$, $\|\hat\theta_t-\theta_*\|_{V_t}\le b_t$, where

$$
b_t=\sqrt\lambda\,S+\sqrt{2\ln\frac1\delta+\ln\frac{\det V_t}{\lambda^d}} .
$$

:::

::: {.proof}

Idea: an exponential of the accumulated noise does not grow on average, so by Markov's inequality it is rarely large. Put $Z_t=\sum_{s\le t}\eta_sa_s$.

1. *One direction.* For fixed $y$ let $M_t(y)=\exp\bigl(y^{\mathsf T}Z_t-\frac12y^{\mathsf T}(V_t-\lambda I)y\bigr)$. It is $M_{t-1}(y)$ times $\exp\bigl(\eta_ty^{\mathsf T}a_t-\frac12(y^{\mathsf T}a_t)^2\bigr)$, and the noise condition with $s=y^{\mathsf T}a_t$ shows $E[M_t(y)\mid\text{past},a_t]\le M_{t-1}(y)$.

2. *All directions.* Let $\bar M_t$ be the average of $M_t(y)$ over $y\sim N(0,I/\lambda)$. Then $\bar M_0=1$, and step 1 survives the average, since the order of integration may be exchanged for positive functions.

3. *Compute the average.* The density of $y$ is $(\lambda/2\pi)^{d/2}e^{-\lambda\|y\|^2/2}$, and
$$
\begin{aligned}
y^{\mathsf T}Z_t-\tfrac12y^{\mathsf T}V_ty
&=\tfrac12\|Z_t\|_{V_t^{-1}}^2\\
&\quad-\tfrac12\|y-V_t^{-1}Z_t\|_{V_t}^2 .
\end{aligned}
$$
The Gaussian integral (@thm-jointly-gaussian-properties) of the last term is $(2\pi)^{d/2}/\sqrt{\det V_t}$, so
$$
\bar M_t=\sqrt{\frac{\lambda^d}{\det V_t}}\exp\Bigl(\tfrac12\|Z_t\|_{V_t^{-1}}^2\Bigr).
$$

4. *All times at once.* Let $\tau$ be the first $t$ with $\bar M_t\ge1/\delta$ and freeze the process there: $N_t=\bar M_{\min(t,\tau)}$. Then $N_t-N_{t-1}=\mathbf 1[\tau\ge t](\bar M_t-\bar M_{t-1})$, and the indicator is known before round $t$. So by step 2, $E[N_n]\le N_0=1$. If $\tau\le n$ then $N_n\ge1/\delta$, so by Markov's inequality (@thm-markov-inequality) $\Pr(\tau\le n)\le\delta$.

5. *The error.* Since $\sum x_sa_s=(V_t-\lambda I)\theta_*+Z_t$,
$$
\hat\theta_t-\theta_*=V_t^{-1}Z_t-\lambda V_t^{-1}\theta_* .
$$

6. *Its length.* The first term has $V_t$-norm $\|Z_t\|_{V_t^{-1}}$. The second has $V_t$-norm $\lambda\|\theta_*\|_{V_t^{-1}}\le\sqrt\lambda\,S$, because every eigenvalue of $V_t$ is at least $\lambda$.

7. If $\tau>n$, then $\bar M_t<1/\delta$, which by step 3 says $\|Z_t\|^2_{V_t^{-1}}<2\ln\frac1\delta+\ln\frac{\det V_t}{\lambda^d}$. Use the triangle inequality in step 5.

:::

The determinant is the product of the eigenvalues (@thm-trace-determinant-eigenvalues), whose sum is the trace, at most $d\lambda+tL^2$. By the inequality of arithmetic and geometric means (@exm-jensen-am-gm),

$$
\det V_t\le\Bigl(\lambda+\frac{tL^2}d\Bigr)^d .
$$

So $b_t$ may be replaced by the larger number, which does not depend on the data,

$$
\beta_t=\sqrt\lambda\,S+\sqrt{2\ln\frac1\delta+d\ln\Bigl(1+\frac{tL^2}{d\lambda}\Bigr)} .
$$

The largest value of $\theta^{\mathsf T}a$ over the ellipsoid $\|\theta-\hat\theta\|_V\le\beta$ is $\hat\theta^{\mathsf T}a+\beta\|a\|_{V^{-1}}$ (Cauchy–Schwarz, @thm-cauchy-schwarz-inner-product). This optimistic value is the index.

::: {#def-linucb .definition name="LinUCB"}

*LinUCB* picks in round $t$ an arm $a\in D_t$ maximizing $\hat\theta_{t-1}^{\mathsf T}a+\beta_{t-1}\|a\|_{V_{t-1}^{-1}}$.

:::

```{=latex}
\begin{algorithm}
\caption{LinUCB}
\begin{algorithmic}
\INPUT $d$, $\lambda$, $S$, $L$, $\delta$, horizon $n$
\STATE $V\gets\lambda I$, $c\gets0$
\FOR{$t=1,\dots,n$}
    \STATE $\hat\theta\gets V^{-1}c$
    \STATE $\beta\gets\beta_{t-1}$
    \STATE $I(a)\gets\hat\theta^{\mathsf T}a+\beta\sqrt{a^{\mathsf T}V^{-1}a}$ for $a\in D_t$
    \STATE $a\gets$ the first $a\in D_t$ with maximal $I(a)$
    \STATE play $a$, receive $x$
    \STATE $V\gets V+aa^{\mathsf T}$, $c\gets c+xa$
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

$V^{-1}$ can be kept up to date in $O(d^2)$ per round by @thm-sherman-morrison. Four rounds by hand are in @exm-linear-bandits-run.

::: {#fig-linear-bandits-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.7cm,y=2.7cm]
\draw[->] (-0.1,0) -- (1.35,0) node[lab,anchor=west] {$\theta_1$};
\draw[->] (0,-0.25) -- (0,1.4) node[lab,anchor=south] {$\theta_2$};
\draw[regionA, rotate around={26.57:(0.4603,0.5079)}] (0.4603,0.5079) ellipse [x radius=0.488, y radius=0.745];
\draw[->, emph] (0,0) -- (0.6,0.8) node[lab,anchor=south east] {$a$};
\draw[faint] (0.1648,1.416) -- (1.2608,0.594);
\node[dot] at (0.4603,0.5079) {};
\node[lab,anchor=north] at (0.4603,0.47) {$\hat\theta$};
\node[hl dot] at (0.6048,1.0861) {};
\node[lab,anchor=south west] at (0.62,1.1) {optimistic $\theta$};
\end{tikzpicture}
\end{center}
```

The ellipse $\|\theta-\hat\theta\|_V\le1$ after the four rounds of the run. The index of arm $a$ is $\theta^{\mathsf T}a$ at the point of the ellipse that lies furthest in the direction of $a$.

:::

::: {#lem-elliptical-potential .lemma name="Elliptical potential"}

Let $w_t=\|a_t\|_{V_{t-1}^{-1}}$. For any arms with $\|a_t\|\le L$,

$$
\sum_{t=1}^n\min(1,w_t^2)\le2d\ln\Bigl(1+\frac{nL^2}{d\lambda}\Bigr).
$$

:::

::: {.proof}

Idea: every pull along a poorly explored direction increases $\det V$ by a definite factor.

1. For $u\ge0$, $\min(1,u)\le2\ln(1+u)$: on $[0,1]$ concavity gives $\ln(1+u)\ge u\ln2\ge u/2$, and for $u>1$, $2\ln2>1$.

2. Let $y=V_{t-1}^{-1/2}a_t$, with the square root taken on the eigenvalues. Then $V_t=V_{t-1}^{1/2}(I+yy^{\mathsf T})V_{t-1}^{1/2}$. The matrix $I+yy^{\mathsf T}$ has the eigenvalue $1+y^{\mathsf T}y$ along $y$ and $1$ across it, so $\det V_t=\det V_{t-1}\,(1+w_t^2)$.

3. Hence $\sum_t\ln(1+w_t^2)=\ln(\det V_n/\lambda^d)$. Apply step 1 and the determinant bound above.

:::

::: {#thm-linucb-regret .theorem name="Regret of LinUCB"}

With probability at least $1-\delta$,

$$
\hat R_n\le2\max(1,\beta_n)\sqrt{2nd\ln\Bigl(1+\frac{nL^2}{d\lambda}\Bigr)} .
$$

:::

::: {.proof}

Work on the event of @thm-ridge-confidence, where $|(\hat\theta_{t-1}-\theta_*)^{\mathsf T}a|\le\beta_{t-1}\|a\|_{V_{t-1}^{-1}}$ for all $a$. Let $r_t$ be the regret of round $t$, $a_t^*$ a best arm and $I_t(a)$ the index.

1. *Optimism:* $I_t(a_t^*)\ge\theta_*^{\mathsf T}a_t^*$.

2. The chosen arm has $I_t(a_t)\ge I_t(a_t^*)$, so $r_t\le I_t(a_t)-\theta_*^{\mathsf T}a_t\le2\beta_{t-1}w_t$.

3. Also $r_t\le2$, and $\beta_{t-1}\le\beta_n$. Together $r_t\le2\max(1,\beta_n)\min(1,w_t)$.

4. By Cauchy–Schwarz, $\sum_t\min(1,w_t)\le\sqrt{n\sum_t\min(1,w_t^2)}$. Apply @lem-elliptical-potential.

:::

With $\delta=1/n$ the failure event, where $\hat R_n\le2n$, adds at most $2$ to the expectation. Since $\beta_n$ grows like $\sqrt{d\ln n}$, the expected regret is of order $d\sqrt n$ up to logarithms, with no dependence on the number of arms.
