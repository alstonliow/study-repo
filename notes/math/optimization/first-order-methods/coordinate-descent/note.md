---
title: "Coordinate Descent"
sources: [res-wright-2015-coordinate-descent-setting, res-wright-2015-coordinate-descent-randomized, res-wright-2015-coordinate-descent-separable-regularizer]
requires: [math/optimization/foundations/gradient-descent, math/optimization/first-order-methods/proximal-operators]
status: draft
---

<!-- Added 2026-12-03 from Wright, Coordinate Descent Algorithms (2015), §1, §3.3 and §3.7, in our own wording; the proof of the rate of randomized coordinate descent is written out in steps. Accelerated and parallel variants of the paper are left out. The numbers of the figure are our own (computed by hand). -->

Gradient descent moves all $n$ variables at once. *Coordinate descent* changes one variable at a time and leaves the others fixed. A step is cheap when the partial derivative $\partial f/\partial x_i$ can be updated without recomputing everything, as in regression, SVMs and graphical models, and one-variable subproblems often have closed-form solutions.

::: {#def-coordinate-descent .definition name="Coordinate descent"}

Let $f:\mathbb{R}^n\to\mathbb{R}$ be differentiable. *Coordinate descent* iterates $x_{k+1}=x_k-\alpha_k[\nabla f(x_k)]_{i_k}e_{i_k}$, where the coordinate $i_k$ is chosen

- cyclically ($i_k=k\bmod n+1$), or
- at random, uniformly and independently of the past (*randomized coordinate descent*).

Instead of a gradient step in coordinate $i_k$ one may minimize $f$ exactly over $x_{i_k}$ (*exact coordinate minimization*).

:::

::: {#fig-coordinate-descent-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\draw[->, faint] (-2,0) -- (3,0) node[lab, right] {$x_1$};
\draw[->, faint] (0,-0.5) -- (0,2.4) node[lab, above] {$x_2$};
\draw[hl] (2,1.5) -- (-1.2,1.5) -- (-1.2,0.96) -- (-0.768,0.96) -- (-0.768,0.614) -- (-0.491,0.614) -- (-0.491,0.393);
\foreach \a/\b in {2/1.5,-1.2/1.5,-1.2/0.96,-0.768/0.96,-0.768/0.614,-0.491/0.614,-0.491/0.393} { \fill[ink] (\a,\b) circle[pt]; }
\fill[accent] (0,0) circle[pt] node[lab, below right] {minimizer};
\end{tikzpicture}
\end{center}
```

Exact coordinate minimization of $f(x)=x_1^2+x_2^2+1.6\,x_1x_2$ from $(2,1.5)$: each step solves for one variable ($x_1\leftarrow-0.8x_2$, then $x_2\leftarrow-0.8x_1$) and moves parallel to an axis. The strong coupling between the variables makes the path slow.

:::

Coupling is what limits coordinate descent. Write $L_i$ for a coordinate Lipschitz constant, $|[\nabla f(x+te_i)]_i-[\nabla f(x)]_i|\le L_i|t|$ for all $x,t$, put $L_{\max}=\max_iL_i$, and let $L$ be the Lipschitz constant of $\nabla f$ (so that $L_{\max}\le L\le nL_{\max}$). For a quadratic $\frac12x^{\mathsf T}Ax$, $L_i=A_{ii}$ and $L=\lambda_{\max}(A)$.

::: {#thm-randomized-coordinate-descent-rate .theorem name="Rate of randomized coordinate descent"}

Let $f$ be convex with $L$-Lipschitz gradient and coordinate constants $L_i\le L_{\max}$. Suppose $f$ attains its minimum $f^\star$ and that the level set $\{f\le f(x_0)\}$ lies within distance $R_0$ of the minimizers. Randomized coordinate descent with $\alpha_k=1/L_{\max}$ satisfies

$$
\mathbb{E}f(x_k)-f^\star\le\frac{2nL_{\max}R_0^2}{k}.
$$

If $f$ is also $\sigma$-strongly convex, $f(y)\ge f(x)+\nabla f(x)^{\mathsf T}(y-x)+\frac\sigma2\lVert y-x\rVert^2$, then

$$
\mathbb{E}f(x_k)-f^\star\le\Bigl(1-\frac{\sigma}{nL_{\max}}\Bigr)^k\bigl(f(x_0)-f^\star\bigr).
$$

:::

::: {.proof}

1. *Decrease.* The coordinate Lipschitz condition gives the quadratic upper bound along $e_i$ as in the proof of @thm-descent-lemma. With $\alpha=1/L_{\max}$ and $i=i_k$:
$$
f(x_{k+1})\le f(x_k)-\frac1{2L_{\max}}[\nabla f(x_k)]_i^2 .
$$

2. *Expectation over $i_k$.* Since $x_k$ does not depend on $i_k$, and $i_k$ is uniform,
$$
\mathbb{E}_{i_k}f(x_{k+1})\le f(x_k)-\frac1{2nL_{\max}}\lVert\nabla f(x_k)\rVert^2 .
$$
Put $\phi_k=\mathbb{E}f(x_k)-f^\star$. Taking expectations, $\phi_{k+1}\le\phi_k-\frac1{2nL_{\max}}\mathbb{E}\lVert\nabla f(x_k)\rVert^2$ $(\ast)$, and by Jensen's inequality $\mathbb{E}\lVert\nabla f(x_k)\rVert^2\ge(\mathbb{E}\lVert\nabla f(x_k)\rVert)^2$.

3. *Convex case.* By convexity and the decrease of $f$ along the run ($x_k$ stays in the level set), $f(x_k)-f^\star\le\nabla f(x_k)^{\mathsf T}(x_k-x^\star)\le R_0\lVert\nabla f(x_k)\rVert$. Taking expectations, $\mathbb{E}\lVert\nabla f(x_k)\rVert\ge\phi_k/R_0$, hence, by $(\ast)$ and Jensen, $\phi_k-\phi_{k+1}\ge\frac{\phi_k^2}{2nL_{\max}R_0^2}$.

4. Dividing by $\phi_k\phi_{k+1}\le\phi_k^2$: $\frac1{\phi_{k+1}}-\frac1{\phi_k}=\frac{\phi_k-\phi_{k+1}}{\phi_k\phi_{k+1}}\ge\frac1{2nL_{\max}R_0^2}$. Summing, $\frac1{\phi_k}\ge\frac k{2nL_{\max}R_0^2}$, which is the first claim.

5. *Strongly convex case.* Minimizing the strong convexity inequality over $y$ gives $f^\star\ge f(x)-\frac1{2\sigma}\lVert\nabla f(x)\rVert^2$, that is, $\lVert\nabla f(x)\rVert^2\ge2\sigma(f(x)-f^\star)$. Inserting this into $(\ast)$ gives $\phi_{k+1}\le(1-\frac\sigma{nL_{\max}})\phi_k$, and induction gives the second claim.

:::

Compare with gradient descent with step $1/L$, whose rate is $\frac{2LR_0^2}{k}$. One coordinate step costs about $1/n$ of a gradient step, and the bound is $n L_{\max}$ against $L$. Since $L$ can be as large as $nL_{\max}$ (all variables strongly coupled) but is often close to $L_{\max}$, randomized coordinate descent is never much worse per unit of work and is much faster per iteration when partial derivatives are cheap.

## Separable nonsmooth terms

::: {#rmk-coordinate-descent-prox .remark name="Composite problems"}

For $F(x)=f(x)+\sum_ig_i(x_i)$ with $g_i$ convex (for example $\lambda\lVert x\rVert_1$ or box constraints), coordinate descent replaces the gradient step in coordinate $i$ by the one-dimensional proximal step $x_i\leftarrow\operatorname{prox}_{g_i/L_i}\bigl(x_i-\frac1{L_i}[\nabla f(x)]_i\bigr)$ (@def-proximal-operator). The separability of $g$ is essential: when a nonsmooth term couples the coordinates, coordinate descent can stall at a point that is not a minimizer.

:::

::: {#exm-coordinate-descent-lasso .example name="Lasso by coordinate descent"}

For $\frac12\lVert Ax-b\rVert^2+\lambda\lVert x\rVert_1$ with columns $a_i$ of $A$ and residual $r=b-Ax$, exact minimization over $x_i$ gives

$$
x_i\leftarrow\frac{S_\lambda\bigl(a_i^{\mathsf T}r+\lVert a_i\rVert^2x_i\bigr)}{\lVert a_i\rVert^2},
$$

and the residual is updated in $O(m)$ operations by $r\leftarrow r-a_i\,(x_i^{\rm new}-x_i^{\rm old})$. One cycle through all coordinates costs $O(mn)$, the same as a single gradient step.

:::
