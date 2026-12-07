---
title: "Orthogonal and Unitary Groups, Rotations and Reflections"
sources: [camia-groups-8]
requires: [math/algebra/matrix-groups/general-and-special-linear-groups]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Sections 8.3-8.5, in our own wording; proofs written out in steps. -->

The matrices that preserve lengths form the orthogonal group; in dimensions $2$ and $3$ they are exactly the rotations and reflections.

::: {#def-orthogonal-group .definition name="Orthogonal and special orthogonal groups"}

$$O(n)=\{A\in\mathrm{GL}_n(\mathbb R):A^{\mathsf T}A=I\},\qquad SO(n)=\{A\in O(n):\det A=1\}.$$
Equivalently the columns (or rows) of $A$ form an orthonormal basis.

:::

::: {#prp-orthogonal-isometries .proposition name="Orthogonal matrices preserve the dot product"}

For $A\in O(n)$ and $x,y\in\mathbb R^n$, $(Ax)\cdot(Ay)=x\cdot y$ and $|Ax|=|x|$. $O(n)$ is a subgroup of $\mathrm{GL}_n(\mathbb R)$, $\det\colon O(n)\to\{\pm1\}$ is a surjective homomorphism with kernel $SO(n)$, and $O(n)/SO(n)\cong C_2$.

:::

::: {.proof}

1. $(Ax)^{\mathsf T}(Ay)=x^{\mathsf T}A^{\mathsf T}Ay=x^{\mathsf T}y$; taking $y=x$ gives $|Ax|^2=|x|^2$.

2. Subgroup: $I\in O(n)$; for $A,B\in O(n)$ we have $B^{-1}=B^{\mathsf T}$, so $(AB^{-1})^{\mathsf T}(AB^{-1})=BA^{\mathsf T}AB^{-1}=BB^{-1}=I$.

3. $(\det A)^2=\det(A^{\mathsf T}A)=1$, so $\det A=\pm1$; $\det$ is multiplicative, and $\operatorname{diag}(-1,1,\dots,1)$ has determinant $-1$.

4. The quotient statement is @thm-first-isomorphism.

:::

::: {#prp-so2-rotations .proposition name="$SO(2)$ and $O(2)$"}

$SO(2)$ consists of the rotations $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ of $\mathbb R^2$ about $0$. Every element of $O(2)\setminus SO(2)$ is a reflection in a line through $0$.

:::

::: {.proof}

1. Let $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in SO(2)$. Then $A^{-1}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (as $\det A=1$) and $A^{-1}=A^{\mathsf T}$ give $d=a$ and $c=-b$, with $a^2+c^2=1$.

2. Put $a=\cos\theta$, $c=\sin\theta$; then $A=R_\theta$, which sends $e_1$ to $(\cos\theta,\sin\theta)$ and $e_2$ to $(-\sin\theta,\cos\theta)$.

3. If $\det A=-1$, then $A\operatorname{diag}(1,-1)^{-1}\in SO(2)$, so $A=R_\theta\operatorname{diag}(1,-1)$, which has trace $0$ and determinant $-1$, hence eigenvalues $1,-1$ with orthogonal eigenvectors: a reflection in the line of the $1$-eigenspace.

:::

::: {#fig-orthogonal-and-unitary-groups-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (-1.6,0)--(1.8,0); \draw[faint] (0,-1.4)--(0,1.6);
\draw[->, emph] (0,0)--(1.2,0) node[lab, below] {$e_1$};
\draw[->, emph] (0,0)--(0,1.2) node[lab, left] {$e_2$};
\draw[->, hl] (0,0)--(0.85,0.85) node[lab, right] {$R_\theta e_1$};
\draw[->, hl] (0,0)--(-0.85,0.85) node[lab, left] {$R_\theta e_2$};
\draw[->] (0.6,0) arc (0:45:0.6) node[lab, right] {$\theta$};
\end{tikzpicture}
\end{center}
```

$R_\theta$ rotates the orthonormal basis $e_1,e_2$ through the angle $\theta$.

:::

::: {#prp-so3-rotations .proposition name="Elements of $SO(3)$ and $O(3)$"}

Every $A\in SO(3)$ is a rotation about an axis through $0$. Every element of $O(3)$ is a product of at most three reflections in planes through $0$.

:::

::: {.proof}

1. The eigenvalues of $A\in SO(3)$ have absolute value $1$ (isometry) and product $\det A=1$. Complex ones come in conjugate pairs $\lambda,\bar\lambda$ with $\lambda\bar\lambda=1$, so the third eigenvalue is real and equals $1$; if all are real they are $\pm1$ with product $1$, so $1$ occurs.

2. Take a unit eigenvector for the eigenvalue $1$ as third vector of an orthonormal basis. In this basis $A=\begin{pmatrix}A'&0\\0&1\end{pmatrix}$ with $A'\in SO(2)$, since the third column is $e_3$ and, by orthogonality, so is the third row. By @prp-so2-rotations $A'=R_\theta$: a rotation about the axis $e_3$.

3. A rotation $R_\theta$ in the plane is a product of two reflections: $R_\theta=\operatorname{diag}(1,-1)\begin{pmatrix}\cos\theta&-\sin\theta\\-\sin\theta&-\cos\theta\end{pmatrix}$ (each factor is a symmetric orthogonal matrix of determinant $-1$, i.e. a reflection), so elements of $SO(3)$ are products of two reflections.

4. $O(3)=SO(3)\cup\operatorname{diag}(1,1,-1)SO(3)$, so an element of $O(3)\setminus SO(3)$ is a reflection times an element of $SO(3)$: at most three reflections. The matrix $-I$ needs three.

:::

::: {#def-unitary-group .definition name="Unitary groups"}

$U(n)=\{A\in\mathrm{GL}_n(\mathbb C):A^{\dagger}A=I\}$ with $A^{\dagger}=\bar A^{\mathsf T}$, and $SU(n)=\ker(\det\colon U(n)\to S^1)$. $U(n)$ preserves the complex dot product $(Ax)\cdot(Ay)=x\cdot y$ and $\det$ maps onto the unit circle: $|\det A|^2=\det(A^{\dagger}A)=1$, and $\operatorname{diag}(\lambda,1,\dots,1)\in U(n)$ for $|\lambda|=1$.

:::

::: {#exm-orthogonal-quotients .example name="Quotients"}

$O(n)/SO(n)\cong C_2$ and $U(n)/SU(n)\cong S^1$, by the first isomorphism theorem. $Q_8\le SU(2)$ (@def-quaternion-group).

:::
