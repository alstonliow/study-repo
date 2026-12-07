---
title: "Hashing and Load Balancing"
sources: [cs70-18.1, cs70-18.2]
requires: [math/probability/random-variables/indicator-variables]
aliases: [math/probability/hashing-and-load-balancing, math/probability/discrete/hashing-and-load-balancing, math/probability/tail-bounds/hashing-and-load-balancing]   # old ids (moved)
status: draft
---

<!-- Source: UC Berkeley CS 70, Fall 2020, Note 18 (cs70-18.1, cs70-18.2), own wording; reviewed 2026-12-07 (remarks to prose, one figure). The optional tighter load-balancing bound of the source is left out. -->

## The model

Throw $k$ balls independently into $n$ bins, each uniformly at random (@exm-balls-and-bins). How large can $k$ be while, with probability at least $\frac12$, no two balls share a bin? And if $k=n$, how many balls land in the fullest bin? These model two engineering problems: hashing $m$ keys into $n$ table positions, where two keys in one position are a *collision*, and scheduling $m$ jobs on $n$ processors, where the *load* of a processor is the number of jobs it receives. Random assignment keeps the demand on a resource predictable without any coordination.

## Hashing without collisions

::: {#prp-collision-union-bound .proposition name="Collision probability, union bound"}

Hash $m$ keys into a table of size $n$. Then
$$\Pr(\text{some collision})\le\frac{m(m-1)}{2n}.$$
In particular the probability is at most $\varepsilon$ when $m\le\sqrt{2\varepsilon n}$.

:::

::: {.proof}

1. Number the $\binom m2$ pairs of keys and let $C_i$ be the event that pair $i$ collides. "Some collision" is the union of the $C_i$.

2. Two given keys land in the same position with probability $\frac1n$: whatever position the first takes, the second matches it with probability $\frac1n$.

3. By the union bound (@thm-union-bound), $\Pr(\bigcup_iC_i)\le\binom m2\frac1n=\frac{m(m-1)}{2n}$.

4. Since $m(m-1)<m^2$, the bound is at most $\varepsilon$ when $m^2\le2\varepsilon n$.

:::

::: {#prp-no-collision-exact .proposition name="No collision, exactly"}

For $m\le n$,
$$\Pr(\text{no collision})=\Bigl(1-\frac1n\Bigr)\Bigl(1-\frac2n\Bigr)\cdots\Bigl(1-\frac{m-1}n\Bigr)\le e^{-m(m-1)/(2n)}.$$

:::

::: {.proof}

1. The outcomes are the $n^m$ equally likely sequences of positions. Those with no collision use $m$ different positions in order: $n(n-1)\cdots(n-m+1)$ of them (@def-falling-factorial). Dividing by $n^m$ gives the product.

2. The same product comes from the chain rule (@thm-chain-rule): given that the first $i$ keys are in different positions, key $i+1$ avoids them with probability $\frac{n-i}n=1-\frac in$.

3. We use the fact from calculus that $1-x\le e^{-x}$ for every real $x$. Applying it to each factor,
   $$\prod_{i=1}^{m-1}\Bigl(1-\frac in\Bigr)\le\prod_{i=1}^{m-1}e^{-i/n}=e^{-\frac1n\sum_{i=1}^{m-1}i}=e^{-m(m-1)/(2n)},$$
   by @thm-sums-and-series-1.

:::

::: {#fig-hashing-and-load-balancing-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (6.6,0) node[lab, right] {$k$};
\draw[->] (0,0) -- (0,2.6) node[lab, above] {$\Pr(\text{no collision})$};
\draw[emph] (0.00,2.200) -- (0.10,2.200) -- (0.20,2.194) -- (0.30,2.182) -- (0.40,2.164) -- (0.50,2.140) -- (0.60,2.111) -- (0.70,2.076) -- (0.80,2.036) -- (0.90,1.992) -- (1.00,1.943) -- (1.10,1.889) -- (1.20,1.833) -- (1.30,1.772) -- (1.40,1.709) -- (1.50,1.644) -- (1.60,1.576) -- (1.70,1.507) -- (1.80,1.437) -- (1.90,1.366) -- (2.00,1.295) -- (2.10,1.224) -- (2.20,1.153) -- (2.30,1.084) -- (2.40,1.016) -- (2.50,0.949) -- (2.60,0.884) -- (2.70,0.821) -- (2.80,0.760) -- (2.90,0.702) -- (3.00,0.646) -- (3.10,0.593) -- (3.20,0.543) -- (3.30,0.495) -- (3.40,0.450) -- (3.50,0.408) -- (3.60,0.369) -- (3.70,0.333) -- (3.80,0.299) -- (3.90,0.268) -- (4.00,0.239) -- (4.10,0.213) -- (4.20,0.189) -- (4.30,0.167) -- (4.40,0.148) -- (4.50,0.130) -- (4.60,0.114) -- (4.70,0.099) -- (4.80,0.087) -- (4.90,0.075) -- (5.00,0.065) -- (5.10,0.056) -- (5.20,0.048) -- (5.30,0.041) -- (5.40,0.035) -- (5.50,0.030) -- (5.60,0.026) -- (5.70,0.022) -- (5.80,0.018) -- (5.90,0.015) -- (6.00,0.013);
\draw[faint, dashed] (2.3,0) -- (2.3,1.1) -- (0,1.1);
\draw (2.3,0) -- (2.3,-0.08) node[tick, below] {$23$};
\draw (5,0) -- (5,-0.08) node[tick, below] {$50$};
\draw (0,1.1) -- (-0.08,1.1) node[tick, left] {$\tfrac12$};
\draw (0,2.2) -- (-0.08,2.2) node[tick, left] {$1$};
\end{tikzpicture}
\end{center}
```

The probability that $k$ keys hashed into $m=365$ slots all differ. It falls below $\tfrac12$ already at $k=23$, about $\sqrt{2m\ln2}$

:::

For small $x$, $\ln(1-x)\approx-x$, so the bound in @prp-no-collision-exact is also a good approximation: $\Pr(\text{no collision})\approx e^{-m^2/(2n)}$. Setting this equal to $1-\varepsilon$ gives $m\approx\sqrt{2\ln\frac1{1-\varepsilon}}\cdot\sqrt n$, about $1.177\sqrt n$ for $\varepsilon=\frac12$. Collisions become likely once the number of keys is of order $\sqrt n$, so a collision-free table must be about the square of the number of keys. The birthday paradox is the case $n=365$, where $1.177\sqrt{365}\approx22.5$ against the exact $23$.

## Load balancing

::: {#thm-max-load .theorem name="Maximum load"}

Send $n$ jobs to $n$ processors at random. For every $k\ge1$,
$$\Pr(\text{some processor gets at least }k\text{ jobs})\le\frac{n}{k!}.$$
So if $k!\ge2n$, then with probability at least $\frac12$ every processor gets fewer than $k$ jobs.

:::

::: {.proof}

1. Let $A_k(i)$ be the event that processor $i$ gets at least $k$ jobs. The event in the theorem is $\bigcup_iA_k(i)$, and all the $A_k(i)$ have the same probability by symmetry.

2. If processor $1$ gets at least $k$ jobs, then some set $S$ of exactly $k$ jobs all go to processor $1$. Each such set does so with probability $\frac1{n^k}$, and there are $\binom nk$ sets. By the union bound (@thm-union-bound),
   $$\Pr(A_k(1))\le\binom nk\frac1{n^k}.$$

3. $\binom nk\frac1{n^k}=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac1{k!}\le\frac1{k!}$, since each of the $k$ factors $\frac{n-i}n$ is at most $1$.

4. By the union bound again, over the $n$ processors, the probability is at most $n\cdot\frac1{k!}$.

5. If $k!\ge2n$, this is at most $\frac12$, and the complement has probability at least $\frac12$ (@prp-complement).

:::

The smallest $k$ with $k!\ge2n$ grows very slowly: with $\ln k!\approx k\ln k-k$ it is about $\frac{\ln n}{\ln\ln n}$. For example, $13!\approx6.2\times10^9$, so if $350$ million letters go to random addresses among $350$ million people, then with probability at least $\frac12$ nobody gets $13$ or more.
