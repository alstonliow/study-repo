---
title: "The Sum-Product Problem and the Multiplication Table"
sources: [mit18225-8.1]
requires: [math/combinatorics/additive-structure/small-doubling-and-freiman, math/combinatorics/probabilistic-method/hardy-ramanujan]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Sections 8.0 and 8.1, in our own wording; proofs written out in steps. Ford's exact order of magnitude is quoted. -->

::: {#cnj-sum-product .conjecture name="Sum-product conjecture (Erdős–Szemerédi)"}

For every finite $A\subseteq\mathbb R$, $\max\{|A+A|,|AA|\}\ge|A|^{2-o(1)}$, where $AA=\{ab:a,b\in A\}$. Arithmetic progressions have small $|A+A|$ and geometric progressions small $|AA|$; the conjecture says no set looks like both. Erdős–Szemerédi proved $\max\{|A+A|,|AA|\}\ge|A|^{1+c}$ for some $c>0$; two proofs of this kind follow in the next notes (Elekes by incidences, Solymosi by multiplicative energy).

:::

::: {#thm-multiplication-table .theorem name="Erdős's multiplication table estimates"}

$(\frac12-o(1))\frac{N^2}{\log N}\le|[N]\cdot[N]|=o(N^2)$. (Ford: $|[N]\cdot[N]|=\Theta\bigl(N^2(\log N)^{-\delta}(\log\log N)^{-3/2}\bigr)$ with $\delta=1-\frac{1+\log\log2}{\log2}\approx0.086$.)

:::

::: {.proof}

1. *Upper bound.* By the Hardy–Ramanujan theorem, all but $o(N^2)$ elements of $[N]\cdot[N]$ (products of two numbers $\le N$) have $(2+o(1))\log\log N$ prime factors with multiplicity. But all but $o(N^2)$ integers $\le N^2$ have $(1+o(1))\log\log N^2=(1+o(1))\log\log N$ prime factors, so they cannot occur. Hence $|[N]\cdot[N]|=o(N^2)$.

2. *Lower bound.* Count integers $\le N^2$ of the form $pm$ with $p$ prime in $(N^{2/3},N]$ and $m\le N$. There are $(1+o(1))N/\log N$ such primes (prime number theorem), and an integer $\le N^2$ has at most two prime factors exceeding $N^{2/3}$, so each product has at most two representations. Therefore at least $(\frac12-o(1))N^2/\log N$ distinct products. $\blacksquare$

:::

::: {#rmk-error-term-needed .remark name="The error term in the conjecture"}

The theorem shows that $\max\{|A+A|,|AA|\}\ge c|A|^2$ is false: for $A=[N]$, $|A+A|<2N$ and $|AA|=o(N^2)$. So the $-o(1)$ in the exponent of the sum-product conjecture is necessary.

:::

::: {#fig-multiplication-table-problem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.55]
\foreach \i in {1,...,8}{\foreach \j in {1,...,8}{\node[tick] at (\i,-\j) {\pgfmathparse{int(\i*\j)}\pgfmathresult};}}
\draw[faint] (0.4,-0.4) rectangle (8.6,-8.6);
\end{tikzpicture}
\end{center}
```

The $8\times8$ multiplication table: many entries repeat, and the number of distinct entries is $o(N^2)$.

:::
