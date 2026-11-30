---
title: "Rank Numbers, Sperner Posets and Symmetric Chain Decompositions"
sources: [mit18212-16, mit18212-17]
requires: [math/combinatorics/posets-and-lattices/distributive-lattices]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 16-17, in our own wording; proofs written out in steps. -->

::: {#def-rank-numbers .definition name="Rank numbers; chains and antichains"}

Let $P$ be a finite ranked poset with maximal rank $N$. Its *rank numbers* are $r_i=\#\{x:\rho(x)=i\}$. $P$ is *rank-symmetric* if $r_i=r_{N-i}$ for all $i$ and *unimodal* if $r_0\le\dots\le r_j\ge\dots\ge r_N$ for some $j$. A *chain* is a set of pairwise comparable elements, an *antichain* a set of pairwise incomparable elements. $P$ is *Sperner* if the largest size of an antichain equals $\max_ir_i$.

:::

::: {#exm-rank-numbers .example name="Examples"}

A chain $[n]$ has all $r_i=1$. The product $[m]\times[n]$ with $m\le n$ has rank numbers $1,2,\dots,m-1,m,\dots,m,m-1,\dots,2,1$: rank-symmetric and unimodal.

The Boolean lattice $B_n$ has $r_i=\binom ni$ and is rank-symmetric and unimodal. A poset need not be Sperner even when its rank numbers are $3,3$: an antichain can contain elements of different ranks and be larger than a single rank.

:::

::: {#thm-sperner .theorem name="Sperner's theorem (1928)"}

If $S_1,\dots,S_M$ are subsets of $[n]$ with $S_i\not\subseteq S_j$ for $i\ne j$, then $M\le\binom n{\lfloor n/2\rfloor}$. In other words the Boolean lattice $B_n$ is Sperner.

:::

The proof is by symmetric chain decompositions.

::: {#def-scd .definition name="Symmetric chain decomposition"}

A *saturated chain* is $x_0\lessdot x_1\lessdot\dots\lessdot x_\ell$. A *symmetric chain decomposition* (SCD) of a ranked poset $P$ with maximal rank $N$ is a partition of $P$ into saturated chains $x_0\lessdot\dots\lessdot x_\ell$ with $\rho(x_0)+\rho(x_\ell)=N$.

:::

::: {#lem-scd-sperner .lemma name="SCD implies rank-symmetric, unimodal and Sperner"}

A ranked poset with an SCD is rank-symmetric, unimodal and Sperner.

:::

::: {.proof}

1. Each chain contributes $1$ to the rank numbers of a set of consecutive ranks symmetric about $N/2$. A sum of such $0/1$ vectors is symmetric and unimodal.

2. Each chain meets the middle rank (or each of the two middle ranks when $N$ is odd) exactly once. So the maximal rank number equals the number $m$ of chains.

3. An antichain contains at most one element of each chain, so its size is at most $m$; a middle rank is an antichain of size $m$. $\blacksquare$

:::

::: {#lem-scd-product .lemma name="Products of posets with SCD"}

If $P$ and $Q$ have symmetric chain decompositions, so does $P\times Q$. Every product of two chains $[a]\times[b]$ has an SCD.

:::

::: {.proof}

1. *Two chains.* Let $[a]\times[b]$ have elements $(i,j)$, $0\le i<a$, $0\le j<b$ of rank $i+j$, and let $N=a+b-2$. For each $k\ge0$ with $k\le a-1-k$ and $k\le b-1-k$ take the "hook" $C_k$: the cells $(k,k),(k,k+1),\dots,(k,b-1-k)$ followed by $(k+1,b-1-k),\dots,(a-1-k,b-1-k)$. It is a saturated chain from rank $2k$ to rank $N-2k$, hence symmetric, and the hooks are disjoint and cover the grid (they are its successive outer layers, taken from the top-left corner).

2. *Products.* Write $P=\bigsqcup C_i$ and $Q=\bigsqcup C'_j$ as unions of symmetric chains. Then $P\times Q=\bigsqcup_{i,j}C_i\times C'_j$, each piece being a product of two chains and thus having an SCD by step 1. The ranks of these chains are shifted by the ranks of the bottoms of $C_i$ and $C'_j$, whose sums with the tops equal $N_P$ and $N_Q$; hence the chains are symmetric in $P\times Q$ for the maximal rank $N_P+N_Q$. $\blacksquare$

:::

::: {#cor-boolean-scd .corollary name="The Boolean lattice has an SCD (de Bruijn et al., 1948)"}

$B_n\cong[2]^n$ has an SCD, so it is rank-symmetric, unimodal and Sperner. This proves @thm-sperner: the maximal antichain has $\binom n{\lfloor n/2\rfloor}$ elements. More generally every product $[a]\times[b]\times\cdots\times[c]$ is rank-symmetric, unimodal and Sperner.

:::

::: {#exm-scd-b3 .example name="B3"}

$B_3$ is the union of the chains $\emptyset\subset\{1\}\subset\{1,2\}\subset\{1,2,3\}$, $\{2\}\subset\{2,3\}$ and $\{3\}\subset\{1,3\}$, with rank numbers $1,3,3,1$.

:::

::: {#fig-ranked-posets-and-sperner-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (s0) at (0,0) {\tiny $\emptyset$};
\node[small vertex] (s1) at (-2,1.2) {\tiny $1$};
\node[small vertex] (s2) at (0,1.2) {\tiny $2$};
\node[small vertex] (s3) at (2,1.2) {\tiny $3$};
\node[small vertex] (s12) at (-2,2.4) {\tiny $12$};
\node[small vertex] (s13) at (0,2.4) {\tiny $13$};
\node[small vertex] (s23) at (2,2.4) {\tiny $23$};
\node[small vertex] (s123) at (0,3.6) {\tiny $123$};
\draw[hl] (s0)--(s1);
\draw[faint] (s0)--(s2);
\draw[faint] (s0)--(s3);
\draw[hl] (s1)--(s12);
\draw[faint] (s1)--(s13);
\draw[faint] (s2)--(s12);
\draw[hl] (s2)--(s23);
\draw[hl] (s3)--(s13);
\draw[faint] (s3)--(s23);
\draw[hl] (s12)--(s123);
\draw[faint] (s13)--(s123);
\draw[faint] (s23)--(s123);
\end{tikzpicture}
\end{center}
```

A symmetric chain decomposition of $B_3$ (subsets written by their elements): the highlighted edges form the chains $\emptyset\subset1\subset12\subset123$, $2\subset23$ and $3\subset13$. The three chains meet the two middle ranks once each, giving the maximal antichain size $3$.

:::
