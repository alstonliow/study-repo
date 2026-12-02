---
title: "Subgradients"
sources: [res-stanford-ee364b-lectures-subgradients]
requires: [math/optimization/duality/sensitivity-analysis]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, notes "Subgradients" (Spring 2022), in our own wording; proofs written out in steps. Quasigradients and the Clarke subdifferential of those notes are left out. -->

A convex function need not be differentiable, and the sublevel-set and Lagrangian constructions of convex optimization produce such functions all the time ($\lVert x\rVert_1$, a pointwise maximum, a dual function). The first-order condition of @thm-first-order-convexity says that the tangent plane of a differentiable convex function is a global underestimator. A subgradient keeps exactly this property and drops differentiability.

::: {#def-subgradient .definition name="Subgradient, subdifferential"}

Let $f:\mathbb{R}^n\to\mathbb{R}\cup\{+\infty\}$ and $x\in\operatorname{dom}f$. A vector $g\in\mathbb{R}^n$ is a *subgradient* of $f$ at $x$ if

$$
f(z)\ \ge\ f(x)+g^{\mathsf T}(z-x)\qquad\text{for all }z\in\operatorname{dom}f .
$$

The set of all subgradients of $f$ at $x$ is the *subdifferential* $\partial f(x)$. The function is *subdifferentiable* at $x$ if $\partial f(x)\ne\emptyset$.

:::

The affine function $z\mapsto f(x)+g^{\mathsf T}(z-x)$ touches $f$ at $x$ and stays below it everywhere; equivalently $(g,-1)$ defines a supporting hyperplane of $\operatorname{epi}f$ at $(x,f(x))$. A function can have many subgradients at a point where it has a kink.

::: {#fig-subgradients-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-2.6,0) -- (2.8,0) node[lab, right] {$z$};
\draw[->, faint] (0,-0.4) -- (0,2.7) node[lab, above] {$y$};
\draw[emph] (-2.5,2.5) -- (0,0) -- (2.5,2.5);
\draw[hl] (-2.5,-1.25) -- (2.5,1.25);
\draw[hl] (-2.0,0.5) -- (2.5,-0.625);
\node[lab, right] at (2.5,1.25) {$g=\tfrac12$};
\node[lab, right] at (2.5,-0.625) {$g=-\tfrac14$};
\node[lab, above left] at (-2.5,2.5) {$|z|$};
\end{tikzpicture}
\end{center}
```

The absolute value at $x=0$: every line through the origin with slope in $[-1,1]$ lies below the graph, so $\partial|\cdot|(0)=[-1,1]$. Away from $0$ the slope is the only subgradient.

:::

::: {#exm-subgradient-absolute-value .example name="Absolute value"}

For $f(z)=|z|$: $\partial f(x)=\{-1\}$ for $x<0$ and $\{1\}$ for $x>0$. At $x=0$ the condition $|z|\ge gz$ for all $z$ holds if and only if $g\in[-1,1]$, so $\partial f(0)=[-1,1]$.

:::

::: {#prp-subdifferential-basic .proposition name="Basic properties of the subdifferential"}

Let $f$ be a function and $x\in\operatorname{dom}f$.

1. $\partial f(x)$ is a closed convex set (even if $f$ is not convex).
2. If $f$ is convex and differentiable at $x$, then $\partial f(x)=\{\nabla f(x)\}$.
3. $x$ minimizes $f$ if and only if $0\in\partial f(x)$.

:::

::: {.proof}

1. By definition $\partial f(x)=\bigcap_{z\in\operatorname{dom}f}\{g\mid f(z)\ge f(x)+g^{\mathsf T}(z-x)\}$, an intersection of closed halfspaces.

2. By @thm-first-order-convexity, $\nabla f(x)$ is a subgradient. Conversely let $g\in\partial f(x)$ and take any direction $v$ and $t>0$: $f(x+tv)-f(x)\ge t\,g^{\mathsf T}v$. Dividing by $t$ and letting $t\to0$ gives $\nabla f(x)^{\mathsf T}v\ge g^{\mathsf T}v$ for every $v$. Replacing $v$ by $-v$ gives equality, so $g=\nabla f(x)$.

3. $0\in\partial f(x)$ means $f(z)\ge f(x)+0^{\mathsf T}(z-x)=f(x)$ for all $z$, which is the statement that $x$ is a global minimizer.

:::

Part 3 is the nonsmooth version of "$\nabla f(x)=0$": for convex differentiable $f$ it reduces to the stationarity condition of @cor-convex-stationary-global.

::: {#thm-subgradient-existence .theorem name="Existence of subgradients"}

If $f$ is convex and $x\in\operatorname{int}\operatorname{dom}f$, then $\partial f(x)$ is nonempty and bounded.

:::

::: {.proof}

1. The point $(x,f(x))$ lies on the boundary of the convex set $\operatorname{epi}f$ (@prp-epigraph-convex). By the supporting hyperplane theorem (@thm-supporting-hyperplane) there is $(a,b)\ne(0,0)$ with $a^{\mathsf T}(z-x)+b\,(t-f(x))\le0$ for all $(z,t)\in\operatorname{epi}f$.

2. Letting $t\to+\infty$ shows $b\le0$. If $b=0$ then $a^{\mathsf T}(z-x)\le0$ for all $z\in\operatorname{dom}f$, which is impossible for $a\ne0$ because $x$ is an interior point. Hence $b<0$.

3. Taking $t=f(z)$ and dividing by $-b>0$ gives $f(z)\ge f(x)+(-a/b)^{\mathsf T}(z-x)$, so $-a/b\in\partial f(x)$.

4. Boundedness: $f$ is bounded above by some $M$ on a small ball $\lVert y-x\rVert\le\epsilon$ inside the domain (a convex function is locally bounded at interior points). For $g\in\partial f(x)$ with $g\neq 0$ put $y=x+\epsilon g/\lVert g\rVert$. Then $M\ge f(y)\ge f(x)+\epsilon\lVert g\rVert$, so $\lVert g\rVert\le(M-f(x))/\epsilon$.

:::

At boundary points of the domain a convex function can fail to have a subgradient (the supporting hyperplane may be vertical); the algorithms below only need subgradients at the points they visit.

## Calculus of subgradients

Methods need one subgradient at a point, not the whole set. The rules below produce one, and the same rules give $\partial f(x)$ when $f$ is built from the pieces listed.

::: {#prp-subgradient-calculus .proposition name="Rules for subgradients"}

Let $f_1,\dots,f_m$ be convex and subdifferentiable at $x$.

1. (Scaling, sum) For $\alpha\ge0$, $\partial(\alpha f_1)(x)=\alpha\,\partial f_1(x)$. If $g_i\in\partial f_i(x)$, then $g_1+\dots+g_m\in\partial(f_1+\dots+f_m)(x)$ (equality of sets holds when the domains have a common interior point).
2. (Affine map) If $h(x)=f_1(Ax+b)$ and $g\in\partial f_1(Ax+b)$, then $A^{\mathsf T}g\in\partial h(x)$.
3. (Maximum) Let $f=\max_if_i$. If $f_k(x)=f(x)$ and $g\in\partial f_k(x)$, then $g\in\partial f(x)$. In particular, $\partial f(x)\supseteq\operatorname{conv}\bigcup\{\partial f_i(x)\mid f_i(x)=f(x)\}$ (with equality for the maximum of finitely many convex functions).

:::

::: {.proof}

1. For all $z$: $\sum_if_i(z)\ge\sum_i\bigl(f_i(x)+g_i^{\mathsf T}(z-x)\bigr)$, which is the subgradient inequality for the sum with $\sum_ig_i$. Scaling is the same computation.

2. $h(z)=f_1(Az+b)\ge f_1(Ax+b)+g^{\mathsf T}(Az-Ax)=h(x)+(A^{\mathsf T}g)^{\mathsf T}(z-x)$.

3. $f(z)\ge f_k(z)\ge f_k(x)+g^{\mathsf T}(z-x)=f(x)+g^{\mathsf T}(z-x)$, using $f_k(x)=f(x)$. Convex combinations of subgradients are subgradients because $\partial f(x)$ is convex (@prp-subdifferential-basic).

:::

The same argument works for a supremum $\sup_{\alpha}f_\alpha$ when the supremum is attained at some $\alpha$: a subgradient of an active $f_\alpha$ is a subgradient of the supremum.

::: {#exm-subgradient-l1 .example name="The $\ell_1$-norm"}

Write $\lVert x\rVert_1=\max\{s^{\mathsf T}x\mid s\in\{-1,1\}^n\}$, a maximum of $2^n$ linear functions. A function $s^{\mathsf T}x$ is active when $s_i=\operatorname{sign}(x_i)$ wherever $x_i\ne0$ and $s_i\in\{-1,1\}$ is arbitrary where $x_i=0$. By @prp-subgradient-calculus,

$$
\partial\lVert x\rVert_1=\bigl\{g\ \big|\ g_i=\operatorname{sign}(x_i)\text{ if }x_i\ne0,\ \ g_i\in[-1,1]\text{ if }x_i=0\bigr\}.
$$

At $x=0$ this is the whole cube $\lVert g\rVert_\infty\le1$.

:::

::: {#exm-subgradient-max-eigenvalue .example name="Largest eigenvalue"}

Let $f(x)=\lambda_{\max}(A_0+x_1A_1+\dots+x_nA_n)$ with symmetric $A_i$. Then $f(x)=\sup_{\lVert y\rVert_2=1}y^{\mathsf T}A(x)y$ is a supremum of functions affine in $x$, attained at an eigenvector $y$ of the largest eigenvalue. A subgradient is $g=(y^{\mathsf T}A_1y,\dots,y^{\mathsf T}A_ny)$.

:::

::: {#prp-subgradient-optimal-value .proposition name="Subgradient from a dual optimum"}

For a convex problem whose perturbed optimal value $p^\star(u,v)$ is as in @def-perturbed-problem, if strong duality holds and $(\lambda^\star,\nu^\star)$ is dual optimal, then $-(\lambda^\star,\nu^\star)\in\partial p^\star(0,0)$.

:::

::: {.proof}

The global sensitivity inequality of @thm-global-sensitivity, $p^\star(u,v)\ge p^\star(0,0)-\lambda^{\star\mathsf T}u-\nu^{\star\mathsf T}v$ for all $(u,v)$, is the subgradient inequality of @def-subgradient at $(0,0)$ with $g=-(\lambda^\star,\nu^\star)$.

:::
