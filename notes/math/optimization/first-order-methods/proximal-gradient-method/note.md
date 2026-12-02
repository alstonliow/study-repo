---
title: "Proximal Gradient Methods: ISTA and FISTA"
sources: [res-bubeck-convex-opt-ista-fista, res-parikh-boyd-prox-proximal-gradient]
requires: [math/optimization/first-order-methods/proximal-operators, math/optimization/foundations/gradient-descent]
relations:
  related: [math/optimization/descent-newton-interior-point/quadratic-rate-and-momentum]
status: draft
---

<!-- Added 2026-12-03 from Bubeck, Convex Optimization: Algorithms and Complexity (2015), §5.1, and Parikh and Boyd, Proximal Algorithms (2014), §4.2, in our own wording; the O(1/k) proof is written out in steps. The accelerated rate of FISTA is quoted from Bubeck without proof. -->

Many problems in statistics and signal processing have the composite form

$$
\min_{x\in\mathbb{R}^n}\ F(x)=f(x)+g(x),
$$

with $f$ convex and smooth (a data-fit term) and $g$ convex, closed, possibly nonsmooth but with a cheap proximal operator (a penalty such as $\lambda\lVert x\rVert_1$ or the indicator of a constraint set). The subgradient method ignores this structure and gets $O(1/\sqrt k)$. Taking a gradient step on $f$ and handling $g$ by its proximal operator recovers the $O(1/k)$ of gradient descent.

::: {#def-proximal-gradient-method .definition name="Proximal gradient method (ISTA)"}

Let $f$ be convex with $L$-Lipschitz gradient, $g$ closed, convex and proper. With step $1/L$ the *proximal gradient method* is

$$
x_{k+1}=\operatorname{prox}_{g/L}\!\Bigl(x_k-\frac1L\nabla f(x_k)\Bigr)=\operatorname*{arg\,min}_x\Bigl\{g(x)+\nabla f(x_k)^{\mathsf T}(x-x_k)+\frac L2\lVert x-x_k\rVert^2\Bigr\}.
$$

For $g=\lambda\lVert\cdot\rVert_1$ it is the *iterative shrinkage-thresholding algorithm* (ISTA): a gradient step followed by soft thresholding (@exm-prox-examples).

:::

The second form shows where the method comes from: $f$ is replaced by its quadratic upper bound at $x_k$ (the descent lemma, @thm-descent-lemma), $g$ is kept exactly, and the resulting majorizing function is minimized. For $g=0$ it is gradient descent, and for $g=I_C$ it is projected gradient descent.

::: {#exm-ista-lasso .example name="Lasso"}

For $F(x)=\frac12\lVert Ax-b\rVert_2^2+\lambda\lVert x\rVert_1$ one has $\nabla f(x)=A^{\mathsf T}(Ax-b)$, $L=\lambda_{\max}(A^{\mathsf T}A)$, and

$$
x_{k+1}=S_{\lambda/L}\Bigl(x_k-\tfrac1LA^{\mathsf T}(Ax_k-b)\Bigr),\qquad S_\tau(v)_i=\operatorname{sign}(v_i)(|v_i|-\tau)_+ .
$$

Each step costs two matrix–vector products, and the zero entries of $x_{k+1}$ are exact, not approximate.

:::

::: {#lem-proximal-gradient-inequality .lemma name="One-step inequality"}

Let $x^+=\operatorname{prox}_{g/L}(x-\frac1L\nabla f(x))$. Then for every $z$

$$
F(x^+)\le F(z)+\frac L2\bigl(\lVert z-x\rVert^2-\lVert z-x^+\rVert^2\bigr).
$$

:::

::: {.proof}

1. The quadratic upper bound used in the proof of @thm-descent-lemma gives $f(x^+)\le f(x)+\nabla f(x)^{\mathsf T}(x^+-x)+\frac L2\lVert x^+-x\rVert^2$. By convexity $f(z)\ge f(x)+\nabla f(x)^{\mathsf T}(z-x)$. Subtract: $f(x^+)\le f(z)+\nabla f(x)^{\mathsf T}(x^+-z)+\frac L2\lVert x^+-x\rVert^2$.

2. By @prp-prox-characterization, $L(x-x^+)-\nabla f(x)\in\partial g(x^+)$, so $g(z)\ge g(x^+)+\bigl(L(x-x^+)-\nabla f(x)\bigr)^{\mathsf T}(z-x^+)$.

3. Add step 1 to $g(x^+)\le g(z)-\bigl(L(x-x^+)-\nabla f(x)\bigr)^{\mathsf T}(z-x^+)$. The gradient terms cancel:
$$
F(x^+)\le F(z)+\frac L2\lVert x^+-x\rVert^2-L(x-x^+)^{\mathsf T}(z-x^+).
$$

4. Expanding $\lVert z-x\rVert^2=\lVert z-x^+\rVert^2+2(z-x^+)^{\mathsf T}(x^+-x)+\lVert x^+-x\rVert^2$ shows that the last two terms equal $\frac L2(\lVert z-x\rVert^2-\lVert z-x^+\rVert^2)$.

:::

::: {#thm-proximal-gradient-rate .theorem name="Rate of the proximal gradient method"}

Let $F=f+g$ be as in @def-proximal-gradient-method with a minimizer $x^\star$. Then the iterates satisfy $F(x_{k+1})\le F(x_k)$ and

$$
F(x_k)-F(x^\star)\le\frac{L\lVert x_0-x^\star\rVert^2}{2k},\qquad k\ge1 .
$$

:::

::: {.proof}

1. Take $z=x_k$ in @lem-proximal-gradient-inequality with $x=x_k$: $F(x_{k+1})\le F(x_k)-\frac L2\lVert x_{k+1}-x_k\rVert^2\le F(x_k)$, so the values decrease.

2. Take $z=x^\star$ and $x=x_i$: $F(x_{i+1})-F^\star\le\frac L2(\lVert x^\star-x_i\rVert^2-\lVert x^\star-x_{i+1}\rVert^2)$.

3. Sum over $i=0,\dots,k-1$; the right side telescopes to at most $\frac L2\lVert x^\star-x_0\rVert^2$.

4. By step 1, $F(x_k)\le F(x_{i+1})$ for $i+1\le k$, so $k\bigl(F(x_k)-F^\star\bigr)\le\sum_{i=0}^{k-1}\bigl(F(x_{i+1})-F^\star\bigr)$. Divide by $k$.

:::

::: {#def-fista .definition name="FISTA"}

*FISTA* (fast ISTA) adds Nesterov's extrapolation to the proximal gradient step. Put $y_1=x_0$, $t_1=1$ and iterate

$$
x_k=\operatorname{prox}_{g/L}\!\Bigl(y_k-\frac1L\nabla f(y_k)\Bigr),\qquad t_{k+1}=\frac{1+\sqrt{1+4t_k^2}}2,\qquad y_{k+1}=x_k+\frac{t_k-1}{t_{k+1}}(x_k-x_{k-1}).
$$

:::

Under the same assumptions as @thm-proximal-gradient-rate, FISTA attains $F(x_k)-F^\star\le\dfrac{2L\lVert x_0-x^\star\rVert^2}{(k+1)^2}$, the accelerated rate $O(1/k^2)$ of Nesterov's method for smooth functions at the price of one proximal evaluation per step (Beck and Teboulle; Bubeck §5.1 states a bound of this form with a slightly different constant, and the proof is not reproduced here). Like momentum on quadratics (@sec-math-optimization-descent-newton-interior-point-quadratic-rate-and-momentum), FISTA is not a descent method: $F(x_k)$ need not decrease at every step.
