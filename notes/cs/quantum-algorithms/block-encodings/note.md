---
title: "Block-Encodings and Transformation of Matrices"
sources: [dewolfqc-9]
requires: [cs/quantum-algorithms/linear-combination-of-unitaries]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 9 (Method 3), in our own wording. The polynomial transformation theorem (Gilyén et al.) is cited without proof, as in the source. -->

A unitary that contains a matrix $A$ as a sub-block lets the algorithm act with $A$ without being able to implement $A$ itself. The most flexible simulation method applies a low-degree polynomial to the eigenvalues of $A$ inside such a block.

::: {#def-block-encoding .definition name="Block-encoding"}

Let $A$ be an $n$-qubit matrix with $\lVert A\rVert\le1$. An $(a+n)$-qubit unitary $U$ is an *$a$-qubit block-encoding* of $A$ if

$$
(\langle0^a|\otimes I)\,U\,(|0^a\rangle\otimes I)=A,\qquad\text{i.e.}\qquad U=\begin{pmatrix}A&\cdot\\\cdot&\cdot\end{pmatrix},
$$

so $U|0^a\rangle|\psi\rangle=|0^a\rangle A|\psi\rangle+|\text{garbage}\rangle$ with garbage orthogonal to $|0^a\rangle$ in the first register.

:::

::: {#fig-block-encodings-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0,0) rectangle (3,3); \draw[faint] (1.5,0) -- (1.5,3); \draw[faint] (0,1.5) -- (3,1.5);
\fill[tintA] (0,1.5) rectangle (1.5,3);
\node[lab] at (0.75,2.25) {$A$}; \node[lab] at (2.25,2.25) {$\cdot$}; \node[lab] at (0.75,0.75) {$\cdot$}; \node[lab] at (2.25,0.75) {$\cdot$};
\node[lab, anchor=west] at (3.3,1.5) {$U$ acts on $|0\rangle|\psi\rangle\mapsto|0\rangle A|\psi\rangle+|1\rangle|\phi\rangle$};
\end{tikzpicture}
\end{center}
```

A block-encoding: the unitary $U$ contains $A$ as its top-left block; the other blocks are unconstrained apart from unitarity.

:::

The LCU algorithm (@prp-lcu-state) is a $\lceil\log m\rceil$-qubit block-encoding of $M/\lVert\alpha\rVert_1$.

::: {#def-sparse-access .definition name="Sparse access"}

A Hermitian $2^n\times2^n$ matrix $A$ with exactly $s$ non-zero entries per row and column is accessed by $O_A:|i,j\rangle|0\rangle\mapsto|i,j\rangle|A_{ij}\rangle$ and $O_{A,\mathrm{loc}}:|j,\ell\rangle\mapsto|j,\nu(j,\ell)\rangle$, where $\nu(j,\ell)$ is the row of the $\ell$-th non-zero entry of column $j$ (only $\ell<s$ matters), together with their inverses.

:::

::: {#prp-sparse-block-encoding .proposition name="Block-encoding of a sparse matrix"}

With sparse access, $A/s$ has a block-encoding using $O(1)$ queries and $O(n)$ other gates.

:::

::: {.proof}

1. The unitaries $W_1$, $W_3$ use one $O_{A,\mathrm{loc}}$-query each and $A$-independent gates to build
$$
W_1|0\rangle|0^n\rangle|j\rangle=\tfrac1{\sqrt s}|0\rangle\sum_{k:A_{kj}\ne0}|k,j\rangle,\qquad W_3|0\rangle|0^n\rangle|i\rangle=\tfrac1{\sqrt s}\sum_{\ell:A_{i\ell}\ne0}|0\rangle|i,\ell\rangle .
$$

2. Using $O_A$ and $O_A^{-1}$ once each, an unitary $W_2$ with $W_2|0\rangle|k,j\rangle=A_{kj}|0\rangle|k,j\rangle+\sqrt{1-|A_{kj}|^2}\,|1\rangle|k,j\rangle$ exists, since $|A_{kj}|\le\lVert A\rVert\le1$.

3. Take $U=W_3^{-1}W_2W_1$. Then $W_2W_1|0^{n+1}\rangle|j\rangle$ has first-register-$0$ part $\frac1{\sqrt s}\sum_kA_{kj}|0\rangle|k,j\rangle$. The overlap with $W_3|0^{n+1}\rangle|i\rangle$ picks the single term $k=i$, giving the matrix entry $\frac1{\sqrt s}\cdot\frac1{\sqrt s}A_{ij}=A_{ij}/s$, and $0$ if $A_{ij}=0$. $\square$

:::

::: {#thm-singular-value-transformation .theorem name="Polynomial transformation of a block-encoding"}

Let $P:[-1,1]\to\{c\in\mathbb C:|c|\le1/4\}$ be a polynomial of degree $d$ and $U$ an $a$-qubit block-encoding of a Hermitian $A$. Then an $O(a)$-qubit block-encoding $V$ of $P(A)$ can be implemented with $d$ applications of $U$ and $U^{-1}$, one controlled application of $U$, and $O(ad)$ other $2$-qubit gates (cited: Gilyén, Su, Low and Wiebe).

:::

The theorem is the Hermitian special case of quantum singular-value transformation (QSVT), which allows arbitrary, even non-square, matrices. It applies the function to the eigenvalues, so that $P(A)$ has eigenvalues $P(\lambda_j)$; it is also the tool behind HHL in @sec-cs-quantum-algorithms-hhl-algorithm.

::: {#thm-block-encoding-hamiltonian-simulation .theorem name="Hamiltonian simulation by block-encodings"}

An $s$-sparse Hamiltonian $H$ with $\lVert H\rVert\le1$ and sparse access can be simulated to error $\varepsilon$ with $O(st+\log(1/\varepsilon))$ queries to $H$ and $O\bigl(n(st+\log(1/\varepsilon))\bigr)$ other $2$-qubit gates.

:::

::: {.proof}

1. By @prp-sparse-block-encoding we block-encode $H/s$ with $O(1)$ queries. Evolving $H$ for time $t$ is evolving $H/s$ for time $st$.

2. Take $P$ to be the degree-$d$ Taylor polynomial of $x\mapsto e^{ixst}$ divided by $4(1+\varepsilon)$, with $d=O(st+\log(1/\varepsilon))$ by the truncation estimate of @thm-lcu-hamiltonian-simulation. Then $|P|\le1/4$ on $[-1,1]$.

3. @thm-singular-value-transformation gives a block-encoding of $P(H/s)\approx\frac14e^{iHt}$, using $d$ applications of the block-encoding of $H/s$.

4. $P(H/s)$ is essentially proportional to a unitary, so $O(1)$ rounds of oblivious amplitude amplification (@thm-oblivious-amplitude-amplification) boost the factor $1/4$ to $1$ using one copy of $|\psi\rangle$. $\square$

:::

Compared with the LCU method this removes the factor $\lVert\alpha\rVert_1$ in favour of the sparsity $s$, and the dependence on $t$ and $\varepsilon$ is additive: linear in $t$ plus logarithmic in $1/\varepsilon$.
