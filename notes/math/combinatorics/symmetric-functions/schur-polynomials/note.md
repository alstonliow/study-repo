---
title: "Schur Polynomials, Jacobi–Trudi and the Hook-Content Formula"
sources: [mit18212-39]
requires: [math/combinatorics/symmetric-functions/symmetric-polynomials, math/combinatorics/young-tableaux/hook-length-formula, math/combinatorics/lattice-paths-and-tilings/lindstrom-gessel-viennot]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 39, in our own wording. The lecture states these theorems; their proofs are not yet written here. -->

::: {#thm-schur-symmetric .theorem name="Schur polynomials are symmetric and form a basis"}

For every partition $\lambda$ with at most $n$ parts, $s_\lambda(x_1,\dots,x_n)$ is a symmetric polynomial, and every symmetric polynomial is uniquely a linear combination $\sum_\lambda c_\lambda s_\lambda$ of Schur polynomials.

:::

<!-- TODO: proof of symmetry (Bender-Knuth involution) and of the basis property (triangularity with respect to monomial symmetric polynomials). -->

::: {#thm-jacobi-trudi .theorem name="Jacobi–Trudi identity"}

Let $\lambda$ have conjugate $\lambda'$ with $m$ parts. Then
$$
s_\lambda=\det\bigl(e_{\lambda'_i-i+j}\bigr)_{i,j=1}^{m}, \qquad\text{and also}\qquad s_\lambda=\det\bigl(h_{\lambda_i-i+j}\bigr)_{i,j=1}^{\ell(\lambda)},
$$
where $e_k=h_k=0$ for $k<0$.

:::

<!-- TODO: proof (via the LGV lemma, reading a tableau column by column as non-intersecting lattice paths). -->

::: {#exm-jacobi-trudi .example name="Shape (2,1)"}

$\lambda'=(2,1)$, so $s_{(2,1)}=\det\begin{pmatrix}e_2&e_3\\e_0&e_1\end{pmatrix}=e_1e_2-e_3$, as in @exm-schur-21.

:::

::: {#thm-hook-content .theorem name="Hook-content formula"}

Specializing $x_1=\dots=x_n=1$, the number of semistandard Young tableaux of shape $\lambda$ with entries in $\{1,\dots,n\}$ is
$$
s_\lambda(1^n)=\prod_{x\in\lambda}\frac{n+c(x)}{h(x)},
$$
where $c(i,j)=j-i$ is the content of the box $(i,j)$ and $h(x)$ its hook length (@def-hook).

:::

<!-- TODO: proof (evaluate the Jacobi-Trudi determinant at x = 1). -->

::: {#exm-hook-content .example name="Checks"}

For $\lambda=(2,1)$, $n=3$: contents $0,1,-1$, hooks $3,1,1$ give $\frac{3\cdot4\cdot2}{3}=8$. For $\lambda=(3,2)$, $n=3$ the formula gives $15$ and for $\lambda=(2,2,1)$, $n=4$ it gives $20$, matching a direct enumeration. As $n\to\infty$ with the shape fixed, the leading coefficient of $s_\lambda(1^n)$ is $f^\lambda/|\lambda|!$, the hook length formula (@thm-hook-length).

:::

::: {#fig-schur-polynomials-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.55) rectangle (0.55,0.00);
\node[lab] at (0.28,-0.28) {$0$};
\draw[cell frame] (0.55,-0.55) rectangle (1.10,0.00);
\node[lab] at (0.83,-0.28) {$1$};
\draw[cell frame] (0.00,-1.10) rectangle (0.55,-0.55);
\node[lab] at (0.28,-0.83) {$-1$};
\draw[cell frame] (2.60,-0.55) rectangle (3.15,0.00);
\node[lab] at (2.88,-0.28) {$3$};
\draw[cell frame] (3.15,-0.55) rectangle (3.70,0.00);
\node[lab] at (3.43,-0.28) {$1$};
\draw[cell frame] (2.60,-1.10) rectangle (3.15,-0.55);
\node[lab] at (2.88,-0.83) {$1$};
\node[lab,tick] at (0.5,-1.4) {contents}; \node[lab,tick] at (3.1,-1.4) {hooks};
\end{tikzpicture}
\end{center}
```

Contents $j-i$ and hook lengths of the shape $(2,1)$. For $n=3$ the hook-content formula gives $\frac{(3+0)(3+1)(3-1)}{3\cdot1\cdot1}=8$.

:::
