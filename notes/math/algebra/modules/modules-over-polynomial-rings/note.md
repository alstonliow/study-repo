---
title: "Modules over F[X] and Normal Forms of Matrices"
sources: [camib-grm-3, camib-grms-4]
requires: [math/algebra/modules/structure-theorem-for-modules]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Sections 3.4-3.5, in our own wording; proofs written out in steps. The same results are proved by other methods in math/linear-algebra/endomorphisms. -->

A linear map $\alpha:V\to V$ on a finite-dimensional vector space makes $V$ a finitely generated torsion $F[X]$-module (@exm-module-examples). The structure theorem for the Euclidean domain $F[X]$ then gives the rational canonical form and, over $\mathbb C$, the Jordan normal form.

::: {#prp-fx-module-dictionary .proposition name="Dictionary"}

Let $V$ be finite-dimensional over $F$ and $\alpha\in\operatorname{End}(V)$, $V_\alpha$ the $F[X]$-module. Then $V_\alpha$ is finitely generated and torsion; submodules are the $\alpha$-invariant subspaces; and $V_\alpha\cong W_\beta$ as $F[X]$-modules iff there is an isomorphism $T:V\to W$ with $T\alpha=\beta T$, i.e. iff $\alpha$ and $\beta$ are similar.

:::

::: {.proof}

1. A basis of $V$ over $F$ generates $V_\alpha$ over $F[X]$, and $\chi_\alpha(\alpha)=0$ (@thm-cayley-hamilton), so $\chi_\alpha\cdot V=0$ and $V_\alpha$ is torsion.

2. An $F[X]$-submodule is an $F$-subspace closed under $X$, i.e. $\alpha$-invariant.

3. An $F[X]$-module homomorphism is an $F$-linear map commuting with $X$.

:::

::: {#thm-rational-canonical-form .theorem name="Rational canonical form"}

Let $\alpha\in\operatorname{End}(V)$. Then $V_\alpha\cong F[X]/(f_1)\oplus\dots\oplus F[X]/(f_t)$ with monic non-constant $f_1\mid f_2\mid\cdots\mid f_t$, uniquely determined. In a suitable basis $\alpha$ has the block diagonal matrix with companion blocks
$$C(f)=\begin{pmatrix}0&&&-a_0\\1&0&&-a_1\\&\ddots&&\vdots\\&&1&-a_{k-1}\end{pmatrix},\qquad f=X^k+a_{k-1}X^{k-1}+\dots+a_0.$$
Moreover $f_t$ is the minimal polynomial of $\alpha$ and $f_1\cdots f_t$ is its characteristic polynomial.

:::

::: {.proof}

1. By @thm-structure-theorem for the Euclidean domain $F[X]$, $V_\alpha$ is a direct sum of cyclic modules $F[X]/(f_i)$ and a free part $F[X]^r$; the free part must be $0$ since $V_\alpha$ is torsion.

2. On $F[X]/(f)$ with $f$ of degree $k$, the elements $1,X,\dots,X^{k-1}$ are an $F$-basis and $X$ maps $X^{i}\mapsto X^{i+1}$, and $X^k\mapsto-\sum a_iX^i$: the matrix of $X$ is $C(f)$.

3. $\operatorname{Ann}(V_\alpha)=(f_t)$ since $f_i\mid f_t$ for all $i$, so $f_t$ is the minimal polynomial of $\alpha$. The characteristic polynomial of a block matrix is the product of those of the blocks, and $\chi_{C(f)}=f$.

4. Uniqueness is that of invariant factors (@thm-structure-theorem).

:::

::: {#thm-cayley-hamilton-modules .theorem name="Cayley–Hamilton"}

The characteristic polynomial $\chi_\alpha$ satisfies $\chi_\alpha(\alpha)=0$.

:::

::: {.proof}

By @thm-rational-canonical-form, $\chi_\alpha=f_1\cdots f_t$ is a multiple of $f_t$, which kills $V_\alpha$ (it is the annihilator).

:::

::: {#thm-jordan-modules .theorem name="Jordan normal form"}

Let $F=\mathbb C$ (or any field over which $\chi_\alpha$ splits). Then $V_\alpha\cong\bigoplus\mathbb C[X]/((X-\lambda_i)^{k_i})$, and in a suitable basis $\alpha$ is block diagonal with Jordan blocks $J_{k_i}(\lambda_i)$.

:::

::: {.proof}

1. Primes of $\mathbb C[X]$ are the $X-\lambda$ (@cor-primary-decomposition), so the primary decomposition has summands $\mathbb C[X]/((X-\lambda)^k)$.

2. On $\mathbb C[X]/((X-\lambda)^k)$ use the basis $1,(X-\lambda),\dots,(X-\lambda)^{k-1}$: $X$ acts as $\lambda$ plus the shift $(X-\lambda)^j\mapsto(X-\lambda)^{j+1}$, which is the Jordan block $J_k(\lambda)$ (compare @thm-jordan-normal-form).

:::

::: {#cor-conjugacy-classes-matrices .corollary name="Conjugacy classes"}

Two matrices over $F$ are similar iff they have the same invariant factors. The conjugacy classes of $GL_n(F)$ (or $M_n(F)$) correspond to the lists $f_1\mid\cdots\mid f_t$ of monic polynomials with product of degree $n$ (and $f_1\cdots f_t(0)\ne0$ for $GL_n$).

:::

::: {#exm-conjugacy-gl2-f2 .example name="Classes in $GL_2(\mathbb F_2)$"}

The invariant-factor lists of degree $2$ with non-zero constant term over $\mathbb F_2$ are $(X+1,X+1)$, $((X+1)^2)$ and $(X^2+X+1)$, so $GL_2(\mathbb F_2)\cong S_3$ has three conjugacy classes.

:::
