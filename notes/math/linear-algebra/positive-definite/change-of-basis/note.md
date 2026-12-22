---
title: "Change of Basis and Image Compression"
sources: [mit1806-31]
requires: [math/linear-algebra/positive-definite/linear-transformations, math/linear-algebra/eigenvalues/similar-matrices-and-jordan-form]
status: draft
---

<!-- Added 2026-11-18 from MIT 18.06SC (Fall 2011), Lecture 31, in our own wording; proofs written out in steps. -->

::: {#prp-change-of-coordinates .proposition name="Change of coordinates"}

Let the columns of an invertible $n\times n$ matrix $W$ be a basis $\mathbf{w}_1,\dots,\mathbf{w}_n$ of $\mathbb{R}^n$. A vector $\mathbf{x}$ (standard coordinates) has coordinates $\mathbf{c}$ in the new basis exactly when
$$\mathbf{x}=W\mathbf{c},\qquad \mathbf{c}=W^{-1}\mathbf{x}.$$
If the basis is orthonormal, $\mathbf{c}=W^{\mathsf T}\mathbf{x}$, i.e. $c_i=\mathbf{w}_i^{\mathsf T}\mathbf{x}$.

:::

::: {.proof}

1. $\mathbf{x}=c_1\mathbf{w}_1+\dots+c_n\mathbf{w}_n=W\mathbf{c}$ by @def-matrix-times-vector; $W$ is invertible, so $\mathbf{c}=W^{-1}\mathbf{x}$.

2. For orthonormal columns $W^{-1}=W^{\mathsf T}$ (@def-orthogonal-matrix).

:::

::: {#fig-change-of-basis-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=1.0]
\foreach \a in {0,1,2} \draw[faint] ({2*\a},{0.5*\a}) -- ({2*\a+1},{0.5*\a+3});
\foreach \b in {0,1,2} \draw[faint] ({0.5*\b},{1.5*\b}) -- ({0.5*\b+4},{1.5*\b+1});
\draw[->] (-0.4,0) -- (5.2,0); \draw[->] (0,-0.4) -- (0,3.6);
\draw[dashed] (3,0.75) -- (3.5,2.25) -- (0.5,1.5);
\draw[->, emph, primary] (0,0) -- (2,0.5) node[lab, below right] {$\mathbf w_1$};
\draw[->, emph, primary] (0,0) -- (0.5,1.5) node[lab, left] {$\mathbf w_2$};
\draw[->, hl] (0,0) -- (3.5,2.25) node[lab, above right] {$\mathbf x=1.5\,\mathbf w_1+\mathbf w_2$};
\end{tikzpicture}
\end{center}
```

One vector, two coordinate systems. In the basis $\mathbf w_1,\mathbf w_2$ (grid lines) the vector $\mathbf x$ has coordinates $\mathbf c=(1.5,1)$, since $\mathbf x=W\mathbf c$; its standard coordinates are the entries of $\mathbf x$ itself.

:::

<!-- Merged 2026-11-20 (owner): the block thm-change-of-basis-similar was removed in favour of prp-endomorphism-change-of-basis (Cambridge IB Linear Algebra), which states it for any field or inner product space with a full proof. -->

**Change of basis gives a similar matrix.** If $T:\mathbb{R}^n\to\mathbb{R}^n$ has matrix $A$ in one basis and $B$ in another, and $M$ converts coordinates in the second basis to coordinates in the first, then $B=M^{-1}AM$: convert to first-basis coordinates, apply $A$, convert back. So $A$ and $B$ are similar (@def-similar-matrices) and share their eigenvalues. See @prp-endomorphism-change-of-basis, and @thm-change-of-basis-two-spaces for different input and output bases.

Choosing the eigenvectors as the basis gives $B=\Lambda$, as in @exm-matrix-of-projection. Choosing $\mathbf{v}$'s for the input and $\mathbf{u}$'s for the output, from the SVD (@thm-svd), gives the diagonal matrix $\Sigma$ even for rectangular $A$.

## Compression

An image of $512\times512$ grey pixels is a vector with $512^2$ components in the standard basis. Compression changes to a basis in which most coordinates are small, and throws those away.

::: {#def-good-basis-for-compression .definition name="What makes a basis good for compression"}

A basis is useful for compression if (1) coordinates are fast to compute, for example by an FFT-like algorithm or because the basis is orthogonal; and (2) a few basis vectors are enough to approximate typical signals well.

:::

::: {#fig-change-of-basis-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0.0,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.05,0) rectangle (0.35,0.350);
\draw[bar] (0.45,0) rectangle (0.75,0.350);
\draw[bar] (0.85,0) rectangle (1.15,0.350);
\draw[bar] (1.25,0) rectangle (1.55,0.350);
\node[lab, tick] at (0.8,-0.75) {$\mathbf w_1$};
\end{scope}
\begin{scope}[shift={(2.2,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.05,0) rectangle (0.35,0.350);
\draw[bar] (0.45,0) rectangle (0.75,0.350);
\draw[bar] (0.85,0) rectangle (1.15,-0.350);
\draw[bar] (1.25,0) rectangle (1.55,-0.350);
\node[lab, tick] at (0.8,-0.75) {$\mathbf w_2$};
\end{scope}
\begin{scope}[shift={(4.4,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.05,0) rectangle (0.35,0.350);
\draw[bar] (0.45,0) rectangle (0.75,-0.350);
\node[lab, tick] at (0.8,-0.75) {$\mathbf w_3$};
\end{scope}
\begin{scope}[shift={(6.60,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.85,0) rectangle (1.15,0.350);
\draw[bar] (1.25,0) rectangle (1.55,-0.350);
\node[lab, tick] at (0.8,-0.75) {$\mathbf w_4$};
\end{scope}
\end{tikzpicture}
\end{center}
```

The basis of @exm-haar-basis drawn as signals of length $4$: the average $\mathbf w_1$, a coarse difference $\mathbf w_2$, and two fine differences $\mathbf w_3,\mathbf w_4$ that see only one half of the signal.

:::

::: {#exm-haar-basis .example name="A Haar-type basis in $\mathbb{R}^4$"}

The orthogonal vectors
$$(1,1,1,1),\quad(1,1,-1,-1),\quad(1,-1,0,0),\quad(0,0,1,-1)$$
measure an average, a coarse difference and two fine differences. For the smooth signal $\mathbf{x}=(4,4,3,3)$ the coordinates are $c_i=\mathbf{w}_i^{\mathsf T}\mathbf{x}/\mathbf{w}_i^{\mathsf T}\mathbf{w}_i$:
$$\mathbf{c}=\big(\tfrac{14}4,\tfrac24,0,0\big)=(3.5,0.5,0,0).$$
Two of the four coefficients are zero, so storing two numbers recovers $\mathbf{x}$ exactly. The Fourier basis (@def-fourier-matrix) and wavelet bases do the same on a large scale (JPEG uses $8\times8$ cosine bases).

:::

::: {#fig-change-of-basis-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.05,0) rectangle (0.35,1.200);
\draw[bar] (0.45,0) rectangle (0.75,1.200);
\draw[bar] (0.85,0) rectangle (1.15,0.900);
\draw[bar] (1.25,0) rectangle (1.55,0.900);
\node[lab, tick] at (0.8,-0.75) {$\mathbf x=(4,4,3,3)$};
\end{scope}
\node[lab] at (2.0,0.6) {$=3.5$};
\begin{scope}[shift={(2.5,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.05,0) rectangle (0.35,0.300);
\draw[bar] (0.45,0) rectangle (0.75,0.300);
\draw[bar] (0.85,0) rectangle (1.15,0.300);
\draw[bar] (1.25,0) rectangle (1.55,0.300);
\node[lab, tick] at (0.8,-0.75) {$\mathbf w_1$};
\end{scope}
\node[lab] at (4.5,0.6) {$+\,0.5$};
\begin{scope}[shift={(5.0,0)}]
\draw[muted] (-0.1,0) -- (1.7,0);
\draw[bar] (0.05,0) rectangle (0.35,0.300);
\draw[bar] (0.45,0) rectangle (0.75,0.300);
\draw[bar] (0.85,0) rectangle (1.15,-0.300);
\draw[bar] (1.25,0) rectangle (1.55,-0.300);
\node[lab, tick] at (0.8,-0.75) {$\mathbf w_2$};
\end{scope}
\node[lab] at (7.1,0.6) {$+\,0\,\mathbf w_3+0\,\mathbf w_4$};
\end{tikzpicture}
\end{center}
```

The smooth signal of @exm-haar-basis needs only two of the four basis vectors: its coordinates are $(3.5,0.5,0,0)$. Dropping small coordinates in a good basis is the idea of compression.

:::
