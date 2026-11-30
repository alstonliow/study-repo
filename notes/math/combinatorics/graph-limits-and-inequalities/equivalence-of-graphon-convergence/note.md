---
title: "Left Convergence Implies Cut Convergence"
sources: [mit18225-4.9]
requires: [math/combinatorics/graph-limits-and-inequalities/compactness-of-graphon-space, math/combinatorics/graph-limits-and-inequalities/w-random-graphs]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.9, in our own wording; proofs written out in steps. Exercise 4.9.5 (edge sampling of a weighted graph, by Chernoff and a union bound) is used as a lemma and its proof is left out as in the lectures. -->

::: {#thm-uniqueness-of-moments .theorem name="Uniqueness of moments"}

If graphons $U,W$ satisfy $t(F,U)=t(F,W)$ for every graph $F$, then $\delta_\square(U,W)=0$.

:::

::: {#thm-equivalence-proof .corollary name="Left convergence implies cut convergence"}

If $t(F,W_n)$ converges for every $F$ then $(W_n)$ is Cauchy in $\delta_\square$; this finishes @thm-convergence-equivalence.

:::

::: {.proof}

1. By compactness, subsequences of $(W_n)$ converge in cut metric to limit points. If $W$ and $U$ are two limit points then by the counting lemma $t(F,W)$ and $t(F,U)$ both equal $\lim_nt(F,W_n)$ for every $F$.

2. By @thm-uniqueness-of-moments $\delta_\square(W,U)=0$, so there is only one limit point and the sequence converges (it lies in a compact space). $\blacksquare$

:::

::: {#lem-u-statistic-tail .lemma name="Tail bound for $U$-statistics"}

Let $U:[0,1]^2\to[-1,1]$ be symmetric measurable and $x_1,\dots,x_k$ independent uniform. Then
$$
\mathbb P\Bigl(\Bigl|\binom k2^{-1}\sum_{i<j}U(x_i,x_j)-\int U\Bigr|\ge\varepsilon\Bigr)\le2e^{-k\varepsilon^2/8}.
$$

:::

::: {.proof}

The quantity has mean zero and changes by at most $2(k-1)/\binom k2=4/k$ when one $x_i$ changes. Apply @thm-bounded-differences: $2\exp(-2\varepsilon^2/(k(4/k)^2))=2e^{-k\varepsilon^2/8}$. $\blacksquare$

:::

::: {#def-weighted-sample .definition name="The weighted sample $\mathbb H(k,W)$ and the $L^1$ distance"}

For a symmetric measurable $W$, $\mathbb H(k,W)$ is the edge-weighted graph on $[k]$ with weight $W(x_i,x_j)$ on $ij$ for independent uniform $x_i$. For a graphon, $\mathbb G(k,W)$ is obtained from $\mathbb H(k,W)$ by keeping each edge independently with probability equal to its weight. Put $\delta_1(W,U)=\inf_\phi\|W-U^\phi\|_1\ge\delta_\square(W,U)$.

:::

::: {#lem-h-sample-converges .lemma name="$\mathbb H(k,W)\to W$ in $\delta_1$"}

For every graphon $W$, $\delta_1(\mathbb H(k,W),W)\to0$ as $k\to\infty$ with probability $1$.

:::

::: {.proof}

1. For a step graphon $W$, by the law of large numbers the fraction of the $x_i$ in each step tends to its length. After sorting, $\mathbb H(k,W)$ is $W$ with step sizes changed by $o(1)$ and diagonal blocks zeroed, which converges to $W$ almost everywhere, so $\delta_1\to0$.

2. For general $W$ and $\varepsilon>0$ take a step graphon $W'$ with $\|W-W'\|_1\le\varepsilon$. Couple $\mathbb H(k,W)$ and $\mathbb H(k,W')$ on the same samples. By @lem-u-statistic-tail applied to $|W-W'|$, $\|\mathbb H(k,W)-\mathbb H(k,W')\|_1\to\|W-W'\|_1$.

3. So $\delta_1(\mathbb H(k,W),W)\le2\|W-W'\|_1+o(1)\le2\varepsilon+o(1)$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-uniqueness-of-moments"}

1. By inclusion–exclusion, $\mathbb P(\mathbb G(k,W)=F)=\sum_{F'\supseteq F}(-1)^{e(F')-e(F)}t(F',W)$ for each labelled $k$-vertex graph $F$. So $t(F,W)=t(F,U)$ for all $F$ means $\mathbb G(k,W)$ and $\mathbb G(k,U)$ have the same distribution.

2. Chain of approximations, each holding with probability $1$ as $k\to\infty$:
$$
W\overset{\delta_1}{\approx}\mathbb H(k,W)\overset{\delta_\square}{\approx}\mathbb G(k,W)\overset{d}{=}\mathbb G(k,U)\overset{\delta_\square}{\approx}\mathbb H(k,U)\overset{\delta_1}{\approx}U .
$$
The first and last steps are @lem-h-sample-converges. The middle $\delta_\square$ steps hold because sampling the edges of a weighted graph with weights in $[0,1]$ changes it by $o(1)$ in cut distance (a Chernoff bound and union bound, taking care with fractional vertices).

3. Since $\delta_\square\le\delta_1$ and $\mathbb G(k,W),\mathbb G(k,U)$ have the same law, $\delta_\square(W,U)\le\delta_\square(W,\mathbb G)+\delta_\square(\mathbb G',U)=o(1)$, hence $=0$. $\blacksquare$

:::

::: {#cor-inverse-counting .corollary name="Inverse counting lemma"}

For every $\varepsilon>0$ there are $\eta>0$ and $k$ such that if graphons $U,W$ satisfy $|t(F,U)-t(F,W)|\le\eta$ whenever $v(F)\le k$, then $\delta_\square(U,W)\le\varepsilon$.

:::

::: {.proof}

Otherwise there are $\varepsilon>0$ and pairs $(U_k,W_k)$ with $|t(F,U_k)-t(F,W_k)|\le1/k$ for $v(F)\le k$ but $\delta_\square(U_k,W_k)>\varepsilon$. By compactness pass to a subsequence with $U_k\to U$, $W_k\to W$ in cut metric. By the counting lemma $t(F,U)=t(F,W)$ for every $F$, so $\delta_\square(U,W)=0$ by @thm-uniqueness-of-moments, contradicting $\delta_\square(U_k,W_k)>\varepsilon$ in the limit. $\blacksquare$

:::

::: {#rmk-inverse-counting-quantitative .remark name="Quantitative version"}

Borgs–Chayes–Lovász–Sós–Vesztergombi proved: if $|t(F,U)-t(F,W)|\le2^{-k^2}$ whenever $v(F)\le k$, then $\delta_\square(U,W)\le C/\sqrt{\log k}$.

:::

::: {#fig-equivalence-of-graphon-convergence-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {$W$}; \node[box] (b) at (2.4,0) {$\mathbb H(k,W)$}; \node[box] (c) at (5.2,0) {$\mathbb G(k,W)$};
\node[box] (d) at (5.2,-1.4) {$\mathbb G(k,U)$}; \node[box] (e) at (2.4,-1.4) {$\mathbb H(k,U)$}; \node[box] (f) at (0,-1.4) {$U$};
\draw[<->] (a)--(b) node[midway,above,tick] {$\delta_1$};
\draw[<->] (b)--(c) node[midway,above,tick] {$\delta_\square$};
\draw[<->] (c)--(d) node[midway,right,tick] {same law};
\draw[<->] (d)--(e) node[midway,below,tick] {$\delta_\square$};
\draw[<->] (e)--(f) node[midway,below,tick] {$\delta_1$};
\end{tikzpicture}
\end{center}
```

The chain of approximations proving uniqueness of moments.

:::
