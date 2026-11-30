---
title: "Symmetric Polynomials"
sources: [mit18212-39]
requires: [math/combinatorics/young-tableaux/young-diagrams-and-tableaux, math/combinatorics/permutations-and-statistics/permutations]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 39, in our own wording. -->

::: {#def-symmetric-polynomial .definition name="Symmetric polynomial"}

A polynomial $f(x_1,\dots,x_n)$ is *symmetric* if $f(x_{w(1)},\dots,x_{w(n)})=f(x_1,\dots,x_n)$ for every $w\in S_n$.

:::

::: {#def-elementary-complete .definition name="Elementary and complete symmetric polynomials"}

$$
e_k=\sum_{i_1<\dots<i_k}x_{i_1}\cdots x_{i_k},\qquad h_k=\sum_{i_1\le\dots\le i_k}x_{i_1}\cdots x_{i_k},
$$
with $e_0=h_0=1$. For a partition $\lambda=(\lambda_1,\dots,\lambda_\ell)$ put $e_\lambda=e_{\lambda_1}\cdots e_{\lambda_\ell}$.

:::

::: {#thm-fundamental-symmetric .theorem name="Fundamental theorem of symmetric polynomials"}

Every symmetric polynomial in $x_1,\dots,x_n$ can be written uniquely as a polynomial in $e_1,\dots,e_n$.

:::

<!-- TODO: proof (leading-monomial induction; the lecture only states it). -->

::: {#exm-symmetric .example name="Two variables"}

$e_1=x_1+x_2$, $e_2=x_1x_2$, and $x_1^2+x_2^2=e_1^2-2e_2$, $h_2=x_1^2+x_1x_2+x_2^2=e_1^2-e_2$.

:::

::: {#def-ssyt .definition name="Semistandard Young tableau"}

A *semistandard Young tableau* (SSYT) of shape $\lambda$ with entries in $\{1,\dots,n\}$ fills the boxes of $\lambda$ with numbers so that entries *weakly* increase along rows and *strictly* increase down columns. Its monomial is $x^T=\prod_ix_i^{\#\{\text{entries equal to }i\}}$.

:::

::: {#def-schur-polynomial .definition name="Schur polynomial"}

$$
s_\lambda(x_1,\dots,x_n)=\sum_{T\ \text{SSYT of shape}\ \lambda,\ \text{entries}\le n}x^T .
$$

:::

::: {#prp-schur-small .proposition name="Schur polynomials of small shapes"}

$s_{(1^k)}=e_k$ (a column of $k$ boxes holds $k$ distinct entries, strictly increasing), $s_{(k)}=h_k$ (a row holds a weakly increasing sequence), and $s_{(1)}=e_1$. For $n=2$: $s_{(2)}=h_2=e_1^2-e_2$.

:::

::: {.proof}

A column of height $k$ with entries from $[n]$ strictly increasing is a choice of a $k$-subset, contributing the product of the chosen variables; a row of length $k$ is a multiset of size $k$. $\blacksquare$

:::

::: {#exm-schur-21 .example name="Shape (2,1)"}

For $n=3$ there are $8$ SSYT of shape $(2,1)$, so $s_{(2,1)}(1,1,1)=8$, and $s_{(2,1)}=e_1e_2-e_3=\sum_{i\ne j}x_i^2x_j+2x_1x_2x_3$.

:::

::: {#fig-symmetric-polynomials-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.55) rectangle (0.55,0.00);
\node[lab] at (0.28,-0.28) {$1$};
\draw[cell frame] (0.55,-0.55) rectangle (1.10,0.00);
\node[lab] at (0.83,-0.28) {$1$};
\draw[cell frame] (0.00,-1.10) rectangle (0.55,-0.55);
\node[lab] at (0.28,-0.83) {$2$};
\draw[cell frame] (2.20,-0.55) rectangle (2.75,0.00);
\node[lab] at (2.48,-0.28) {$1$};
\draw[cell frame] (2.75,-0.55) rectangle (3.30,0.00);
\node[lab] at (3.02,-0.28) {$2$};
\draw[cell frame] (2.20,-1.10) rectangle (2.75,-0.55);
\node[lab] at (2.48,-0.83) {$3$};
\draw[cell frame] (4.40,-0.55) rectangle (4.95,0.00);
\node[lab] at (4.68,-0.28) {$1$};
\draw[cell frame] (4.95,-0.55) rectangle (5.50,0.00);
\node[lab] at (5.23,-0.28) {$3$};
\draw[cell frame] (4.40,-1.10) rectangle (4.95,-0.55);
\node[lab] at (4.68,-0.83) {$2$};
\end{tikzpicture}
\end{center}
```

Three of the $8$ semistandard Young tableaux of shape $(2,1)$ with entries in $\{1,2,3\}$, contributing $x_1^2x_2$, $x_1x_2x_3$ and $x_1x_2x_3$ to $s_{(2,1)}$.

:::
