---
title: "Dilworth's and Greene's Theorems"
sources: [mit18212-17, mit18212-18]
requires: [math/combinatorics/posets-and-lattices/ranked-posets-and-sperner, math/combinatorics/young-tableaux/longest-increasing-subsequence]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 17-18, in our own wording. The lecture states these results without proof; proofs are TODO. -->

::: {#thm-dilworth .theorem name="Dilworth's theorem (1950) and its dual (Mirsky)"}

For a finite poset $P$ let $M(P)$ be the largest size of an antichain and $m(P)$ the smallest number of disjoint chains covering $P$. Then $M(P)=m(P)$. Dually, the largest size of a chain equals the smallest number of antichains covering $P$.

:::

<!-- TODO: proof (Problem Set 2, Problem 7). -->

::: {#def-greene-numbers .definition name="Greene–Kleitman numbers"}

For a finite poset $P$ let $\ell_k$ be the largest size of a union of $k$ antichains and $m_k$ the largest size of a union of $k$ chains (not necessarily disjoint or saturated). Put $\lambda(P)=(\ell_1,\ell_2-\ell_1,\dots)$ and $\mu(P)=(m_1,m_2-m_1,\dots)$.

:::

::: {#thm-greene-poset .theorem name="Greene's theorem (1976)"}

For every finite poset $P$ with $n$ elements, $\lambda(P)$ and $\mu(P)$ are partitions of $n$ and they are conjugate: the Young diagram of one is the transpose of the other. For $k=1$ this contains Dilworth's theorem and its dual.

:::

<!-- TODO: proof. -->

::: {#exm-greene-poset .example name="The poset of a permutation"}

For $w\in S_n$ let $P_w=([n],<_P)$ with $i<_Pj$ iff $i<j$ and $w_i<w_j$. Chains of $P_w$ are the increasing subsequences of $w$, antichains the decreasing subsequences. For $w=(3,5,2,4,7,1,6)$ the largest chains have sizes $3,6,7$ for $k=1,2,3$, so $\mu=(3,3,1)$, and the largest unions of antichains have sizes $3,5,7$, so $\lambda=(3,2,2)$. This is the pair of conjugate shapes $(3,3,1)$ and $(3,2,2)$ and the first one is the Schensted shape of $w$ (@exm-schensted).

:::

::: {#fig-dilworth-and-greene-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.55) rectangle (0.55,0.00);
\draw[cell frame] (0.55,-0.55) rectangle (1.10,0.00);
\draw[cell frame] (1.10,-0.55) rectangle (1.65,0.00);
\draw[cell frame] (0.00,-1.10) rectangle (0.55,-0.55);
\draw[cell frame] (0.55,-1.10) rectangle (1.10,-0.55);
\draw[cell frame] (1.10,-1.10) rectangle (1.65,-0.55);
\draw[cell frame] (0.00,-1.65) rectangle (0.55,-1.10);
\draw[cell frame] (3.00,-0.55) rectangle (3.55,0.00);
\draw[cell frame] (3.55,-0.55) rectangle (4.10,0.00);
\draw[cell frame] (4.10,-0.55) rectangle (4.65,0.00);
\draw[cell frame] (3.00,-1.10) rectangle (3.55,-0.55);
\draw[cell frame] (3.55,-1.10) rectangle (4.10,-0.55);
\draw[cell frame] (3.00,-1.65) rectangle (3.55,-1.10);
\draw[cell frame] (3.55,-1.65) rectangle (4.10,-1.10);
\node[lab,tick] at (0.8,-2.0) {$\mu=(3,3,1)$}; \node[lab,tick] at (3.8,-2.0) {$\lambda=(3,2,2)$};
\end{tikzpicture}
\end{center}
```

The conjugate shapes $\mu=(3,3,1)$ (chains) and $\lambda=(3,2,2)$ (antichains) of the poset of $w=(3,5,2,4,7,1,6)$: each is the transpose of the other.

:::

::: {#thm-greene-schensted .theorem name="Greene's theorem for permutations"}

Let $\lambda$ be the Schensted shape of $w\in S_n$. Then $\lambda_1+\dots+\lambda_k$ is the largest size of a union of $k$ increasing subsequences of $w$, and $\lambda'_1+\dots+\lambda'_k$ the largest size of a union of $k$ decreasing subsequences. For $k=1$ the first statement is @thm-schensted-lis.

:::

<!-- TODO: proof. -->
