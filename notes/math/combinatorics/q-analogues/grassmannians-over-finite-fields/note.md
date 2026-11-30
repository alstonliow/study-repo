---
title: "Subspaces of a Finite Vector Space"
sources: [mit18212-8]
requires: [math/combinatorics/q-analogues/q-binomials-and-young-diagrams]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 8, in our own wording; proofs written out in steps. -->

For a prime power $q$ let $\mathbb F_q$ be the field with $q$ elements. The $q$-binomial coefficient counts the $k$-dimensional subspaces of $\mathbb F_q^n$, and the two ways of counting explain the diagrams of @thm-q-binomial-diagrams.

::: {#def-grassmannian .definition name="Grassmannian"}

$\mathrm{Gr}_{k,n}(\mathbb F_q)$ is the set of $k$-dimensional subspaces of $\mathbb F_q^n$. Each subspace is the row space of a $k\times n$ matrix of rank $k$, and two such matrices have the same row space iff they differ by an invertible $k\times k$ matrix acting on the left.

:::

::: {#thm-grassmannian-count .theorem name="The number of subspaces"}

For every prime power $q$,
$$
|\mathrm{Gr}_{k,n}(\mathbb F_q)|=\binom nk_q .
$$

:::

::: {.proof}

*First count: by invertible matrices.*

1. The rows $v_1,\dots,v_k$ of a $k\times n$ matrix of rank $k$ are independent. Choose them one at a time: $v_1\ne0$ gives $q^n-1$ choices, $v_2$ outside the span of $v_1$ gives $q^n-q$, and so on, $v_i$ gives $q^n-q^{i-1}$. So there are $\prod_{i=0}^{k-1}(q^n-q^i)$ such matrices.

2. The same argument with $n=k$ shows that there are $\prod_{i=0}^{k-1}(q^k-q^i)$ invertible $k\times k$ matrices, and each subspace corresponds to exactly that many matrices.

3. Hence $|\mathrm{Gr}_{k,n}|=\prod_{i=0}^{k-1}\dfrac{q^n-q^i}{q^k-q^i}=\prod_{i=0}^{k-1}\dfrac{q^{n-i}-1}{q^{k-i}-1}$, which equals $\dfrac{[n]_q[n-1]_q\cdots[n-k+1]_q}{[k]_q\cdots[1]_q}=\binom nk_q$ (the factors $q-1$ cancel).

*Second count: by reduced row echelon form.*

4. Every subspace is the row space of a unique matrix in reduced row echelon form: pivots $1$ in columns $j_1<\dots<j_k$, zeros below and above the pivots, zeros to the left of each pivot, and arbitrary entries elsewhere.

5. In row $i$ the free positions are the non-pivot columns to the right of $j_i$, there are $(n-j_i)-(k-i)$ of them. Put $\lambda_i=n-k+i-j_i$. Then $n-k\ge\lambda_1\ge\dots\ge\lambda_k\ge0$ because $j_i-i$ is weakly increasing, and row $i$ has $\lambda_i$ free entries.

6. The pivot sets are in bijection with the diagrams $\lambda\subseteq k\times(n-k)$, and for a given pivot set there are $q^{|\lambda|}$ matrices. So $|\mathrm{Gr}_{k,n}|=\sum_{\lambda\subseteq k\times(n-k)}q^{|\lambda|}$.

7. Both counts hold for every prime power $q$, so the polynomials $\binom nk_q$ and $\sum_\lambda q^{|\lambda|}$ agree at infinitely many values of $q$ and hence are equal. This reproves @thm-q-binomial-diagrams without the recurrence and explains where the diagrams come from. $\blacksquare$

:::

::: {#fig-grassmannians-over-finite-fields-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.00,-0.60) rectangle (0.60,0.00);
\node[lab] at (0.30,-0.30) {$1$};
\draw[cell frame] (0.60,-0.60) rectangle (1.20,0.00);
\node[lab] at (0.90,-0.30) {$\ast$};
\draw[faint] (1.20,-0.60) rectangle (1.80,0.00);
\node[lab] at (1.50,-0.30) {$0$};
\draw[faint] (1.80,-0.60) rectangle (2.40,0.00);
\node[lab] at (2.10,-0.30) {$0$};
\draw[cell frame] (2.40,-0.60) rectangle (3.00,0.00);
\node[lab] at (2.70,-0.30) {$\ast$};
\draw[cell frame] (3.00,-0.60) rectangle (3.60,0.00);
\node[lab] at (3.30,-0.30) {$\ast$};
\draw[faint] (0.00,-1.20) rectangle (0.60,-0.60);
\node[lab] at (0.30,-0.90) {$0$};
\draw[faint] (0.60,-1.20) rectangle (1.20,-0.60);
\node[lab] at (0.90,-0.90) {$0$};
\draw[hl cell] (1.20,-1.20) rectangle (1.80,-0.60);
\node[lab] at (1.50,-0.90) {$1$};
\draw[faint] (1.80,-1.20) rectangle (2.40,-0.60);
\node[lab] at (2.10,-0.90) {$0$};
\draw[cell frame] (2.40,-1.20) rectangle (3.00,-0.60);
\node[lab] at (2.70,-0.90) {$\ast$};
\draw[cell frame] (3.00,-1.20) rectangle (3.60,-0.60);
\node[lab] at (3.30,-0.90) {$\ast$};
\draw[faint] (0.00,-1.80) rectangle (0.60,-1.20);
\node[lab] at (0.30,-1.50) {$0$};
\draw[faint] (0.60,-1.80) rectangle (1.20,-1.20);
\node[lab] at (0.90,-1.50) {$0$};
\draw[faint] (1.20,-1.80) rectangle (1.80,-1.20);
\node[lab] at (1.50,-1.50) {$0$};
\draw[hl cell] (1.80,-1.80) rectangle (2.40,-1.20);
\node[lab] at (2.10,-1.50) {$1$};
\draw[cell frame] (2.40,-1.80) rectangle (3.00,-1.20);
\node[lab] at (2.70,-1.50) {$\ast$};
\draw[cell frame] (3.00,-1.80) rectangle (3.60,-1.20);
\node[lab] at (3.30,-1.50) {$\ast$};
\node[lab,tick] at (5.2,-0.3) {};
\end{tikzpicture}
\end{center}
```

A reduced row echelon matrix with $k=3$, $n=6$ and pivots (highlighted) in columns $1,3,4$. The free entries $\ast$ number $3+2+2$, so the pivot set corresponds to the diagram $\lambda=(3,2,2)$ in the $3\times3$ box, and there are $q^7$ such matrices.

:::

::: {#exm-grassmannian-small .example name="Lines in the plane"}

$\mathrm{Gr}_{1,2}(\mathbb F_q)$ is the set of lines through the origin in $\mathbb F_q^2$: there are $q+1=\binom21_q$ of them, one for each slope and the vertical line. Echelon forms: $(1\ *)$ with $q$ choices and $(0\ 1)$ with one.

:::
