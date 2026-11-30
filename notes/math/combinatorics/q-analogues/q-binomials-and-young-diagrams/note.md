---
title: "q-Binomial Coefficients Count Diagrams in a Box"
sources: [mit18212-7]
requires: [math/combinatorics/q-analogues/q-binomial-coefficients, math/combinatorics/young-tableaux/young-diagrams-and-tableaux]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 7, in our own wording; proofs written out in steps. -->

Write $\lambda\subseteq k\times(n-k)$ if the Young diagram of $\lambda$ fits in a rectangle with $k$ rows and $n-k$ columns, i.e. $\lambda$ has at most $k$ parts, each at most $n-k$. There are $\binom nk$ such diagrams (they correspond to lattice paths from one corner of the rectangle to the opposite one).

::: {#thm-q-binomial-diagrams .theorem name="Diagrams in a box"}

$$
\binom nk_q=\sum_{\lambda\subseteq k\times(n-k)}q^{|\lambda|}.
$$

:::

::: {.proof}

1. Let $G_{n,k}(q)$ be the right side. For $k=0$ or $k=n$ the rectangle is degenerate and the only diagram is empty, so $G=1=\binom n0_q$.

2. Let $0<k<n$ and take $\lambda\subseteq k\times(n-k)$. If $\lambda_1<n-k$, then $\lambda\subseteq k\times(n-1-k)$; these diagrams contribute $G_{n-1,k}(q)$.

3. If $\lambda_1=n-k$, delete the first row. What remains is a diagram in a $(k-1)\times(n-k)$ rectangle, and every such diagram arises. The deleted row has $n-k$ boxes, so these diagrams contribute $q^{n-k}G_{n-1,k-1}(q)$.

4. So $G_{n,k}=G_{n-1,k}+q^{n-k}G_{n-1,k-1}$, the recurrence of @prp-q-pascal with the same boundary values. By induction $G_{n,k}=\binom nk_q$. $\blacksquare$

:::

::: {#cor-q-binomial-symmetry .corollary name="Degree and symmetry"}

$\binom nk_q$ has degree $k(n-k)$ with leading coefficient $1$, and its coefficients are palindromic.

:::

::: {.proof}

The largest diagram is the full rectangle, with $k(n-k)$ boxes, and it occurs once. Taking the complement of $\lambda$ inside the rectangle (rotated by $180^\circ$) is a bijection of the set of diagrams with $|\lambda|$ replaced by $k(n-k)-|\lambda|$. $\blacksquare$

:::

::: {#exm-q-binomial-diagrams .example name="n = 4, k = 2"}

The six diagrams in a $2\times2$ box are $\emptyset$, $(1)$, $(2)$, $(1,1)$, $(2,1)$, $(2,2)$, with $0,1,2,2,3,4$ boxes. So $\sum q^{|\lambda|}=1+q+2q^2+q^3+q^4=\binom42_q$.

:::

::: {#fig-q-binomials-and-young-diagrams-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.50) rectangle (0.50,0.00);
\draw[cell frame] (0.50,-0.50) rectangle (1.00,0.00);
\draw[cell frame] (0.00,-1.00) rectangle (0.50,-0.50);
\draw[cell frame] (0.50,-1.00) rectangle (1.00,-0.50);
\node[lab,tick] at (0.50,-1.3) {$q^{0}$};
\draw[hl cell] (1.90,-0.50) rectangle (2.40,0.00);
\draw[cell frame] (2.40,-0.50) rectangle (2.90,0.00);
\draw[cell frame] (1.90,-1.00) rectangle (2.40,-0.50);
\draw[cell frame] (2.40,-1.00) rectangle (2.90,-0.50);
\node[lab,tick] at (2.40,-1.3) {$q^{1}$};
\draw[hl cell] (3.80,-0.50) rectangle (4.30,0.00);
\draw[hl cell] (4.30,-0.50) rectangle (4.80,0.00);
\draw[cell frame] (3.80,-1.00) rectangle (4.30,-0.50);
\draw[cell frame] (4.30,-1.00) rectangle (4.80,-0.50);
\node[lab,tick] at (4.30,-1.3) {$q^{2}$};
\draw[hl cell] (5.70,-0.50) rectangle (6.20,0.00);
\draw[cell frame] (6.20,-0.50) rectangle (6.70,0.00);
\draw[hl cell] (5.70,-1.00) rectangle (6.20,-0.50);
\draw[cell frame] (6.20,-1.00) rectangle (6.70,-0.50);
\node[lab,tick] at (6.20,-1.3) {$q^{2}$};
\draw[hl cell] (7.60,-0.50) rectangle (8.10,0.00);
\draw[hl cell] (8.10,-0.50) rectangle (8.60,0.00);
\draw[hl cell] (7.60,-1.00) rectangle (8.10,-0.50);
\draw[cell frame] (8.10,-1.00) rectangle (8.60,-0.50);
\node[lab,tick] at (8.10,-1.3) {$q^{3}$};
\draw[hl cell] (9.50,-0.50) rectangle (10.00,0.00);
\draw[hl cell] (10.00,-0.50) rectangle (10.50,0.00);
\draw[hl cell] (9.50,-1.00) rectangle (10.00,-0.50);
\draw[hl cell] (10.00,-1.00) rectangle (10.50,-0.50);
\node[lab,tick] at (10.00,-1.3) {$q^{4}$};
\end{tikzpicture}
\end{center}
```

The six Young diagrams in a $2\times2$ box with their weights $q^{|\lambda|}$; the weights add up to $\binom42_q=1+q+2q^2+q^3+q^4$.

:::
