---
title: "Mirror Descent"
sources: [res-stanford-ee364b-lectures-mirror-descent, res-bubeck-convex-opt-mirror-descent, res-bubeck-convex-opt-mirror-setups]
requires: [math/optimization/first-order-methods/projected-subgradient-method]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, slides "Mirror Descent", and Bubeck, Convex Optimization: Algorithms and Complexity (2015), §4.1–4.3, in our own wording. The proof is written in the proximal form (the argmin definition of the update), with our own steps, and treats the mirror map as differentiable on an open set containing the iterates, which is enough for the Euclidean and the entropy setups. Dual averaging and mirror prox are left out. -->

The projected subgradient method measures distances with the Euclidean norm, and its rate $RG/\sqrt k$ depends on the Euclidean size $R$ of the feasible set and the Euclidean size $G$ of the subgradients. On the probability simplex, with subgradients bounded in the max-norm, these constants are far from the natural ones. Mirror descent replaces $\tfrac12\lVert\cdot\rVert_2^2$ by another distance-generating function and adapts to other geometries.

::: {#def-bregman-divergence .definition name="Bregman divergence"}

Let $\Phi$ be a differentiable convex function. Its *Bregman divergence* is

$$
D_\Phi(x,y)=\Phi(x)-\Phi(y)-\nabla\Phi(y)^{\mathsf T}(x-y)\ \ge\ 0 .
$$

It is the gap between $\Phi$ and its tangent plane at $y$ (@thm-first-order-convexity). For $\Phi(x)=\tfrac12\lVert x\rVert_2^2$ it is $\tfrac12\lVert x-y\rVert_2^2$; for the negative entropy $\Phi(x)=\sum_ix_i\log x_i$ on the positive orthant it is $\sum_ix_i\log\frac{x_i}{y_i}-x_i+y_i$, which is the Kullback–Leibler divergence on the simplex.

:::

::: {#def-mirror-descent .definition name="Mirror descent"}

Let $X$ be a closed convex set, $\Phi$ a differentiable convex *mirror map* (distance-generating function) that is $\rho$-strongly convex on $X$ with respect to a norm $\lVert\cdot\rVert$, that is, $D_\Phi(x,y)\ge\frac\rho2\lVert x-y\rVert^2$ for $x,y\in X$. Starting at $x_1=\operatorname*{arg\,min}_{x\in X}\Phi(x)$, *mirror descent* iterates

$$
x_{k+1}=\operatorname*{arg\,min}_{x\in X}\Bigl\{\eta\,g_k^{\mathsf T}x+D_\Phi(x,x_k)\Bigr\},\qquad g_k\in\partial f(x_k),
$$

where $\eta>0$ is a step size. We assume the minimizer exists and lies where $\Phi$ is differentiable.

:::

The update minimizes a linearization of $f$ plus a penalty for moving far from $x_k$, measured by $D_\Phi$. The name comes from the equivalent form with an unconstrained step in the "mirror" (dual) coordinates, $\nabla\Phi(y_{k+1})=\nabla\Phi(x_k)-\eta g_k$, followed by a Bregman projection $x_{k+1}=\operatorname*{arg\,min}_{x\in X}D_\Phi(x,y_{k+1})$.

::: {#exm-mirror-descent-euclidean .example name="Euclidean setup"}

With $\Phi=\tfrac12\lVert\cdot\rVert_2^2$ the update is $x_{k+1}=\operatorname*{arg\,min}_{x\in X}\lVert x-(x_k-\eta g_k)\rVert_2^2/2$, which is exactly the projected subgradient method.

:::

::: {#exm-mirror-descent-simplex .example name="Entropy setup on the simplex: exponentiated gradient"}

Take $X=\Delta_n=\{x\succeq0\mid\mathbf 1^{\mathsf T}x=1\}$ and $\Phi$ the negative entropy. The mirror step is $y_{k+1,i}=x_{k,i}\,e^{-\eta g_{k,i}}$, and the Bregman projection onto the simplex is the renormalization $x_{k+1}=y_{k+1}/\lVert y_{k+1}\rVert_1$. The start is the uniform point $x_1=(1/n,\dots,1/n)$, and $\Phi(x)-\Phi(x_1)\le\log n$ on $\Delta_n$. By Pinsker's inequality $\Phi$ is $1$-strongly convex with respect to $\lVert\cdot\rVert_1$ on $\Delta_n$. The update is multiplicative: coordinates with a large subgradient component shrink.

:::

::: {#thm-mirror-descent-convergence .theorem name="Convergence of mirror descent"}

Let $f$ be convex on $X$ with $\lVert g\rVert_*\le L$ for all subgradients that occur ($\lVert\cdot\rVert_*$ the dual norm), let $R^2=\sup_{x\in X}\Phi(x)-\Phi(x_1)$, and let $\Phi$ be $\rho$-strongly convex w.r.t. $\lVert\cdot\rVert$. Then for every $x\in X$

$$
\sum_{i=1}^k\bigl(f(x_i)-f(x)\bigr)\le\frac{D_\Phi(x,x_1)}{\eta}+\frac{\eta L^2k}{2\rho},
$$

and with $\eta=\frac{R}{L}\sqrt{\frac{2\rho}{k}}$ the averaged iterate $\bar x_k=\frac1k\sum_{i\le k}x_i$ satisfies

$$
f(\bar x_k)-f^\star\le RL\sqrt{\frac{2}{\rho k}} .
$$

:::

::: {.proof}

1. *Three-point identity.* A direct expansion of the definition of $D_\Phi$ gives, for all $a,b,c$,
$$
D_\Phi(c,b)-D_\Phi(c,a)-D_\Phi(a,b)=\bigl(\nabla\Phi(a)-\nabla\Phi(b)\bigr)^{\mathsf T}(c-a).
$$

2. *Optimality of the update.* The point $x_{k+1}$ minimizes the convex function $x\mapsto\eta g_k^{\mathsf T}x+D_\Phi(x,x_k)$ over $X$, whose gradient is $\eta g_k+\nabla\Phi(x)-\nabla\Phi(x_k)$. So for every $x\in X$: $\bigl(\eta g_k+\nabla\Phi(x_{k+1})-\nabla\Phi(x_k)\bigr)^{\mathsf T}(x-x_{k+1})\ge0$. With step 1 ($a=x_{k+1}$, $b=x_k$, $c=x$) this reads
$$
\eta g_k^{\mathsf T}(x_{k+1}-x)\le D_\Phi(x,x_k)-D_\Phi(x,x_{k+1})-D_\Phi(x_{k+1},x_k).
$$

3. *One step.* Split $\eta g_k^{\mathsf T}(x_k-x)=\eta g_k^{\mathsf T}(x_k-x_{k+1})+\eta g_k^{\mathsf T}(x_{k+1}-x)$. By Hölder's inequality and strong convexity, $\eta g_k^{\mathsf T}(x_k-x_{k+1})-D_\Phi(x_{k+1},x_k)\le\eta L\lVert x_k-x_{k+1}\rVert-\frac\rho2\lVert x_k-x_{k+1}\rVert^2\le\frac{\eta^2L^2}{2\rho}$ (maximize the quadratic in $\lVert x_k-x_{k+1}\rVert$). Together with step 2,
$$
\eta g_k^{\mathsf T}(x_k-x)\le D_\Phi(x,x_k)-D_\Phi(x,x_{k+1})+\frac{\eta^2L^2}{2\rho}.
$$

4. *Sum.* By convexity $f(x_k)-f(x)\le g_k^{\mathsf T}(x_k-x)$. Sum over $k=1,\dots,K$; the Bregman terms telescope and $D_\Phi(x,x_{K+1})\ge0$, giving the first claim.

5. *Rate.* Since $x_1$ minimizes $\Phi$ over $X$, $\nabla\Phi(x_1)^{\mathsf T}(x-x_1)\ge0$, so $D_\Phi(x,x_1)\le\Phi(x)-\Phi(x_1)\le R^2$. Take $x=x^\star$, divide by $k$, use Jensen's inequality for $\bar x_k$, and substitute $\eta$.

:::

::: {#cor-mirror-descent-simplex .corollary name="Rate on the simplex"}

If $f$ is convex on $\Delta_n$ with all subgradients bounded as $\lVert g\rVert_\infty\le L$, then entropic mirror descent satisfies $f(\bar x_k)-f^\star\le L\sqrt{2\log n/k}$, whereas the projected subgradient method guarantees only $O(L\sqrt{n/k})$.

:::

::: {.proof}

Apply @thm-mirror-descent-convergence with $\lVert\cdot\rVert=\lVert\cdot\rVert_1$ (dual norm $\lVert\cdot\rVert_\infty$), $\rho=1$ and $R^2\le\log n$ from @exm-mirror-descent-simplex. For the Euclidean comparison: $\lVert g\rVert_2\le\sqrt n\,\lVert g\rVert_\infty$ and $\lVert x_1-x^\star\rVert_2\le\sqrt2$ on the simplex.

:::

The gain is the factor $\sqrt n/\sqrt{\log n}$ for problems such as minimizing a pointwise maximum over mixed strategies or portfolios. It comes entirely from fitting the distance to the geometry of the feasible set.
