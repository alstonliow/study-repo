---
title: "Sparse Quasirandom Cayley Graphs and Grothendieck's Inequality"
sources: [mit18225-3.5]
requires: [math/combinatorics/pseudorandom-graphs/quasirandom-groups]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 3.5, in our own wording; proofs written out in steps. Grothendieck's inequality is quoted, not proved, as in the lectures. -->

::: {#def-sparse-quasirandom .definition name="Sparse quasirandom conditions"}

Let $G$ be an $n$-vertex $d$-regular graph. It satisfies

- **SparseDISC($\varepsilon$)** if $\bigl|e(X,Y)-\frac dn|X||Y|\bigr|\le\varepsilon dn$ for all $X,Y\subseteq V$;
- **SparseEIG($\varepsilon$)** if $G$ is an $(n,d,\lambda)$-graph for some $\lambda\le\varepsilon d$ (@def-nd-lambda-graph).

:::

::: {#prp-sparse-eig-disc .proposition name="SparseEIG implies SparseDISC"}

Among regular graphs, SparseEIG($\varepsilon$) implies SparseDISC($\varepsilon$).

:::

::: {.proof}

By @thm-expander-mixing, $\bigl|e(X,Y)-\frac dn|X||Y|\bigr|\le\lambda\sqrt{|X||Y|}\le\varepsilon d\,n$. $\blacksquare$

:::

::: {#exm-sparse-disc-not-eig .example name="The converse fails for general regular graphs"}

Let $G$ be the disjoint union of a large random $d$-regular graph and a copy of $K_{d+1}$, with $d=o(n)$. The small component has negligible effect on discrepancy, so SparseDISC($o(1)$) holds. But the indicator of each component is an eigenvector with eigenvalue $d$, so $\lambda_2=d$ and SparseEIG($\varepsilon$) fails for every $\varepsilon<1$.

:::

::: {#fig-sparse-quasirandom-cayley-graphs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) ellipse (1.6 and 0.9);
\node[lbl] at (0,0) {random $d$-regular};
\node[dot] (a) at (3.3,0.3) {};
\node[dot] (b) at (3.9,0.3) {};
\node[dot] (c) at (3.6,-0.3) {};
\draw[emph] (a)--(b)--(c)--(a);
\node[tick] at (3.6,-0.8) {$K_{d+1}$};
\end{tikzpicture}
\end{center}
```

A graph with small discrepancy but $\lambda_2=d$.

:::

::: {#thm-grothendieck .theorem name="Grothendieck's inequality"}

There is an absolute constant $K$ (one may take $K=1.8$) such that for every real matrix $A=(a_{ij})\in\mathbb R^{m\times n}$,
$$
\sup_{\|x_i\|,\|y_j\|\le1}\sum_{i,j}a_{ij}\langle x_i,y_j\rangle\le K\sup_{x_i,y_j\in\{-1,1\}}\sum_{i,j}a_{ij}x_iy_j,
$$
where the left supremum is over vectors in the unit ball of a real Hilbert space.

:::

::: {#rmk-grothendieck-constant .remark name="Grothendieck's constant"}

The right-hand side is the $\ell_\infty\to\ell_1$ norm of $A$, which is NP-hard to compute in general; the left-hand side is a semidefinite program. The best constant, the real Grothendieck constant, lies in $[1.676,1.783]$. The inequality is quoted from Alon–Naor, where three proofs and algorithmic consequences are given.

:::

::: {#thm-sparse-disc-eig-vertex-transitive .theorem name="SparseDISC implies SparseEIG for vertex-transitive graphs"}

Among vertex-transitive graphs (and so among Cayley graphs), SparseDISC($\varepsilon$) implies SparseEIG($8\varepsilon$).

:::

::: {.proof}

1. Let $G$ be $d$-regular with a group $\Gamma$ acting vertex-transitively, $A$ its adjacency matrix and $B=A-\frac dnJ$. Since $\mathbf 1$ is an eigenvector of $B$ with eigenvalue $0$, it suffices to show $\|B\|\le8\varepsilon d$, i.e. $\langle x,By\rangle\le8\varepsilon d$ for unit vectors $x,y\in\mathbb R^n$.

2. For indicators $x=1_X,y=1_Y$, SparseDISC gives $|\langle x,By\rangle|\le\varepsilon dn$. Writing $\pm1$ vectors as differences $x=x^+-x^-$, $y=y^+-y^-$ of $\{0,1\}$ vectors and expanding into four terms gives $|\langle x,By\rangle|\le4\varepsilon dn$ for all $x,y\in\{-1,1\}^n$.

3. For a unit vector $x\in\mathbb R^n$ and $j\in[n]$ define $x^j=\sqrt{n/|\Gamma|}\,(x_{g(j)})_{g\in\Gamma}\in\mathbb R^\Gamma$; this is a unit vector because $g\mapsto g(j)$ is $|\Gamma|/n$-to-one onto $[n]$. Define $y^j$ likewise.

4. Each $g\in\Gamma$ is an automorphism, so $B_{g(i),g(j)}=B_{ij}$. Averaging over $g$,
$$
\langle x,By\rangle=\frac1{|\Gamma|}\sum_{g}\sum_{i,j}B_{g(i)g(j)}x_{g(i)}y_{g(j)}=\frac1{|\Gamma|}\sum_g\sum_{i,j}B_{ij}x_{g(i)}y_{g(j)}=\frac1n\sum_{i,j}B_{ij}\langle x^i,y^j\rangle.
$$

5. By @thm-grothendieck with $K\le2$ and step 2, this is at most $\frac1n\cdot2\cdot4\varepsilon dn=8\varepsilon d$. $\blacksquare$

:::
