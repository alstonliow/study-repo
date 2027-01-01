---
title: "Natural Policy Gradient and TRPO"
sources: [spinningup-trpo]
requires: [ai/reinforcement-learning/proximal-policy-optimization, math/linear-algebra/positive-definite/positive-definite-matrices, math/statistics/point-estimation/kl-divergence-and-likelihood]
status: draft
---

<!-- 2027-01-01: after Spinning Up (the TRPO page: surrogate advantage, KL constraint, quadratic model, conjugate gradient with Hessian-vector products, backtracking line search), in our own wording. The propositions, their proofs, the figure and the run are our own. TODO: add sources for Kakade (2001, natural policy gradient) and Schulman et al. (2015, TRPO), which are not in raw/. -->
A gradient step of a fixed length in the parameters $\theta$ can change the policy very much or hardly at all. Take two actions, $1$ and $0$, with $\pi(1)=1/(1+e^{-\theta})$. Raising $\theta$ from $0$ to $1$ moves $\pi(1)$ from $0.5$ to $0.731$. Raising it from $5$ to $6$ moves it only from $0.9933$ to $0.9975$. How can one step a fixed distance between *policies* instead?

The idea is to measure the distance by the KL divergence of the new policy from the old one (@def-kl-divergence). For a small step this is a quadratic form in the step, and the best step under a quadratic limit has a formula.

::: {#def-fisher-policy .definition name="Fisher matrix of a policy"}

Let $d$ be a distribution of states and $\psi(s,a)=\nabla_\theta\log\pi_\theta(a\mid s)$. The *Fisher matrix* of $\pi_\theta$ is

$$
F=\mathbb E_{s\sim d,\,a\sim\pi_\theta}\bigl[\psi\,\psi^{\mathsf T}\bigr].
$$

:::

It is positive semidefinite, since $x^{\mathsf T}Fx=\mathbb E(x^{\mathsf T}\psi)^2$. In the two-action example $F=\pi(1)\pi(0)$: it is $0.25$ at $\theta=0$ and $0.0066$ at $\theta=5$.

::: {#prp-kl-quadratic .proposition name="KL to second order"}

For finitely many states and actions and a positive, three times continuously differentiable policy,

$$
\begin{aligned}
&\mathbb E_{s\sim d}\,\mathrm{KL}\bigl(\pi_\theta\,\|\,\pi_{\theta+\Delta}\bigr)\\
&\quad=\tfrac12\Delta^{\mathsf T}F\Delta+O(\|\Delta\|^3).
\end{aligned}
$$

:::

::: {.proof}

1. Fix $s$ and let $h(\Delta)=-\sum_a\pi_\theta(a)\log\bigl(\pi_{\theta+\Delta}(a)/\pi_\theta(a)\bigr)$. Then $h(0)=0$.

2. $\nabla h(0)=-\sum_a\nabla\pi_\theta(a)=0$, because $\sum_a\pi_\theta(a)=1$ for every $\theta$.

3. Differentiating $\log\pi$ twice gives $\nabla^2\log\pi=\nabla^2\pi/\pi-\psi\psi^{\mathsf T}$.

4. Hence
$$
\begin{aligned}
\nabla^2h(0)&=-\sum_a\pi\,\nabla^2\log\pi\\
&=-\sum_a\nabla^2\pi+\sum_a\pi\,\psi\psi^{\mathsf T}\\
&=\sum_a\pi\,\psi\psi^{\mathsf T},
\end{aligned}
$$
again because the probabilities sum to $1$.

5. Apply Taylor's formula to $h$ and average over $s$. $\square$

:::

::: {#def-natural-gradient .definition name="Natural gradient"}

Let $g$ be the policy gradient and $F$ positive definite. The *natural gradient* is $x=F^{-1}g$. The *natural gradient step* of size $\delta>0$ is

$$
\Delta=\sqrt{\frac{2\delta}{g^{\mathsf T}x}}\;x.
$$

:::

::: {#thm-natural-gradient-step .theorem name="The best step under a quadratic limit"}

Let $F$ be positive definite, $g\ne0$ and $\delta>0$. The step $\Delta$ of @def-natural-gradient is the only maximiser of $g^{\mathsf T}\Delta$ subject to $\tfrac12\Delta^{\mathsf T}F\Delta\le\delta$.

:::

::: {.proof}

1. Let $u=F^{1/2}\Delta$. The limit reads $\|u\|^2\le2\delta$, and $g^{\mathsf T}\Delta=(F^{-1/2}g)^{\mathsf T}u$.

2. By the Cauchy–Schwarz inequality this is at most $\|F^{-1/2}g\|\sqrt{2\delta}$, with equality only if $u$ is the positive multiple of $F^{-1/2}g$ of length $\sqrt{2\delta}$.

3. Solve for $\Delta=F^{-1/2}u$, using $\|F^{-1/2}g\|^2=g^{\mathsf T}F^{-1}g=g^{\mathsf T}x$. $\square$

:::

::: {#fig-natural-policy-gradient-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.2cm,y=1.4cm]
\draw[->] (-1,0) -- (1.5,0) node[lab,anchor=west] {$\Delta_1$}; \draw[->] (0,-2.2) -- (0,2.4) node[lab,anchor=south] {$\Delta_2$}; \draw[emph] (0,0) ellipse [x radius=0.5, y radius=2];
\draw[->, hl] (0,0) -- (0.224,1.789) node[lab,anchor=west] {natural step}; \draw[->, emph] (0,0) -- (0.496,0.248) node[lab,anchor=south west] {along $g$};
\end{tikzpicture}
\end{center}
```

A schematic with $F$ diagonal with entries $4$ and $0.25$, $g=(1,0.5)$ and $\delta=0.5$. Both steps end on the ellipse of allowed steps. The natural step raises $g^{\mathsf T}\Delta$ to $1.118$, the step along $g$ only to $0.620$.

:::

The natural direction also does not depend on how the policy is written.

::: {#prp-natural-gradient-invariance .proposition name="Invariance under a change of parameters"}

Let $\varphi=M\theta$ with $M$ invertible. The natural direction in $\varphi$ is $M$ times the natural direction in $\theta$.

:::

::: {.proof}

1. By the chain rule $g_\varphi=M^{-\mathsf T}g$ and $\psi_\varphi=M^{-\mathsf T}\psi$.

2. So $F_\varphi=M^{-\mathsf T}FM^{-1}$.

3. Hence $F_\varphi^{-1}g_\varphi=MF^{-1}M^{\mathsf T}M^{-\mathsf T}g=MF^{-1}g$. $\square$

:::

The direction can also be read off a critic that is linear in $\psi$.

::: {#prp-compatible-critic .proposition name="Compatible critic"}

Let $w^\star$ minimise $\mathbb E\bigl[(w^{\mathsf T}\psi-A)^2\bigr]$ for an advantage $A(s,a)$, with $s\sim d$, $a\sim\pi_\theta$. Then $Fw^\star=\mathbb E[\psi A]$.

:::

::: {.proof}

The function is convex in $w$. At a minimum its gradient $2\,\mathbb E\bigl[\psi(\psi^{\mathsf T}w-A)\bigr]$ is zero. $\square$

:::

With $d=d^\pi$ and $A=A^\pi$ the policy gradient is $g=\mathbb E[\psi A]/(1-\gamma)$. So for invertible $F$, $w^\star$ is the natural direction up to the factor $1-\gamma$.

For a softmax table with one logit $\theta_{s,a}$ per pair, take $w_{s,a}=A^\pi(s,a)$. Then $w^{\mathsf T}\psi(s,a)=A(s,a)-\sum_b\pi(b\mid s)A(s,b)=A(s,a)$, so the error is zero. Here $F$ is singular, and this is one solution. The step $\theta\gets\theta+\eta A$ gives

$$
\pi_{\text{new}}(a\mid s)\propto\pi(a\mid s)\,e^{\eta A(s,a)}.
$$

That is a multiplicative weights update (@def-multiplicative-weights) in every state.

## Solving for the direction

A network has too many parameters to form $F$. Conjugate gradients (@sec-math-numerical-krylov-methods-conjugate-gradient) solve $Fx=g$ using only products $Fp$. In exact arithmetic they finish in at most as many steps as $x$ has entries (@thm-cg-properties); in practice one stops much earlier.

```{=latex}
\begin{algorithm}
\caption{Conjugate gradients for $Fx=g$}
\begin{algorithmic}
\INPUT routine $p\mapsto Fp$, $g$, $n_{\text{cg}}$, tolerance
\STATE $x\gets0$; $r\gets g$; $p\gets g$
\FOR{$i=1$ \textbf{to} $n_{\text{cg}}$}
    \STATE if $r^{\mathsf T}r<$ tolerance: stop
    \STATE $q\gets Fp$; $\alpha\gets r^{\mathsf T}r/(p^{\mathsf T}q)$
    \STATE $x\gets x+\alpha p$; $r'\gets r-\alpha q$
    \STATE $p\gets r'+(r'^{\mathsf T}r'/r^{\mathsf T}r)\,p$; $r\gets r'$
\ENDFOR
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

On a batch of $N$ steps the product is $Fp\approx\frac1N\sum\psi\,(\psi^{\mathsf T}p)$, so $F$ is never formed. This uses the sampled actions. With automatic differentiation, programs take the gradient of $(\nabla\mathrm{KL})^{\mathsf T}p$ for the batch mean of the KL, which by @prp-kl-quadratic is the product with $F$ at $\theta_{\text{old}}$, now summed over all actions in each state. The two estimates differ a little; the example below uses the second. A small *damping* term $cp$ is added to keep the system well posed.

## Trust region policy optimisation

The quadratic model is only approximate, so a full step may break the limit or even lower the objective. TRPO checks both and shortens the step if needed.

::: {#def-trpo .definition name="Trust region policy optimisation"}

*Trust region policy optimisation* (TRPO) takes the natural gradient step for the surrogate $L_{\pi_{\text{old}}}$ and then searches back along it until the surrogate has improved and the mean KL divergence is at most $\delta$.

:::

```{=latex}
\begin{algorithm}
\caption{One TRPO update}
\begin{algorithmic}
\INPUT $\theta_{\text{old}}$, $\delta$, damping $c$, factor $\beta<1$, $J$
\STATE collect a batch with $\pi_{\text{old}}$; estimate $\hat A_t$
\STATE $g\gets$ gradient of $L$ at $\theta_{\text{old}}$
\STATE $x\gets$ CG for $(F+cI)x=g$
\STATE $\Delta\gets\sqrt{2\delta/(x^{\mathsf T}(F+cI)x)}\;x$ ($0$ if $x=0$)
\STATE $\theta\gets\theta_{\text{old}}$
\FOR{$j=0$ \textbf{to} $J$}
    \STATE $\theta'\gets\theta_{\text{old}}+\beta^j\Delta$
    \IF{$L(\theta')>L(\theta_{\text{old}})$ and KL $\le\delta$}
        \STATE $\theta\gets\theta'$; \textbf{break}
    \ENDIF
\ENDFOR
\STATE fit the critic; \textbf{return} $\theta$
\end{algorithmic}
\end{algorithm}
```

Here $L(\theta)=\frac1N\sum\rho_t\hat A_t$ with $\rho_t=\pi_\theta(a_t\mid s_t)/\pi_{\text{old}}(a_t\mid s_t)$, and KL is the batch mean of $\mathrm{KL}(\pi_{\text{old}}\,\|\,\pi_\theta)$. The constant $1/(1-\gamma)$ of the surrogate is dropped: it does not change the direction or the scaled step. Usual settings are $\delta=0.01$, $c=0.1$, ten CG steps, $\beta=0.8$ and $J=10$.

PPO (@def-ppo) aims at the same limit with plain gradient steps and a clipped objective. One update with all numbers is in @exm-natural-policy-gradient-step.
