---
title: "Matrix Derivatives"
sources: [cs229-1]
requires: [math/linear-algebra/vector-spaces/matrix-spaces-and-rank-one]
relations:
  related: [math/calculus/matrix/derivatives/linear-operator-derivatives]
status: draft
---

<!-- Added 2026-11-21 from Stanford CS229 lecture notes (version of 23 August 2026), Chapter 1 (matrix derivatives, normal equations) and Chapter 4 (gradient of the log determinant, used for Gaussian maximum likelihood), in our own wording; proofs written out in steps. Merged 2026-11-24 (owner): the log-determinant part (former part 3 of @prp-matrix-gradient-rules, proved by cofactors) now lives in @cor-log-det-differential, which keeps the 18.S096 id; its cofactor proof is step 1 of @thm-jacobi-formula. 2027-01-02: the trace defined. -->

Many learning objectives are scalar functions of a vector or a matrix of parameters. Arranging the partial derivatives in the shape of the argument gives compact rules that turn "set the gradient to zero" into a matrix equation.

::: {#def-matrix-gradient .definition name="Gradient with respect to a matrix"}

For $f:\mathbb{R}^{m\times n}\to\mathbb{R}$, the *gradient* of $f$ at $A$ is the $m\times n$ matrix of partial derivatives

$$
\begin{gathered}
\nabla_A f(A)=\\
\begin{bmatrix}\dfrac{\partial f}{\partial A_{11}}&\cdots&\dfrac{\partial f}{\partial A_{1n}}\\ \vdots&\ddots&\vdots\\ \dfrac{\partial f}{\partial A_{m1}}&\cdots&\dfrac{\partial f}{\partial A_{mn}}\end{bmatrix},\\
\bigl(\nabla_A f(A)\bigr)_{ij}=\frac{\partial f}{\partial A_{ij}}.
\end{gathered}
$$

For $n=1$ this is the usual gradient of a function of a vector. If $f$ is differentiable, then for a small change $\Delta$,

$$
\begin{aligned}
&f(A+\Delta)\\
&\quad=f(A)+\operatorname{tr}\bigl(\nabla_A f(A)^{\mathsf T}\Delta\bigr)\\
&\qquad+o(\lVert\Delta\rVert),
\end{aligned}
$$

where the *trace* $\operatorname{tr}M=\sum_iM_{ii}$ of a square matrix is the sum of its diagonal entries, so that $\operatorname{tr}(G^{\mathsf T}\Delta)=\sum_{i,j}G_{ij}\Delta_{ij}$.

:::

::: {#exm-matrix-gradient-1 .example name="A two by two case"}

Let $f(A)=\tfrac32A_{11}+5A_{12}^2+A_{21}A_{22}$ on $\mathbb{R}^{2\times2}$. Then

$$
\nabla_A f(A)=\begin{bmatrix}\tfrac32&10A_{12}\\ A_{22}&A_{21}\end{bmatrix}.
$$

:::

::: {#fig-matrix-derivatives-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,1.000) rectangle (1.000,2.000);
\node[lab] at (0.500,1.500) {$\frac{\partial f}{\partial A_{11}}$};
\draw[cell frame] (1.000,1.000) rectangle (2.000,2.000);
\node[lab] at (1.500,1.500) {$\frac{\partial f}{\partial A_{12}}$};
\draw[cell frame] (0.000,0.000) rectangle (1.000,1.000);
\node[lab] at (0.500,0.500) {$\frac{\partial f}{\partial A_{21}}$};
\draw[cell frame] (1.000,0.000) rectangle (2.000,1.000);
\node[lab] at (1.500,0.500) {$\frac{\partial f}{\partial A_{22}}$};
\node[lab] at (2.3,1.0) {$=$};
\draw[cell, fill=primaryLight] (2.600,1.000) rectangle (3.600,2.000);
\node[lab] at (3.100,1.500) {$\frac32$};
\draw[cell, fill=primaryLight] (3.600,1.000) rectangle (4.600,2.000);
\node[lab] at (4.100,1.500) {$10A_{12}$};
\draw[cell, fill=primaryLight] (2.600,0.000) rectangle (3.600,1.000);
\node[lab] at (3.100,0.500) {$A_{22}$};
\draw[cell, fill=primaryLight] (3.600,0.000) rectangle (4.600,1.000);
\node[lab] at (4.100,0.500) {$A_{21}$};
\node[lab, note, anchor=west] at (4.9,1.0) {$f=\tfrac32A_{11}+5A_{12}^2+A_{21}A_{22}$};
\end{tikzpicture}
\end{center}
```

@exm-matrix-gradient-1 entry by entry: each entry of the gradient is the partial derivative of $f$ with respect to the matching entry of $A$.

:::

::: {#fig-matrix-derivatives-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.0,0.0) rectangle (1.1,0.8); \node[lab] at (0.55,0.4) {$A_{11}$};
\draw[hl cell] (1.1,0.0) rectangle (2.2,0.8); \node[lab] at (1.65,0.4) {$A_{12}$};
\draw[cell frame] (0.0,-0.8) rectangle (1.1,0.0); \node[lab] at (0.55,-0.4) {$A_{21}$};
\draw[cell frame] (1.1,-0.8) rectangle (2.2,0.0); \node[lab] at (1.65,-0.4) {$A_{22}$};
\draw[cell frame] (3.6,0.0) rectangle (4.7,0.8); \node[lab] at (4.15,0.4) {$\frac32$};
\draw[hl cell] (4.7,0.0) rectangle (5.80,0.8); \node[lab] at (5.25,0.4) {$10A_{12}$};
\draw[cell frame] (3.6,-0.8) rectangle (4.7,0.0); \node[lab] at (4.15,-0.4) {$A_{22}$};
\draw[cell frame] (4.7,-0.8) rectangle (5.80,0.0); \node[lab] at (5.25,-0.4) {$A_{21}$};
\node[lab, above] at (1.1,0.85) {$A$}; \node[lab, above] at (4.7,0.85) {$\nabla_Af(A)$};
\draw[map] (2.3,0) -- node[lab, above] {$\partial f/\partial A_{ij}$} (3.5,0);
\end{tikzpicture}
\end{center}
```

The gradient with respect to a matrix has the shape of the matrix: entry $(i,j)$ is $\partial f/\partial A_{ij}$. Here the highlighted entry $A_{12}$ enters $f$ as $5A_{12}^2$, giving $10A_{12}$.

:::

::: {#prp-matrix-gradient-rules .proposition name="Gradients of traces and quadratic forms"}

1. For $A\in\mathbb{R}^{m\times n}$ and a fixed $B\in\mathbb{R}^{n\times m}$,

   $$
   \nabla_A\operatorname{tr}(AB)=B^{\mathsf T}.
   $$

2. For $\mathbf{x}\in\mathbb{R}^n$ and a fixed $\mathbf{b}\in\mathbb{R}^n$ and $B\in\mathbb{R}^{n\times n}$,

   $$
   \begin{gathered}
   \nabla_{\mathbf{x}}\,\mathbf{b}^{\mathsf T}\mathbf{x}=\mathbf{b},\\
   \nabla_{\mathbf{x}}\,\mathbf{x}^{\mathsf T}B\mathbf{x}=(B+B^{\mathsf T})\mathbf{x},
   \end{gathered}
   $$

   which is $2B\mathbf{x}$ when $B$ is symmetric.

3. For $\Theta\in\mathbb{R}^{m\times k}$ and a fixed $M\in\mathbb{R}^{m\times m}$,

   $$
   \begin{aligned}
   &\nabla_\Theta\operatorname{tr}(\Theta^{\mathsf T}M\Theta)\\
   &\quad=(M+M^{\mathsf T})\,\Theta .
   \end{aligned}
   $$

:::

::: {.proof}

1. $\operatorname{tr}(AB)=\sum_{k=1}^m\sum_{l=1}^nA_{kl}B_{lk}$, so $\partial/\partial A_{ij}$ of it is $B_{ji}=(B^{\mathsf T})_{ij}$.

2. $\mathbf{b}^{\mathsf T}\mathbf{x}=\sum_kb_kx_k$ has $\partial/\partial x_i$ equal to $b_i$. For the quadratic form, $\mathbf{x}^{\mathsf T}B\mathbf{x}=\sum_{k,l}x_kB_{kl}x_l$; differentiating in $x_i$ picks the terms with $k=i$ and those with $l=i$, giving $\sum_lB_{il}x_l+\sum_kx_kB_{ki}=(B\mathbf{x})_i+(B^{\mathsf T}\mathbf{x})_i$.

3. $\operatorname{tr}(\Theta^{\mathsf T}M\Theta)=\sum_{i,l,j}\Theta_{ij}M_{il}\Theta_{lj}$. Differentiating in $\Theta_{pq}$ picks the terms in which the first factor or the last one is $\Theta_{pq}$, giving $\sum_lM_{pl}\Theta_{lq}+\sum_i\Theta_{iq}M_{ip}=(M\Theta)_{pq}+(M^{\mathsf T}\Theta)_{pq}$.

:::

One more rule, for an invertible square matrix $A$, is proved at @cor-log-det-differential:
$$\nabla_A\log\lvert\det A\rvert=(A^{-1})^{\mathsf T}.$$

::: {#exm-matrix-derivatives-normal-equations .example name="The normal equations by differentiation"}

Stack $N$ training inputs as the rows of $X\in\mathbb{R}^{N\times d}$ and their targets in $\mathbf{y}\in\mathbb{R}^N$, and let

$$
\begin{aligned}
J(\boldsymbol\theta)&=\tfrac12\lVert X\boldsymbol\theta-\mathbf{y}\rVert^2\\
&=\tfrac12\bigl(\boldsymbol\theta^{\mathsf T}X^{\mathsf T}X\boldsymbol\theta\\
&\qquad-2\,(X^{\mathsf T}\mathbf{y})^{\mathsf T}\boldsymbol\theta+\mathbf{y}^{\mathsf T}\mathbf{y}\bigr).
\end{aligned}
$$

By part 2 of @prp-matrix-gradient-rules with the symmetric matrix $X^{\mathsf T}X$,

$$
\nabla_{\boldsymbol\theta}J=X^{\mathsf T}X\boldsymbol\theta-X^{\mathsf T}\mathbf{y}.
$$

Setting it to zero gives the normal equations $X^{\mathsf T}X\boldsymbol\theta=X^{\mathsf T}\mathbf{y}$ of @thm-least-squares-normal-equations, and when $X^{\mathsf T}X$ is invertible the minimizer is $\boldsymbol\theta=(X^{\mathsf T}X)^{-1}X^{\mathsf T}\mathbf{y}$. For instance, the points $(0,1),(1,2),(2,4)$ with a column of ones for the intercept give $X^{\mathsf T}X=\begin{bmatrix}3&3\\3&5\end{bmatrix}$, $X^{\mathsf T}\mathbf{y}=\begin{bmatrix}7\\10\end{bmatrix}$ and $\boldsymbol\theta=\bigl(\tfrac56,\tfrac32\bigr)$: the line $y=\tfrac56+\tfrac32x$.

:::

::: {#fig-matrix-derivatives-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, muted] (-2.2,0) -- (2.4,0) node[right, lab, tick] {$\theta_1$}; \draw[->, muted] (0,-1.6) -- (0,1.8) node[above, lab, tick] {$\theta_2$};
\draw[faint, primary, rotate around={25:(0.5,0.3)}] (0.5,0.3) ellipse[x radius=0.52, y radius=0.28];
\draw[faint, primary, rotate around={25:(0.5,0.3)}] (0.5,0.3) ellipse[x radius=1.05, y radius=0.56];
\draw[faint, primary, rotate around={25:(0.5,0.3)}] (0.5,0.3) ellipse[x radius=1.58, y radius=0.84];
\draw[faint, primary, rotate around={25:(0.5,0.3)}] (0.5,0.3) ellipse[x radius=2.10, y radius=1.12];
\fill[accent] (0.5,0.3) circle[pt] node[below right, lab, tick] {$\hat{\boldsymbol\theta}$};
\draw[->, emph, ink] (-0.9,1.0) -- (-1.4,1.5) node[above, lab, tick] {$\nabla J$};
\fill[ink] (-0.9,1.0) circle[pt];
\node[lab, note, anchor=west, align=left] at (2.8,0.3) {$\nabla J=X^{\mathsf T}X\boldsymbol\theta-X^{\mathsf T}\mathbf y$\\$=\mathbf 0$ at the bottom of the bowl:\\the normal equations};
\end{tikzpicture}
\end{center}
```

Level curves of the least squares cost $J(\boldsymbol\theta)$, a quadratic bowl. The gradient is perpendicular to the level curves and points uphill; it vanishes only at the minimiser $\hat{\boldsymbol\theta}$.

:::

**The trace trick.** A number equals its own trace, and $\operatorname{tr}(ABC)=\operatorname{tr}(CAB)=\operatorname{tr}(BCA)$. So $\mathbf{x}^{\mathsf T}\Sigma^{-1}\mathbf{x}=\operatorname{tr}(\Sigma^{-1}\mathbf{x}\mathbf{x}^{\mathsf T})$, which is linear in $\Sigma^{-1}$, and part 1 of @prp-matrix-gradient-rules differentiates it. With the log-determinant gradient this is how the maximum likelihood estimate of a Gaussian covariance is found (@thm-gda-mle).

**Second derivatives.** The *Hessian* of $f:\mathbb{R}^d\to\mathbb{R}$ is the $d\times d$ matrix $\nabla^2f$ with entries $\partial^2f/\partial\theta_i\,\partial\theta_j$ (@def-hessian-matrix). When these are continuous it is symmetric, and near $\boldsymbol\theta$
$$\begin{aligned}
f(\boldsymbol\theta+\Delta)&=f(\boldsymbol\theta)+\nabla f(\boldsymbol\theta)^{\mathsf T}\Delta\\
&\quad+\tfrac12\,\Delta^{\mathsf T}\,\nabla^2f(\boldsymbol\theta)\,\Delta\\
&\quad+o(\lVert\Delta\rVert^2)
\end{aligned}$$
(proved at @prp-quadratic-approximation). For the least squares cost above, differentiating $\nabla J=X^{\mathsf T}X\boldsymbol\theta-X^{\mathsf T}\mathbf y$ once more gives $\nabla^2J=X^{\mathsf T}X$: the same matrix at every point, and positive semidefinite since $\mathbf v^{\mathsf T}X^{\mathsf T}X\mathbf v=\lVert X\mathbf v\rVert^2\ge0$.
