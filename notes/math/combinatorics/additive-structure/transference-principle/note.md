---
title: "The Transference Principle"
sources: [mit18225-9.3]
requires: [math/combinatorics/additive-structure/relative-szemeredi-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 9.3, in our own wording; proofs written out in steps. -->

::: {#thm-szemeredi-counting .theorem name="Szemerédi's theorem, counting version (Varnavides)"}

For every $k\ge3$ and $\delta>0$ there are $c>0$ and $N_0$ such that for $N\ge N_0$ every subset of $\mathbb Z/N\mathbb Z$ with at least $\delta N$ elements contains at least $cN^2$ $k$-APs. It follows from the existence version by a sampling argument (supersaturation).

:::

::: {#prp-transference-outline .proposition name="Outline of the proof of the relative Szemerédi theorem"}

Let $S\subseteq\mathbb Z/N\mathbb Z$ be sparse and satisfy the $k$-linear forms condition, $p=|S|/N$, and $A\subseteq S$ with $|A|\ge\delta|S|$. Then $A$ contains a $k$-AP.

:::

::: {.proof}

Outline; the two ingredients are the dense model theorem and the sparse counting lemma, proved next for $k=3$.

1. *Dense model.* By the dense model theorem there is $B$, or a function $g:\mathbb Z/N\mathbb Z\to[0,1]$, with density $|B|/N\approx|A|/|S|\ge\delta$ and $B$ close to $A$ in the normalised cut norm.

2. *Counting.* By the sparse counting lemma, the number of $k$-APs in $A$ is about $p^k$ times the number in $B$.

3. *Szemerédi as black box.* $B$ has at least $\delta N/2$ elements, so by @thm-szemeredi-counting it has $\gtrsim_\delta N^2$ $k$-APs, hence $A$ has $\gtrsim_\delta p^kN^2$ of them, more than the trivial ones, so $A$ is not $k$-AP-free. $\blacksquare$

:::

::: {#rmk-transference .remark name="The idea"}

Szemerédi's theorem is applied as a black box to a dense model of the sparse set; the cut norm (the graphon cut norm of Chapter 4, linked to $\varepsilon$-regularity and DISC) is what makes the two sides comparable. The idea of transference appeared in Green's proof of Roth's theorem in the primes and applies to other extremal problems.

:::

::: {#fig-transference-principle-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {$A\subseteq S$ (sparse)}; \node[box] (b) at (5,0) {$B$ (dense model)};
\draw[->,emph] (a)--(b) node[midway,above,tick] {dense model theorem};
\node[box] (c) at (5,-1.6) {$B$ has $\gtrsim N^2$ $k$-APs};
\draw[->,emph] (b)--(c) node[midway,right,tick] {Szemerédi (counting)};
\draw[->,emph] (c)--(0,-1.6) node[midway,below,tick] {sparse counting lemma} -- (a);
\end{tikzpicture}
\end{center}
```

The transference principle: pass from the sparse set to a dense model, use Szemerédi's theorem there, and transfer the count back.

:::
