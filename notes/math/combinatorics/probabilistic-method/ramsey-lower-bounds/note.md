---
title: "Lower Bounds for Ramsey Numbers"
sources: [mit18226-1]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/combinatorics/extremal-graph-theory/ramsey-numbers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1, Section 1.1, in our own wording; proofs written out in steps. -->
<!-- The definition of R(k,l) and Ramsey's theorem are in math/combinatorics/extremal-graph-theory/ramsey-numbers (MIT 18.225 session); only the probabilistic lower bounds are here. -->

Recall the Ramsey number $R(k,\ell)$ (@def-ramsey-number). A lower bound $R(k,k)>n$ is the same as a colouring of $K_n$ with no monochromatic $K_k$.

::: {#thm-erdos-ramsey-lower-bound .theorem name="Erdős 1947" uses="def-ramsey-number"}

If $\binom nk2^{1-\binom k2}<1$, then $R(k,k)>n$.

:::

::: {.proof}

1. Colour every edge of $K_n$ red or blue, uniformly and independently.

2. For a $k$-set $S$ of vertices let $A_S$ be the event that $S$ spans a monochromatic $K_k$. All $\binom k2$ edges inside $S$ must agree, so $\Pr(A_S)=2\cdot2^{-\binom k2}=2^{1-\binom k2}$.

3. By the union bound (@prp-union-bound), $\Pr(\bigcup_SA_S)\le\binom nk2^{1-\binom k2}<1$.

4. Hence some colouring avoids every $A_S$. $\blacksquare$

:::

::: {#rmk-ramsey-lower-bounds-1 .remark name="Size of the bound"}

Optimising $n$ with Stirling's formula gives $R(k,k)>(\tfrac1{e\sqrt2}+o(1))\,k\,2^{k/2}$. The proof is a counting argument in disguise: fewer than $2^{\binom n2}$ colourings are bad. It is not constructive. A random colouring works with high probability, yet no efficient method is known to produce or to certify one for $n$ near the bound.

:::

::: {#thm-ramsey-alteration .theorem name="Ramsey lower bound by alteration"}

For all $k,n$,
$$
R(k,k)>n-\binom nk2^{1-\binom k2}.
$$

:::

::: {.proof}

1. Colour the edges of $K_n$ at random as above, and let $X$ be the number of monochromatic $K_k$. Then $E[X]=\binom nk2^{1-\binom k2}$ by linearity of expectation.

2. Delete one vertex from each monochromatic $K_k$. At most $X$ vertices are deleted, and the remaining coloured complete graph has no monochromatic $K_k$.

3. It has at least $n-X$ vertices, and by @prp-averaging-principle $n-X\ge n-E[X]$ with positive probability. So there is a colouring of a complete graph on at least $n-\binom nk2^{1-\binom k2}$ vertices without a monochromatic $K_k$. $\blacksquare$

:::

::: {#rmk-ramsey-lower-bounds-2 .remark name="Improvement by alteration"}

Choosing $n$ to maximise $n-\binom nk2^{1-\binom k2}$ gives $R(k,k)>(\tfrac1e+o(1))\,k\,2^{k/2}$, a gain of a factor $\sqrt2$ over @thm-erdos-ramsey-lower-bound. The Lovász local lemma gives a further factor $\sqrt2$; it is proved in this branch's note on the local lemma, which gives $R(k,k)>(\tfrac{\sqrt2}e+o(1))\,k\,2^{k/2}$. This is the best known lower bound for diagonal Ramsey numbers. The matching upper bound is only $R(k,k)\le(4-c)^k$.

:::

::: {#exm-ramsey-lower-bound-values .example name="Numbers for small $k$"}

For $k=10$ the largest $n$ with $\binom n{10}2^{-44}<1$ is $n=100$, so $R(10,10)>100$. Alteration, with $n=127$, gives $127-\binom{127}{10}2^{-44}>115$, so $R(10,10)>115$.

:::

::: {#fig-ramsey-lower-bounds-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,4} { \node[small vertex] (v\i) at ({90+72*\i}:1.3) {}; }
\foreach \i/\j in {0/1,1/2,2/3,3/4,4/0} { \draw[hl] (v\i)--(v\j); }
\foreach \i/\j in {0/2,2/4,4/1,1/3,3/0} { \draw[faint] (v\i)--(v\j); }
\end{tikzpicture}
\end{center}
```

A colouring of $K_5$ with no monochromatic triangle: the pentagon (highlighted) and the pentagram (faint). It shows $R(3,3)>5$.

:::
