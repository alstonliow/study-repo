---
title: "Proximal Operators"
sources: [res-parikh-boyd-prox-definition, res-parikh-boyd-prox-fixed-points, res-parikh-boyd-prox-moreau-decomposition]
requires: [math/optimization/first-order-methods/projected-subgradient-method]
status: draft
---

<!-- Added 2026-12-03 from Parikh and Boyd, Proximal Algorithms (2014), §1.1, 2.3 and 2.5, in our own wording; proofs written out in steps. The closed-form examples were derived from the optimality condition below. -->

The subgradient method treats the whole objective as a black box. When the objective is a sum of a smooth part and a simple nonsmooth part such as $\lambda\lVert x\rVert_1$, the nonsmooth part can be handled exactly by solving one small problem per step. That problem is the proximal operator.

::: {#def-proximal-operator .definition name="Proximal operator"}

Let $f:\mathbb{R}^n\to\mathbb{R}\cup\{+\infty\}$ be convex, closed and proper, and $\lambda>0$. The *proximal operator* of $\lambda f$ is

$$
\operatorname{prox}_{\lambda f}(v)=\operatorname*{arg\,min}_{x}\Bigl\{f(x)+\frac1{2\lambda}\lVert x-v\rVert_2^2\Bigr\}.
$$

:::

The objective is strongly convex, so the minimizer exists and is unique. The operator moves $v$ towards the minimizers of $f$ but stays close to $v$; $\lambda$ sets the trade-off. For $f=0$ it is the identity and for the indicator $f=I_C$ of a closed convex set it is the projection $\Pi_C$ (@def-euclidean-projection), so the proximal operator generalizes the projection.

::: {#prp-prox-characterization .proposition name="Characterization of the proximal point"}

$x=\operatorname{prox}_{\lambda f}(v)$ if and only if $\dfrac{v-x}{\lambda}\in\partial f(x)$.

:::

::: {.proof}

The function $x\mapsto f(x)+\frac1{2\lambda}\lVert x-v\rVert^2$ is minimized at $x$ if and only if $0$ lies in its subdifferential at $x$ (@prp-subdifferential-basic). By the sum rule (@prp-subgradient-calculus; the quadratic is finite everywhere) this subdifferential is $\partial f(x)+\frac1\lambda(x-v)$.

:::

::: {#exm-prox-examples .example name="Closed-form proximal operators"}

1. $f=\lVert\cdot\rVert_1$: the problem separates over coordinates. By @prp-prox-characterization and @exm-subgradient-l1, $v_i-x_i\in\lambda\,\partial|x_i|$. If $x_i\ne0$ this says $x_i=v_i-\lambda\operatorname{sign}(x_i)$, which needs $|v_i|>\lambda$; if $x_i=0$ it says $|v_i|\le\lambda$. Hence the *soft-thresholding* operator
$$
\bigl(\operatorname{prox}_{\lambda\lVert\cdot\rVert_1}(v)\bigr)_i=\operatorname{sign}(v_i)\,(|v_i|-\lambda)_+ .
$$
2. $f(x)=\frac12x^{\mathsf T}Ax-b^{\mathsf T}x$ with $A\succeq0$: the minimizer solves $(I+\lambda A)x=v+\lambda b$, so $\operatorname{prox}_{\lambda f}(v)=(I+\lambda A)^{-1}(v+\lambda b)$.
3. $f=\lVert\cdot\rVert_2$ (not squared): $\operatorname{prox}_{\lambda f}(v)=\bigl(1-\lambda/\lVert v\rVert_2\bigr)_+v$, a shrinkage of the whole vector towards $0$ (block soft-thresholding).

:::

::: {#fig-proximal-operators-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-3.4,0) -- (3.6,0) node[lab, right] {$v$};
\draw[->, faint] (0,-2.6) -- (0,2.6) node[lab, above] {$\operatorname{prox}(v)$};
\draw[faint] (-2.6,-2.6) -- (2.6,2.6);
\draw[emph] (-3.2,-2.2) -- (-1,0) -- (1,0) -- (3.2,2.2);
\node[lab, below] at (1,0) {$\lambda$};
\node[lab, below] at (-1,0) {$-\lambda$};
\end{tikzpicture}
\end{center}
```

Soft thresholding $\operatorname{prox}_{\lambda|\cdot|}$ (solid) against the identity (faint): it sets $|v|\le\lambda$ to zero and shifts larger values towards $0$ by $\lambda$.

:::

::: {#prp-prox-firmly-nonexpansive .proposition name="The proximal operator is firmly nonexpansive"}

For all $u,v$, with $x_u=\operatorname{prox}_{\lambda f}(u)$ and $x_v=\operatorname{prox}_{\lambda f}(v)$,

$$
\lVert x_u-x_v\rVert^2\le(u-v)^{\mathsf T}(x_u-x_v),\qquad\text{hence}\qquad\lVert x_u-x_v\rVert\le\lVert u-v\rVert .
$$

Moreover $x$ is a fixed point of $\operatorname{prox}_{\lambda f}$ if and only if $x$ minimizes $f$.

:::

::: {.proof}

1. By @prp-prox-characterization, $\frac{u-x_u}\lambda\in\partial f(x_u)$ and $\frac{v-x_v}\lambda\in\partial f(x_v)$. Add the two subgradient inequalities $f(x_v)\ge f(x_u)+g_u^{\mathsf T}(x_v-x_u)$ and $f(x_u)\ge f(x_v)+g_v^{\mathsf T}(x_u-x_v)$: the function values cancel and $(g_u-g_v)^{\mathsf T}(x_u-x_v)\ge0$ (monotonicity of the subdifferential).

2. Substitute $g_u-g_v=\frac1\lambda\bigl((u-v)-(x_u-x_v)\bigr)$: $(u-v)^{\mathsf T}(x_u-x_v)\ge\lVert x_u-x_v\rVert^2$.

3. The Cauchy–Schwarz inequality turns this into $\lVert x_u-x_v\rVert^2\le\lVert u-v\rVert\,\lVert x_u-x_v\rVert$, so the operator is nonexpansive.

4. $x=\operatorname{prox}_{\lambda f}(x)$ holds if and only if $0=\frac{x-x}\lambda\in\partial f(x)$ by @prp-prox-characterization, that is, if and only if $x$ minimizes $f$.

:::

So minimizing $f$ is the same as finding a fixed point of a nonexpansive map, and the *proximal point algorithm* $x_{k+1}=\operatorname{prox}_{\lambda f}(x_k)$ converges to a minimizer whenever one exists (a standard fixed-point result, not proved here). It is rarely used directly, because evaluating the proximal operator of $f$ is as hard as minimizing $f$; its value is that it is cheap for the simple pieces of a problem.

::: {#thm-moreau-decomposition .theorem name="Moreau decomposition"}

For $f$ closed, convex and proper with conjugate $f^*$ (@def-conjugate-function), and every $v$,

$$
v=\operatorname{prox}_f(v)+\operatorname{prox}_{f^*}(v).
$$

:::

::: {.proof}

1. Put $x=\operatorname{prox}_f(v)$ and $y=v-x$. By @prp-prox-characterization, $y\in\partial f(x)$.

2. For closed convex $f$, $y\in\partial f(x)$ holds if and only if $f(x)+f^*(y)=x^{\mathsf T}y$ (the equality case of @prp-fenchel-young), which is symmetric in $(x,y)$ and says $x\in\partial f^*(y)$.

3. So $v-y=x\in\partial f^*(y)$, which by @prp-prox-characterization (for $f^*$, $\lambda=1$) means $y=\operatorname{prox}_{f^*}(v)$. Hence $v=x+y$.

:::

::: {#exm-moreau-norm .example name="Projection onto a norm ball from a norm"}

For a norm $f=\lVert\cdot\rVert$ the conjugate is the indicator of the dual-norm unit ball $B_*$. Applying the theorem to $\lambda f$, whose conjugate is $y\mapsto\lambda f^*(y/\lambda)$, gives $\operatorname{prox}_{\lambda f}(v)=v-\lambda\operatorname{prox}_{f^*/\lambda}(v/\lambda)$, and for a norm $f^*/\lambda=I_{B_*}$ has proximal operator $\Pi_{B_*}$. Thus $\operatorname{prox}_{\lambda\lVert\cdot\rVert}(v)=v-\lambda\,\Pi_{B_*}(v/\lambda)$. For $\lVert\cdot\rVert_1$, $B_*$ is the cube $[-1,1]^n$, and $v-\lambda\Pi_{B_*}(v/\lambda)$ is $v$ minus its clipping to $[-\lambda,\lambda]$ coordinatewise, which is soft thresholding. Conversely, projecting onto a ball is as cheap as thresholding.

:::
