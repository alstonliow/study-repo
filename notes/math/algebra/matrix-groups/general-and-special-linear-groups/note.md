---
title: "General and Special Linear Groups"
sources: [camia-groups-8]
requires: [math/algebra/cosets-and-quotients/isomorphism-theorems, math/algebra/group-actions/important-actions]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Sections 8.1-8.2, in our own wording; proofs written out in steps. -->

Invertible matrices are the symmetries of a vector space, and the determinant splits them into the special linear group and a scalar quotient.

::: {#def-general-linear-group .definition name="General linear group"}

For a field $F$ (such as $\mathbb R$, $\mathbb C$ or $\mathbb F_p$),
$$\mathrm{GL}_n(F)=\{A\in M_{n\times n}(F):A\text{ invertible}\}=\{A:\det A\ne0\}$$
is a group under matrix multiplication, with identity $I$.

:::

::: {.proof}

Products of invertible matrices are invertible, $A^{-1}$ is invertible, $I$ is the identity, and matrix multiplication is associative (it represents composition of maps).

:::

::: {#prp-det-homomorphism .proposition name="The determinant homomorphism"}

$\det\colon\mathrm{GL}_n(F)\to F^{\times}=F\setminus\{0\}$ is a surjective homomorphism.

:::

::: {.proof}

1. $\det(AB)=\det A\det B$, and $\det A\ne0$ for invertible $A$.

2. For $x\in F^{\times}$, the diagonal matrix $\operatorname{diag}(x,1,\dots,1)$ has determinant $x$.

:::

::: {#def-special-linear-group .definition name="Special linear group"}

$\mathrm{SL}_n(F)=\ker\det=\{A\in\mathrm{GL}_n(F):\det A=1\}$. It is normal in $\mathrm{GL}_n(F)$, and $\mathrm{GL}_n(F)/\mathrm{SL}_n(F)\cong F^{\times}$ by @thm-first-isomorphism.

:::

::: {#fig-general-and-special-linear-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (-0.2,-1.2) rectangle (2.4,1.2); \node[lab] at (1.1,0.85) {$\mathrm{GL}_n$};
\draw[regionC] (0.1,-0.5) rectangle (2.1,0.4); \node[lab] at (1.1,-0.05) {$\mathrm{SL}_n$};
\draw[->, emph] (2.6,0) -- node[edge label, above] {$\det$} (4.0,0);
\draw[faint] (4.2,0) -- (6.4,0); \node[dot] at (5.0,0) {}; \node[lab, below] at (5.0,0) {$1$};
\node[lab, above] at (5.3,0.2) {$F^{\times}$};
\end{tikzpicture}
\end{center}
```

Matrices of the same determinant form a coset of $\mathrm{SL}_n(F)$; the determinant is the quotient map to $F^{\times}$.

:::

::: {#prp-gl-action-vectors .proposition name="Action on vectors"}

$\mathrm{GL}_n(\mathbb C)$ acts faithfully on $\mathbb C^n$ by $A\cdot v=Av$, with exactly two orbits: $\{0\}$ and $\mathbb C^n\setminus\{0\}$. The same holds for $\mathrm{GL}_n(\mathbb R)$ on $\mathbb R^n$.

:::

::: {.proof}

1. It is an action: $I v=v$ and $A(Bv)=(AB)v$.

2. Faithful: $Ae_k=e_k$ for all $k$ means each column of $A$ is $e_k$, so $A=I$.

3. $A0=0$ and $Av=0\iff v=0$ for invertible $A$, so $\{0\}$ is an orbit. For $v,w\ne0$, extend each to a basis and take the matrix sending the first basis to the second; it is invertible and sends $v$ to $w$.

:::

::: {#prp-gl-conjugation .proposition name="Conjugation and change of basis"}

$\mathrm{GL}_n(\mathbb C)$ acts on $M_{n\times n}(\mathbb C)$ by conjugation $P\cdot A=PAP^{-1}$; the orbits are the sets of matrices representing the same linear map in different bases. For $n=2$, each orbit contains a matrix of exactly one of the forms
$$\begin{pmatrix}\lambda&0\\0&\mu\end{pmatrix}\ (\lambda\ne\mu),\qquad\begin{pmatrix}\lambda&0\\0&\lambda\end{pmatrix},\qquad\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$$
(up to swapping $\lambda,\mu$ in the first), which are distinguished by the eigenvalues and the dimension of the eigenspace.

:::

::: {.proof}

1. $P\cdot(Q\cdot A)=PQAQ^{-1}P^{-1}=(PQ)\cdot A$ and $I\cdot A=A$.

2. If $B=PAP^{-1}$, the matrices $A$ and $B$ represent the same map in bases related by $P$.

3. The three forms are the Jordan forms of a $2\times2$ complex matrix: two distinct eigenvalues, a repeated eigenvalue with a $2$-dimensional eigenspace, or a repeated eigenvalue with a $1$-dimensional eigenspace.

:::

There are infinitely many orbits (one for each $\lambda I$, for example); "three types" refers to the shape of the normal form, not the number of orbits.
