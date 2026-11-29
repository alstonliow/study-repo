---
title: "The Spectral Theorem"
sources: [camib-la-8, mit1806-25]
requires: [math/linear-algebra/inner-product-spaces/adjoints-and-isometries, math/linear-algebra/endomorphisms/eigenvalues-of-endomorphisms]
status: draft
---

<!-- Merged 2026-11-29 (owner): exm-spectral-two-by-two (MIT 18.06 L25, symmetric-matrices) removed; it is the same matrix as item 1 of exm-spectral-theorem, whose rank-one decomposition and "projections add to I, product 0" come from it. -->

<!-- Added 2026-11-20 from Cambridge Part IB Linear Algebra (Michaelmas 2015 lecture notes), Section 8.4, in our own wording; examples ours (checked with sympy); proofs written out in steps. MIT 18.06 proves the spectral theorem for real symmetric matrices (thm-symmetric-real-eigenvalues, thm-spectral-theorem) and states the Hermitian and unitary facts (thm-hermitian-real-eigenvalues); the versions here are for self-adjoint and unitary maps on any finite-dimensional inner product space and carry generalizes=. Merges proposed to the owner. -->

<!-- Merged 2026-11-20 (owner): thm-symmetric-real-eigenvalues and thm-spectral-theorem (18.06 L25) merged into lem-self-adjoint-eigenvalues and cor-real-symmetric-orthogonally-diagonalisable, which gained the rank-one form sum lambda_i q_i q_i^T. -->

Throughout, $V$ is a finite-dimensional inner product space over $F=\mathbb R$ or $\mathbb C$, and $\alpha\in\operatorname{End}(V)$.

::: {#lem-self-adjoint-eigenvalues .lemma name="Eigenvalues of a self-adjoint map"}

If $\alpha$ is self-adjoint, then

1. every eigenvalue of $\alpha$ is real, and $\chi_\alpha$ has only real roots (even when $F=\mathbb R$, as a polynomial over $\mathbb C$);
2. eigenvectors for distinct eigenvalues are orthogonal.

:::

::: {.proof}

1. If $\alpha v=\lambda v$ with $v\ne0$, then $\lambda\lVert v\rVert^2=\langle\alpha v,v\rangle=\langle v,\alpha v\rangle=\bar\lambda\lVert v\rVert^2$, so $\lambda=\bar\lambda$.

2. For the roots of $\chi_\alpha$: in an orthonormal basis $[\alpha]=A$ with $A=A^{\mathsf H}$ (@thm-adjoint-exists). A complex root of $\chi_A$ is an eigenvalue of $\mathbf z\mapsto A\mathbf z$ on $\mathbb C^n$, which is self-adjoint for the standard inner product, so the root is real by step 1.

3. If $\alpha v=\lambda v$ and $\alpha w=\mu w$ with $\lambda\ne\mu$ (both real), then $\lambda\langle v,w\rangle=\langle\alpha v,w\rangle=\langle v,\alpha w\rangle=\mu\langle v,w\rangle$, so $\langle v,w\rangle=0$.

:::

::: {#lem-invariant-complement .lemma name="Invariant subspaces and adjoints"}

If $W\le V$ is $\alpha$-invariant ($\alpha W\subseteq W$), then $W^\perp$ is $\alpha^*$-invariant.

:::

::: {.proof}

If $v\in W^\perp$ and $w\in W$, then $\langle\alpha^*v,w\rangle=\langle v,\alpha w\rangle=0$ since $\alpha w\in W$. So $\alpha^*v\in W^\perp$.

:::

::: {#fig-spectral-theorem-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[x={(-0.5cm,-0.4cm)}, y={(1cm,0)}, z={(0,1cm)}]
\fill[tintA] (-1.2,-1.5,0) -- (1.6,-1.5,0) -- (1.6,1.6,0) -- (-1.2,1.6,0) -- cycle;
\draw[bold, accent] (0,0,-0.8) -- (0,0,1.7);
\fill[ink] (0,0,0) circle[pt];
\node[lab, note, accent] at (0,0.3,1.7) {$U$}; \node[lab, note, primary] at (1.4,1.5,0.2) {$U^\perp$};
\draw[->, emph, primary] (0.6,-0.6,0) to[bend left=30] (0.6,0.7,0);
\end{scope}
\node[lab, note, anchor=west, align=left] at (2.4,0.5) {$\alpha(U)\subseteq U$ and $\alpha=\alpha^*$\\$\Rightarrow\alpha(U^\perp)\subseteq U^\perp$:\\for $w\perp U$, $\langle\alpha w,u\rangle=\langle w,\alpha u\rangle=0$};
\end{tikzpicture}
\end{center}
```

The step that drives the induction in the spectral theorem: once an eigenvector line $U$ is found, a self-adjoint map also keeps the perpendicular plane, so the argument can continue inside $U^\perp$.

:::

::: {#thm-spectral-theorem-self-adjoint .theorem name="Spectral theorem for self-adjoint maps"}

If $\alpha\in\operatorname{End}(V)$ is self-adjoint, then $V$ has an orthonormal basis of eigenvectors of $\alpha$, and all eigenvalues are real. Equivalently, $V$ is the orthogonal direct sum of the eigenspaces of $\alpha$.

:::

::: {.proof}

Induction on $n=\dim V$; $n=0$ is trivial.

1. By @lem-self-adjoint-eigenvalues, $\chi_\alpha$ has a root $\lambda$, and $\lambda\in\mathbb R\subseteq F$. By @prp-eigenvalue-iff-root it is an eigenvalue of $\alpha$; take an eigenvector $e_1$ with $\lVert e_1\rVert=1$.

2. $W=\langle e_1\rangle$ is $\alpha$-invariant, so $W^\perp$ is $\alpha^*=\alpha$-invariant (@lem-invariant-complement), and $\alpha|_{W^\perp}$ is self-adjoint for the restricted inner product. $\dim W^\perp=n-1$ (@thm-orthogonal-complement).

3. By induction $W^\perp$ has an orthonormal basis $e_2,\dots,e_n$ of eigenvectors. Together with $e_1\perp W^\perp$ this is an orthonormal basis of $V$ of eigenvectors.

4. Grouping the basis by eigenvalue gives the orthogonal decomposition into eigenspaces (orthogonal by @lem-self-adjoint-eigenvalues).

:::

::: {#cor-real-symmetric-orthogonally-diagonalisable .corollary name="Matrix forms"}

1. For every real symmetric $A$ there is $P\in O(n)$ with $P^{\mathsf T}AP=P^{-1}AP=\Lambda$ diagonal and real. Equivalently, with $\mathbf q_i$ the columns of $P$ (orthonormal eigenvectors),
$$A=P\Lambda P^{\mathsf T}=\lambda_1\mathbf q_1\mathbf q_1^{\mathsf T}+\dots+\lambda_n\mathbf q_n\mathbf q_n^{\mathsf T}.$$
2. For every Hermitian $A$ there is $P\in U(n)$ with $P^{\mathsf H}AP=P^{-1}AP$ diagonal and real.

:::

::: {.proof}

Apply @thm-spectral-theorem-self-adjoint to $\mathbf x\mapsto A\mathbf x$ on $\mathbb R^n$ or $\mathbb C^n$ with the standard inner product, and let the columns of $P$ be the orthonormal eigenvectors. $P$ is orthogonal or unitary by @thm-isometry-characterisations. The sum of rank-one matrices is $(P\Lambda)P^{\mathsf T}$ multiplied as columns times rows (@thm-four-ways-to-multiply).

:::

Since $P^{\mathsf T}=P^{-1}$, the diagonalisation is a similarity and a congruence at once. So for a real symmetric form, the numbers $p$ and $q$ of Sylvester's law (@thm-sylvester-law-of-inertia) are the numbers of positive and negative eigenvalues of any matrix representing it in an orthonormal basis.

::: {#cor-simultaneous-diagonalisation-forms .corollary name="Diagonalising two forms at once"}

Let $\phi,\psi$ be symmetric bilinear forms on a finite-dimensional real vector space $V$, with $\phi$ positive definite. There is a basis $v_1,\dots,v_n$ with $\phi(v_i,v_j)=\delta_{ij}$ and $\psi(v_i,v_j)=0$ for $i\ne j$. In matrix form: if $A$ is positive definite and $B$ symmetric, there is an invertible $Q$ with $Q^{\mathsf T}AQ=I$ and $Q^{\mathsf T}BQ$ diagonal.

:::

::: {.proof}

1. $\phi$ is an inner product on $V$. By @lem-riesz-finite-dimensional, for each $w$ the functional $\psi(\cdot,w)$ is $\phi(\cdot,\beta w)$ for a unique $\beta w$; this defines $\beta\in\operatorname{End}(V)$ (linear by the same argument as in @thm-adjoint-exists).

2. $\beta$ is self-adjoint for $\phi$: $\phi(v,\beta w)=\psi(v,w)=\psi(w,v)=\phi(w,\beta v)=\phi(\beta v,w)$.

3. By @thm-spectral-theorem-self-adjoint there is a $\phi$-orthonormal basis $v_i$ with $\beta v_i=\lambda_iv_i$. Then $\psi(v_i,v_j)=\phi(v_i,\beta v_j)=\lambda_j\delta_{ij}$.

4. For matrices, take $V=\mathbb R^n$, $\phi(\mathbf x,\mathbf y)=\mathbf x^{\mathsf T}A\mathbf y$, $\psi(\mathbf x,\mathbf y)=\mathbf x^{\mathsf T}B\mathbf y$, and $Q=[v_1\ \cdots\ v_n]$.

:::

::: {#fig-spectral-theorem-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.3]
\begin{scope}[shift={(0,0)}]
\draw[->, muted] (-1.40,0) -- (1.5,0);
\draw[->, muted] (0,-1.40) -- (0,1.5);
\draw[emph, primary] (0,0) ellipse[x radius=1, y radius=0.5];
\draw[->, emph, accent] (0,0) -- (0.707,0.354) node[right, lab] {$v_1$};
\draw[->, emph, secondary] (0,0) -- (0.707,-0.354) node[right, lab] {$v_2$};
\node[lab, note, primary] at (-0.9,0.65) {$x^2+4y^2=1$};
\end{scope}
\node[lab, note, anchor=west, align=left] at (1.9,0.3) {$A$-orthonormal: $v_i^{\mathsf T}Av_j=\delta_{ij}$, both on the ellipse;\\the form $B=2xy$ is diagonal in this basis:\\$v_1^{\mathsf T}Bv_1=\frac12$,\ \ $v_2^{\mathsf T}Bv_2=-\frac12$,\ \ $v_1^{\mathsf T}Bv_2=0$};
\end{tikzpicture}
\end{center}
```

Part 2 of @exm-spectral-theorem. Treating the positive definite form $A$ as the inner product, its unit circle is the ellipse; $v_1,v_2$ are orthonormal for $A$ (conjugate half-diameters of the ellipse) and also diagonalise $B$, with the roots $\pm\frac12$ of $\det(B-tA)$ as diagonal entries.

:::

The diagonal entries of $Q^{\mathsf T}BQ$ are the roots of $\det(B-tA)=0$, since $\det(Q^{\mathsf T}(B-tA)Q)=\prod_i(\lambda_i-t)$. This is the setting of small oscillations in mechanics, with $A$ the kinetic and $B$ the potential energy.

::: {#thm-unitary-diagonalisable .theorem name="Unitary maps are diagonalisable" generalizes="thm-hermitian-real-eigenvalues"}

If $V$ is a complex inner product space and $\alpha\in U(V)$, then $V$ has an orthonormal basis of eigenvectors of $\alpha$, and every eigenvalue satisfies $\lvert\lambda\rvert=1$.

:::

::: {.proof}

1. If $\alpha v=\lambda v$ with $v\ne0$, then $\lVert v\rVert=\lVert\alpha v\rVert=\lvert\lambda\rvert\lVert v\rVert$ (@thm-isometry-characterisations), so $\lvert\lambda\rvert=1$.

2. Induction on $\dim V$. Over $\mathbb C$, $\chi_\alpha$ has a root, so $\alpha$ has a unit eigenvector $e_1$ with eigenvalue $\lambda$. $W=\langle e_1\rangle$ is invariant under $\alpha$ and under $\alpha^{-1}=\alpha^*$ (since $\alpha^{-1}e_1=\lambda^{-1}e_1$).

3. By @lem-invariant-complement applied to $\alpha^*$ (whose adjoint is $\alpha$), $W^\perp$ is $\alpha$-invariant. $\alpha|_{W^\perp}$ is still an isometry, so by induction $W^\perp$ has an orthonormal basis of eigenvectors; add $e_1$.

:::

::: {#fig-spectral-theorem-4}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw[->, muted] (-1.5,0) -- (1.60,0);
\draw[->, muted] (0,-1.5) -- (0,1.60);
\draw[emph, primary] (0,0) circle[radius=1];
\fill[accent] (0.940,0.342) circle[pt];
\fill[accent] (-0.342,0.940) circle[pt];
\fill[accent] (-0.940,-0.342) circle[pt];
\fill[accent] (0.342,-0.940) circle[pt];
\node[lab, note, primary] at (1.1,1.0) {$\lvert\lambda\rvert=1$};
\end{scope}
\node[lab, note, anchor=west, align=left] at (1.9,0.3) {unitary: $\lVert\alpha v\rVert=\lVert v\rVert$, so $\lvert\lambda\rvert=1$\\self-adjoint: eigenvalues on the real axis};
\end{tikzpicture}
\end{center}
```

Where eigenvalues live. A unitary map keeps lengths, so its eigenvalues lie on the unit circle (some example points marked); like a self-adjoint map, it has an orthonormal basis of eigenvectors.

:::

Over $\mathbb R$ this fails: a rotation of the plane by an angle other than $0$ or $\pi$ has no real eigenvector. The same proof works for every *normal* map ($\alpha\alpha^*=\alpha^*\alpha$) over $\mathbb C$.

::: {#exm-spectral-theorem .example name="Orthogonal diagonalisation and two forms"}

1. $A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ has eigenvalues $3$ and $1$ with unit eigenvectors $\frac1{\sqrt2}(1,1)^{\mathsf T}$ and $\frac1{\sqrt2}(1,-1)^{\mathsf T}$, which are orthogonal. With $P$ having these columns, $P^{\mathsf T}AP=\operatorname{diag}(3,1)$; the form $2x^2+2xy+2y^2$ is positive definite ($p=2$). As a sum of rank-one projections, $A=3\cdot\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}+1\cdot\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$; the two projection matrices add to $I$ and multiply to $0$.
2. Take $A=\operatorname{diag}(1,4)$ (positive definite) and $B=\begin{bmatrix}0&1\\1&0\end{bmatrix}$. $\det(B-tA)=4t^2-1$ has roots $\pm\frac12$. The vectors $v_1=\frac1{\sqrt2}(1,\frac12)^{\mathsf T}$ and $v_2=\frac1{\sqrt2}(1,-\frac12)^{\mathsf T}$ satisfy $v_i^{\mathsf T}Av_j=\delta_{ij}$ and $Q^{\mathsf T}BQ=\operatorname{diag}(\frac12,-\frac12)$ for $Q=[v_1\ v_2]$.

:::

::: {#fig-spectral-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.2]
\draw[->, faint] (-0.4,0) -- (2.0,0) node[lab, right] {$x$};
\draw[->, faint] (0,-0.4) -- (0,2.0) node[lab, above] {$y$};
\draw[hl, rotate=-45] (0,0) ellipse (1.600 and 0.924);
\draw[->, emph] (0,0) -- (0.653,0.653) node[lab, above right] {$\lambda=3$};
\draw[->, emph] (0,0) -- (1.131,-1.131) node[lab, below right] {$\lambda=1$};
\end{tikzpicture}
\end{center}
```

The curve $2x^2+2xy+2y^2=1$ of part 1 is an ellipse whose axes are the orthonormal eigenvectors $\frac1{\sqrt2}(1,1)$ and $\frac1{\sqrt2}(1,-1)$; in those coordinates it is $3u^2+v^2=1$, with semi-axes $1/\sqrt3$ and $1$.

:::
