---
title: "Coordinate Descent"
sources: [res-wright-2015-coordinate-descent-setting, res-wright-2015-coordinate-descent-randomized, res-wright-2015-coordinate-descent-separable-regularizer]
requires: [math/optimization/foundations/gradient-descent, math/optimization/convex-functions/convex-functions]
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

Coupling is what limits coordinate descent. Write $L_i$ for a coordinate Lipschitz constant, $|[\nabla f(x+te_i)]_i-[\nabla f(x)]_i|\le L_i|t|$ for all $x,t$, put $L_{\max}=\max_iL_i$, and let $L$ be the Lipschitz constant of $\nabla f$. Then $L_{\max}\le L$, and for convex $f$ also $L\le nL_{\max}$ (not shown here). For a quadratic $\frac12x^{\mathsf T}Ax$ with $A$ positive semidefinite, $L_i=A_{ii}$ and $L=\lambda_{\max}(A)$, which is at most $\operatorname{tr}A\le nL_{\max}$.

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

3. *Convex case.* $f$ decreases along the run, so $x_k$ stays in the level set. Let $x^\star$ be the minimizer nearest to $x_k$, so $\lVert x_k-x^\star\rVert\le R_0$. By convexity, $f(x_k)-f^\star\le\nabla f(x_k)^{\mathsf T}(x_k-x^\star)\le R_0\lVert\nabla f(x_k)\rVert$. Taking expectations, $\mathbb{E}\lVert\nabla f(x_k)\rVert\ge\phi_k/R_0$, hence, by $(\ast)$ and Jensen, $\phi_k-\phi_{k+1}\ge\frac{\phi_k^2}{2nL_{\max}R_0^2}$.

4. Dividing by $\phi_k\phi_{k+1}\le\phi_k^2$: $\frac1{\phi_{k+1}}-\frac1{\phi_k}=\frac{\phi_k-\phi_{k+1}}{\phi_k\phi_{k+1}}\ge\frac1{2nL_{\max}R_0^2}$. Summing, $\frac1{\phi_k}\ge\frac k{2nL_{\max}R_0^2}$, which is the first claim.

5. *Strongly convex case.* Minimizing the strong convexity inequality over $y$ gives $f^\star\ge f(x)-\frac1{2\sigma}\lVert\nabla f(x)\rVert^2$, that is, $\lVert\nabla f(x)\rVert^2\ge2\sigma(f(x)-f^\star)$. Inserting this into $(\ast)$ gives $\phi_{k+1}\le(1-\frac\sigma{nL_{\max}})\phi_k$, and induction gives the second claim.

:::

Compare with gradient descent with step $1/L$, whose rate is $\frac{2LR_0^2}{k}$. One coordinate step costs about $1/n$ of a gradient step, and the bound is $n L_{\max}$ against $L$. Since $L$ can be as large as $nL_{\max}$ (all variables strongly coupled) but is often close to $L_{\max}$, randomized coordinate descent is never much worse per unit of work and is much faster per iteration when partial derivatives are cheap.

## The lasso

<!-- 2026-12-28: section on the lasso with the optimality conditions and the program added, our own wording; the example moved to example.md with numbers; the remark on composite problems written as prose. -->

The *lasso* is least squares with an $\ell_1$ penalty (@def-regularization): for $A\in\mathbb R^{m\times n}$ with columns $a_i$ and $\lambda>0$, minimise
$$
F(x)=\tfrac12\lVert Ax-b\rVert^2+\lambda\lVert x\rVert_1 .
$$
Its solutions often have many zeros, so it also selects variables. $F$ has no gradient where some $x_i=0$, but in one variable the minimum has a closed form.

::: {#def-lasso-coordinate-descent .definition name="Coordinate descent for the lasso" specializes="def-coordinate-descent"}

Let $S_\lambda(u)=\operatorname{sign}(u)\max(\lvert u\rvert-\lambda,0)$ (*soft threshold*) and $r=b-Ax$. Go through $i=1,\dots,n$ again and again, and set
$$
x_i\leftarrow\frac{S_\lambda(\rho_i)}{\lVert a_i\rVert^2},\qquad\rho_i=a_i^{\mathsf T}r+\lVert a_i\rVert^2x_i ,
$$
the minimiser of $F$ over $x_i$ with the other variables fixed.

:::

That this is the minimiser is @prob-cs229hw-3-q3, by the two possible signs of $x_i$. The number $\rho_i$ is the product of $a_i$ with the residual of the other variables. If $\lvert\rho_i\rvert\le\lambda$, the variable is set to exactly $0$. A penalty $\frac\lambda2x_i^2$ would only divide by a larger number and never give $0$.

```{=latex}
\begin{algorithm}
\caption{Lasso by coordinate descent}
\begin{algorithmic}
\INPUT $A$ with columns $a_1,\dots,a_n\ne0$, $b$, $\lambda>0$, tolerance $\delta$
\STATE $x\gets0$; $r\gets b$
\REPEAT
    \FOR{$i=1,\dots,n$}
        \STATE $\rho\gets a_i^{\mathsf T}r+\lVert a_i\rVert^2x_i$; $x'\gets S_\lambda(\rho)/\lVert a_i\rVert^2$
        \STATE $r\gets r-a_i(x'-x_i)$; $x_i\gets x'$
    \ENDFOR
\UNTIL{no $x_i$ changed by more than $\delta$ in this cycle}
\RETURN $x$
\end{algorithmic}
\end{algorithm}
```

One cycle costs $O(mn)$, the same as one gradient step, because the residual is updated and not recomputed. For a model with an intercept, subtract the means from the columns of $A$ and from $b$ first; the intercept is $\bar b-\sum_i\bar a_ix_i$ with the old means. Skip columns that are $0$.

::: {#prp-lasso-optimality .proposition name="When a point solves the lasso"}

Let $r=b-Ax$. Then $x$ minimises $F$ if and only if for every $i$
$$
a_i^{\mathsf T}r=\lambda\operatorname{sign}(x_i)\ \text{ if }x_i\ne0,\qquad\lvert a_i^{\mathsf T}r\rvert\le\lambda\ \text{ if }x_i=0 .
$$

:::

::: {.proof}

1. *Necessary.* If $x_i\ne0$, $F$ is differentiable in $x_i$ with derivative $-a_i^{\mathsf T}r+\lambda\operatorname{sign}(x_i)$, which must be $0$. If $x_i=0$, the derivative to the right, $-a_i^{\mathsf T}r+\lambda$, must be $\ge0$, and the derivative to the left, $-a_i^{\mathsf T}r-\lambda$, must be $\le0$.

2. *Sufficient.* For any $y$, $\tfrac12\lVert r-Ay\rVert^2=\tfrac12\lVert r\rVert^2-r^{\mathsf T}Ay+\tfrac12\lVert Ay\rVert^2$, so
$$
F(x+y)-F(x)\ge\sum_i\bigl(\lambda\lvert x_i+y_i\rvert-\lambda\lvert x_i\rvert-(a_i^{\mathsf T}r)\,y_i\bigr).
$$

3. If $x_i\ne0$, let $s=\operatorname{sign}(x_i)$. Then $\lvert x_i+y_i\rvert\ge s(x_i+y_i)=\lvert x_i\rvert+sy_i$, and $(a_i^{\mathsf T}r)y_i=\lambda sy_i$, so the term is $\ge0$.

4. If $x_i=0$, the term is $\lambda\lvert y_i\rvert-(a_i^{\mathsf T}r)y_i\ge0$. So $F(x+y)\ge F(x)$ for every $y$.

:::

Step 1 uses one variable at a time. So a point that no coordinate step can improve satisfies the conditions, and is a minimiser of $F$ over all variables. (That the iterates approach such a point is not shown here.) The conditions are also a test for a program. And they show when nothing is selected: $x=0$ is a solution exactly when $\lambda\ge\max_i\lvert a_i^{\mathsf T}b\rvert$. A run is @exm-coordinate-descent-lasso.

## Separable nonsmooth terms

The lasso is one case of $F(x)=f(x)+\sum_ig_i(x_i)$ with a differentiable convex $f$ and convex $g_i$; box constraints are another. When the exact minimum over $x_i$ is not available, coordinate descent takes the one-dimensional proximal step $x_i\leftarrow\operatorname{prox}_{g_i/L_i}\bigl(x_i-\frac1{L_i}[\nabla f(x)]_i\bigr)$ (@def-proximal-operator). It matters that the nonsmooth part is a sum over the coordinates. A nonsmooth term that couples them can stop coordinate descent at a point that is not a minimiser: for $\lvert x_1-x_2\rvert+\tfrac1{10}(x_1+x_2)^2$ at $(1,1)$ no change of one variable helps, but the minimum is at $(0,0)$.
