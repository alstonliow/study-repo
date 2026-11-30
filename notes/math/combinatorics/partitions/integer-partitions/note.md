---
title: "Integer Partitions and Their Generating Function"
sources: [mit18212-20]
requires: [math/combinatorics/young-tableaux/young-diagrams-and-tableaux, math/combinatorics/foundations/generating-functions]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 20, in our own wording; proofs written out in steps. -->

Recall that a partition $\lambda\vdash n$ (@def-integer-partition) is a weakly decreasing list of positive integers with sum $n$, and that $\lambda=(1^{m_1}2^{m_2}\cdots)$ records the *multiplicity* $m_i$ of the part $i$. Let $p(n)$ be the number of partitions of $n$ (with $p(0)=1$): $1,1,2,3,5,7,11,15,\dots$.

::: {#thm-partition-gf .theorem name="Generating function of partitions"}

$$
\sum_{n\ge0}p(n)q^n=\prod_{i\ge1}\frac1{1-q^i}.
$$

:::

::: {.proof}

1. A partition is determined by its multiplicities $(m_1,m_2,\dots)$, with only finitely many non-zero, and its size is $m_1+2m_2+3m_3+\cdots$.

2. So $\sum_np(n)q^n=\sum_{m_1,m_2,\dots\ge0}q^{m_1}q^{2m_2}q^{3m_3}\cdots=\prod_{i\ge1}\sum_{m_i\ge0}q^{i\,m_i}=\prod_{i\ge1}\frac1{1-q^i}$.

3. As formal power series the product makes sense: modulo $q^{N+1}$ only the factors with $i\le N$ matter. $\blacksquare$

:::

::: {#fig-integer-partitions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.40) rectangle (0.40,0.00);
\draw[cell frame] (0.40,-0.40) rectangle (0.80,0.00);
\draw[cell frame] (0.80,-0.40) rectangle (1.20,0.00);
\draw[cell frame] (1.20,-0.40) rectangle (1.60,0.00);
\draw[cell frame] (2.10,-0.40) rectangle (2.50,0.00);
\draw[cell frame] (2.50,-0.40) rectangle (2.90,0.00);
\draw[cell frame] (2.90,-0.40) rectangle (3.30,0.00);
\draw[cell frame] (2.10,-0.80) rectangle (2.50,-0.40);
\draw[cell frame] (3.80,-0.40) rectangle (4.20,0.00);
\draw[cell frame] (4.20,-0.40) rectangle (4.60,0.00);
\draw[cell frame] (3.80,-0.80) rectangle (4.20,-0.40);
\draw[cell frame] (4.20,-0.80) rectangle (4.60,-0.40);
\draw[cell frame] (5.10,-0.40) rectangle (5.50,0.00);
\draw[cell frame] (5.50,-0.40) rectangle (5.90,0.00);
\draw[cell frame] (5.10,-0.80) rectangle (5.50,-0.40);
\draw[cell frame] (5.10,-1.20) rectangle (5.50,-0.80);
\draw[cell frame] (6.40,-0.40) rectangle (6.80,0.00);
\draw[cell frame] (6.40,-0.80) rectangle (6.80,-0.40);
\draw[cell frame] (6.40,-1.20) rectangle (6.80,-0.80);
\draw[cell frame] (6.40,-1.60) rectangle (6.80,-1.20);
\end{tikzpicture}
\end{center}
```

The $p(4)=5$ partitions of $4$ as Young diagrams: $(4)$, $(3,1)$, $(2,2)$, $(2,1,1)$, $(1,1,1,1)$.

:::

::: {#rmk-partition-gf-qbinomial .remark name="A second proof"}

Letting $k,l\to\infty$ in $\binom{k+l}{k}_q=\sum_{\lambda\subseteq k\times l}q^{|\lambda|}$ (@thm-q-binomial-diagrams) gives the sum over all diagrams on the left, and the same product on the right after expanding the $q$-binomial coefficient.

:::

::: {#def-odd-distinct-partitions .definition name="Partitions into odd and into distinct parts"}

$p_{\rm odd}(n)$ is the number of partitions of $n$ with all parts odd, and $p_{\rm dist}(n)$ the number of partitions of $n$ with all parts distinct ($m_i\le1$ for all $i$). Their generating functions are $\prod_{i\ge1}\frac1{1-q^{2i-1}}$ and $\prod_{i\ge1}(1+q^i)$.

:::

::: {#thm-euler-odd-distinct .theorem name="Euler (1748)"}

$p_{\rm odd}(n)=p_{\rm dist}(n)$ for all $n$.

:::

::: {.proof}

1. $\prod_{i\ge1}(1+q^i)=\prod_{i\ge1}\dfrac{1-q^{2i}}{1-q^i}$, since $1+q^i=\frac{1-q^{2i}}{1-q^i}$.

2. The numerator $\prod(1-q^{2i})$ cancels the even-index factors of the denominator $\prod(1-q^i)$, leaving $\prod_{i\ge1}\dfrac1{1-q^{2i-1}}$. $\blacksquare$

:::

::: {#exm-euler-odd-distinct .example name="n = 5"}

The partitions of $5$ into odd parts are $5,\ 3+1+1,\ 1+1+1+1+1$ and those into distinct parts are $5,\ 4+1,\ 3+2$: three of each.

:::
