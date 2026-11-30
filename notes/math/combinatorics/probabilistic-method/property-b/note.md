---
title: "Two-Colourable Hypergraphs (Property B)"
sources: [mit18226-1]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1, Section 1.3, in our own wording; proofs written out in steps. -->

A *$k$-uniform hypergraph* $H=(V,E)$ has a finite vertex set $V$ and a set $E\subseteq\binom Vk$ of $k$-element *edges*. It is *$2$-colourable* (has *property B*) if the vertices can be coloured with two colours so that no edge is monochromatic.

::: {#def-m-k .definition name="The number $m(k)$"}

Let $m(k)$ be the minimum number of edges of a $k$-uniform hypergraph that is not $2$-colourable.

:::

::: {#exm-m-k-small .example name="Small values"}

$m(2)=3$ (a triangle). $m(3)=7$, attained by the Fano plane; that no $3$-uniform hypergraph with $6$ edges is non-$2$-colourable is found by exhaustive search. $m(4)=23$ by computer search (Östergård, 2014). No exact value is known for $k\ge5$.

:::

::: {#thm-m-k-lower .theorem name="Lower bound (Erdős 1964)"}

$m(k)\ge2^{k-1}$ for every $k\ge2$. Equivalently, every $k$-uniform hypergraph with fewer than $2^{k-1}$ edges is $2$-colourable.

:::

::: {.proof}

1. Let $H$ have $m<2^{k-1}$ edges and colour each vertex red or blue uniformly and independently.

2. Each edge is monochromatic with probability $2\cdot2^{-k}=2^{1-k}$.

3. By the union bound (@prp-union-bound), some edge is monochromatic with probability at most $m2^{1-k}<1$. So a proper colouring exists. $\blacksquare$

:::

::: {#thm-m-k-upper .theorem name="Upper bound (Erdős 1964)"}

$m(k)=O(k^22^k)$.

:::

::: {.proof}

1. Let $|V|=n=k^2$. Choose $m$ edges $S_1,\dots,S_m$ independently and uniformly at random from $\binom Vk$ (with repetition allowed).

2. Fix a colouring $\chi:V\to\{1,2\}$ with $a$ vertices of one colour and $b=n-a$ of the other. A random $k$-set is monochromatic with probability
$$
\frac{\binom ak+\binom bk}{\binom nk}\ge\frac{2\binom{n/2}k}{\binom nk}
=2\prod_{i=0}^{k-1}\frac{n/2-i}{n-i}\ge2\Bigl(\frac{n/2-k+1}{n-k+1}\Bigr)^k=2^{1-k}\Bigl(1-\frac{k-1}{n-k+1}\Bigr)^k\ge c\,2^{-k}.
$$
The first inequality is convexity of $x\mapsto\binom xk$; the last holds for an absolute constant $c>0$ because $n=k^2$ makes $\bigl(1-\frac{k-1}{k^2-k+1}\bigr)^k$ bounded below.

3. The edges are independent, so $\Pr(\chi\text{ is proper})\le(1-c2^{-k})^m\le e^{-c2^{-k}m}$, using $1+x\le e^x$.

4. By the union bound over the $2^n=2^{k^2}$ colourings, the probability that the random hypergraph has a proper colouring is at most $2^{k^2}e^{-c2^{-k}m}$, which is $<1$ as soon as $m>k^22^k\ln2/c$. For such $m$ some hypergraph with $m$ edges is not $2$-colourable. $\blacksquare$

:::

::: {#rmk-property-b-1 .remark name="Better lower bound"}

The best known lower bound is $m(k)\gtrsim2^k\sqrt{k/\log k}$ (Radhakrishnan–Srinivasan); see the note on random greedy colouring. The best upper bound is still the random construction above.

:::

::: {#fig-property-b-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,6} { \node[small vertex] (v\i) at ({90+360/7*\i}:1.5) {}; }
\draw[hl] (v0)--(v1); \draw[hl] (v1)--(v3); \draw[hl] (v3)--(v0);
\draw[hl] (v1)--(v2); \draw[hl] (v2)--(v4); \draw[hl] (v4)--(v1);
\draw[faint] (v2)--(v3); \draw[faint] (v4)--(v5); \draw[faint] (v5)--(v6);
\end{tikzpicture}
\end{center}
```

The Fano plane (not drawn in full) is the smallest non-$2$-colourable $3$-uniform hypergraph, with $m(3)=7$ edges.

:::
