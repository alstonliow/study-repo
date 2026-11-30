---
title: "Graphs of High Girth and High Chromatic Number"
sources: [mit18226-3]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/probability/limit-theorems/random-graphs, math/discrete/graph/colouring]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 3, Section 3.4, in our own wording; proofs written out in steps. -->

A graph with a large clique needs many colours, and the clique is visible locally. Erdős showed that high chromatic number can be completely invisible locally. The *girth* of a graph is the length of its shortest cycle.

::: {#thm-erdos-girth-chromatic .theorem name="Erdős 1959"}

For all $k,\ell$ there is a graph with girth greater than $\ell$ and chromatic number greater than $k$.

:::

::: {.proof}

1. Let $G\sim G(n,p)$ with $p=(\ln n)^2/n$ (@def-erdos-renyi-graph). Any $p$ with $\ln n/n\ll p\ll n^{-1+1/\ell}$ would do.

2. *Short cycles.* Let $X$ be the number of cycles of length at most $\ell$ in $G$. There are $\binom ni\frac{(i-1)!}2\le n^i$ cycles of length $i$ in $K_n$, each present with probability $p^i$, so
$$
E[X]\le\sum_{i=3}^\ell(np)^i\le\ell(\ln n)^{2\ell}=o(n).
$$
By Markov's inequality (@thm-markov-inequality), $\Pr(X\ge n/2)\le E[X]/(n/2)=o(1)$.

3. *Independent sets.* Let $x=\lceil(3/p)\ln n\rceil\approx3n/\ln n$. Using $\binom nx\le n^x$ and $1-p\le e^{-p}$,
$$
\Pr(\alpha(G)\ge x)\le\binom nx(1-p)^{\binom x2}\le\bigl(n\,e^{-p(x-1)/2}\bigr)^x\le\bigl(n^{-1/2}e^{p/2}\bigr)^x=o(1),
$$
since $p(x-1)/2\ge\tfrac32\ln n-p/2$.

4. For $n$ large both probabilities are below $1/2$, so some $G$ has fewer than $n/2$ cycles of length at most $\ell$ and $\alpha(G)<x$. *Alteration:* delete one vertex from each such cycle to get $G'$ with $|V(G')|\ge n/2$, girth greater than $\ell$, and $\alpha(G')\le\alpha(G)<x$.

5. Every colour class is an independent set, so $\chi(G')\ge|V(G')|/\alpha(G')\ge\frac{n/2}{3n/\ln n+1}\ge\frac{\ln n}7>k$ for large $n$. $\blacksquare$

:::

::: {#rmk-high-girth-high-chromatic-1 .remark name="Locally sparse, globally dense"}

Erdős (1962) strengthened this: for every $k$ there is $\varepsilon>0$ such that large $n$-vertex graphs have chromatic number greater than $k$ while every subgraph on $\lfloor\varepsilon n\rfloor$ vertices is $3$-colourable (take $G(n,C/n)$). So one has to look at linearly many vertices to detect high chromatic number.

:::

::: {#fig-high-girth-high-chromatic-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,4} { \node[small vertex] (v\i) at ({90+72*\i}:1.3) {}; }
\foreach \i/\j in {0/1,1/2,2/3,3/4,4/0} { \draw[faint] (v\i)--(v\j); }
\draw[hl] (v0)--(v1)--(v2)--(v3)--(v4)--(v0);
\end{tikzpicture}
\end{center}
```

The $5$-cycle $C_5$: girth $5$ and chromatic number $3$. The theorem produces such graphs with girth and chromatic number both arbitrarily large.

:::
