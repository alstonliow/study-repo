---
title: "Distinct Subset Sums"
sources: [mit18226-4]
requires: [math/combinatorics/probabilistic-method/second-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 4, Section 4.6, in our own wording; proofs written out in steps. -->

What is the smallest $n$ such that $[n]$ contains a $k$-element set all of whose $2^k$ subset sums are distinct? The powers $\{1,2,4,\dots,2^{k-1}\}$ work with $n=2^{k-1}$. Counting sums gives $2^k\le kn$, hence $n\ge2^k/k$. Erdős conjectured $n\gtrsim2^k$ (a $\$300$ prize, still open). The variance improves the counting bound.

::: {#thm-distinct-sums-chebyshev .theorem name="Second moment bound"}

If a $k$-element subset of $[n]$ has distinct subset sums, then $n\gtrsim2^k/\sqrt k$.

:::

::: {.proof}

1. Let $S=\{x_1,\dots,x_k\}$ and $X=\varepsilon_1x_1+\dots+\varepsilon_kx_k$ with independent uniform $\varepsilon_i\in\{0,1\}$. Then $\mu=E[X]=\frac12\sum x_i$ and $\sigma^2=\operatorname{Var}X=\frac14\sum x_i^2\le\frac{n^2k}4$.

2. By Chebyshev's inequality, $\Pr(|X-\mu|\ge2\sigma)\le\frac14$, and since $2\sigma\le n\sqrt k$, we get $\Pr(|X-\mu|<n\sqrt k)\ge\frac34$.

3. All $2^k$ subset sums are distinct, so $X$ takes each value with probability at most $2^{-k}$. The interval $(\mu-n\sqrt k,\mu+n\sqrt k)$ contains at most $2n\sqrt k$ integers, so $\Pr(|X-\mu|<n\sqrt k)\le2n\sqrt k\,2^{-k}$.

4. Hence $\frac34\le2n\sqrt k\,2^{-k}$, that is $n\ge\frac38\,2^k/\sqrt k$. $\blacksquare$

:::

::: {#thm-harper .theorem name="Vertex-isoperimetric inequality on the cube (Harper 1966), quoted"}

Let $\{0,1\}^k$ be the cube graph (two vertices adjacent if they differ in one coordinate), and for $A\subseteq\{0,1\}^k$ let $\partial A$ be the set of vertices outside $A$ adjacent to $A$. If $|A|=2^{k-1}$ then $|\partial A|\ge\binom k{\lfloor k/2\rfloor}$.

:::

::: {#thm-dubroff-fox-xu .theorem name="Dubroff–Fox–Xu (2021)"}

If a $k$-element subset of $[n]$ has distinct subset sums, then
$$
n\ge\binom k{\lfloor k/2\rfloor}=\Bigl(\sqrt{\tfrac2\pi}+o(1)\Bigr)\frac{2^k}{\sqrt k}.
$$

:::

::: {.proof}

1. Let $S=\{x_1,\dots,x_k\}\subseteq[n]$ have distinct subset sums and put $\Sigma=\sum x_i$. Let $A=\{\varepsilon\in\{0,1\}^k:\sum\varepsilon_ix_i<\Sigma/2\}$.

2. By distinctness no subset has sum exactly $\Sigma/2$, and $\varepsilon\mapsto\mathbf 1-\varepsilon$ swaps sums below and above $\Sigma/2$, so $|A|=2^{k-1}$.

3. Every $\varepsilon'\in\partial A$ equals some $\varepsilon\in A$ with one coordinate $i$ turned on. Its sum is $z+x_i$ with $z<\Sigma/2$ and $z+x_i>\Sigma/2$ (the sum is not in $A$ and cannot equal $\Sigma/2$). So the sum lies in the open interval $(\Sigma/2,\Sigma/2+\max S)$, which holds at most $\max S\le n$ integers.

4. The sums of the elements of $\partial A$ are distinct, so $|\partial A|\le n$. Harper's inequality (@thm-harper) gives $n\ge\binom k{\lfloor k/2\rfloor}$. The asymptotic form is Stirling's formula. $\blacksquare$

:::

::: {#fig-distinct-subset-sums-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (6,0.5);
\draw[hl box] (2.4,0) rectangle (3.6,0.5);
\node[lab] at (3,-0.45) {$\mu$};
\node[lab] at (3,0.9) {width $\approx2n\sqrt k$};
\end{tikzpicture}
\end{center}
```

The subset sums of $S$ concentrate in a window of width $O(n\sqrt k)$ around the mean $\mu$ (highlighted). Distinctness forces at least $\tfrac34\cdot2^k$ of them into that window.

:::
