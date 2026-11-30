---
title: "The Transfer-Matrix Method"
sources: [stanley-ec1-4.7]
requires: [math/combinatorics/foundations/rational-generating-functions, math/discrete/graph/directed-graphs, math/linear-algebra/determinants/determinant-formulas]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 4.7, in our own wording; proofs written out in steps. -->

::: {#def-walk-adjacency .definition name="Walks and the adjacency matrix"}

Let $G$ be a finite directed graph (loops and multiple edges allowed) on the vertices $1,\dots,p$. Its *adjacency matrix* $A$ has $A_{ij}$ equal to the number of edges from $i$ to $j$. A *walk* of length $n$ from $i$ to $j$ is a sequence of $n$ edges, each starting where the previous one ends.

:::

::: {#thm-transfer-matrix .theorem name="Counting walks"}

The number of walks of length $n$ from $i$ to $j$ is $(A^n)_{ij}$, and
$$
\sum_{n\ge0}(A^n)_{ij}\,x^n=\bigl((I-xA)^{-1}\bigr)_{ij}=\frac{(-1)^{i+j}\det\bigl((I-xA)^{(j,i)}\bigr)}{\det(I-xA)},
$$
where $M^{(j,i)}$ is $M$ with row $j$ and column $i$ removed. This is a rational function whose denominator $\det(I-xA)$ has degree at most $p$ and constant term $1$. Consequently, the sequence $a_n=(A^n)_{ij}$ satisfies a linear recurrence with constant coefficients, of order at most $p$ (@thm-rational-recurrence).

:::

::: {.proof}

1. By induction on $n$: a walk of length $n+1$ from $i$ to $j$ is a walk of length $n$ from $i$ to some $k$ followed by an edge $k\to j$, so the count is $\sum_k(A^n)_{ik}A_{kj}=(A^{n+1})_{ij}$.

2. In the ring of formal power series with matrix coefficients, $(I-xA)\sum_nA^nx^n=I$. So the series is $(I-xA)^{-1}$, which exists because $\det(I-xA)$ has constant term $1$.

3. Cramer's rule (the adjugate formula for the inverse) writes the $(i,j)$ entry as the displayed cofactor quotient. The numerator is a polynomial in $x$ and $\det(I-xA)=1+\dots$ has degree at most $p$. $\blacksquare$

:::

::: {#exm-transfer-no-three-ones .example name="Words without three consecutive ones"}

Let $a_n$ be the number of words in $\{0,1\}^n$ without three consecutive $1$'s. Use the state "number of $1$'s at the end of the word", $0,1$ or $2$. Appending $0$ leads to state $0$ from every state, and appending $1$ goes from state $s$ to $s+1$ for $s=0,1$ (not allowed from $2$). The graph has the adjacency matrix
$$
A=\begin{pmatrix}1&1&0\\1&0&1\\1&0&0\end{pmatrix},\qquad
I-xA=\begin{pmatrix}1-x&-x&0\\-x&1&-x\\-x&0&1\end{pmatrix},
$$
and expanding the determinant along the first row gives $\det(I-xA)=(1-x)+x(-x-x^2)=1-x-x^2-x^3$. Words of length $n$ correspond to walks of length $n$ from state $0$ (the empty word), so $\sum a_nx^n=(1+x+x^2)/(1-x-x^2-x^3)$ and $a_n=a_{n-1}+a_{n-2}+a_{n-3}$. The first values are $1,2,4,7,13,24,\dots$

:::

::: {#fig-transfer-matrix-method-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=2.2cm,y=1.3cm]
  \node[state] (s0) at (0,0) {$0$};
  \node[state] (s1) at (1,0) {$1$};
  \node[state] (s2) at (2,0) {$2$};
  \path[trans] (s0) edge[loop above] node[above, lbl] {$0$} (s0);
  \draw[trans] (s0) -- node[above, lbl] {$1$} (s1);
  \draw[trans] (s1) -- node[above, lbl] {$1$} (s2);
  \draw[trans] (s1) to[bend left=35] node[below, lbl] {$0$} (s0);
  \draw[trans] (s2) to[bend left=60] node[below, lbl] {$0$} (s0);
\end{tikzpicture}
\end{center}
```

The state graph of @exm-transfer-no-three-ones. Each edge is labelled by the letter appended, and a word of length $n$ is a walk of length $n$ starting at state $0$

:::

::: {#rmk-transfer-matrix-method-1 .remark name="When to use it"}

Whenever the objects of size $n$ are built letter by letter (or column by column) and the admissibility of the next step depends only on a bounded amount of memory, the memory states form the vertices of a graph, the objects are walks, and the generating function is rational. The same idea underlies the counting of tilings of an $m\times n$ strip for fixed $m$.

:::
