---
title: "The Clique Number of a Random Graph"
sources: [mit18226-4]
requires: [math/combinatorics/probabilistic-method/second-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 4, Section 4.4, in our own wording; proofs written out in steps. -->
<!-- TODO: the estimate Delta* << f(n,k) in thm-clique-second-moment is stated, not derived (the lecture omits it too); write out the termwise bound. -->

The *clique number* $\omega(G)$ is the largest size of a clique. Let $X$ count the $k$-cliques of $G(n,\tfrac12)$ and put
$$
f(n,k)=E[X]=\binom nk2^{-\binom k2}.
$$
Since $(n/k)^k\le\binom nk\le(en/k)^k$,
$$
\log_2f(n,k)=k\bigl(\log_2n-\log_2k-\tfrac k2\bigr)+O(k),
$$
so the transition happens at $k\sim2\log_2n$: $f\to0$ for $k\ge(2+\delta)\log_2n$ and $f\to\infty$ for $k\le(2-\delta)\log_2n$.

::: {#thm-clique-second-moment .theorem name="First and second moment bounds for $\omega$"}

Let $k=k(n)$ be a sequence of positive integers.

1. If $f(n,k)\to0$ then $\omega(G(n,\tfrac12))<k$ whp.
2. If $f(n,k)\to\infty$ then $\omega(G(n,\tfrac12))\ge k$ whp.

:::

::: {.proof}

1. By Markov's inequality, $\Pr(X\ge1)\le E[X]=f(n,k)\to0$.

2. For a $k$-set $S$ let $A_S$ be the event that $S$ is a clique. Then $A_S\sim A_T$ iff $|S\cap T|\ge2$ and $T\ne S$. If $|S\cap T|=i$ with $2\le i\le k-1$, then $\Pr(A_T\mid A_S)=2^{-\binom k2+\binom i2}$ and there are $\binom ki\binom{n-k}{k-i}$ such sets $T$, so
$$
\Delta^*=\sum_{i=2}^{k-1}\binom ki\binom{n-k}{k-i}2^{-\binom k2+\binom i2}\ll f(n,k)=\binom nk2^{-\binom k2}
$$
in the range $k\sim2\log_2n$ (a direct estimate of the terms, which we omit). By @lem-delta-variance, $X>0$ whp. $\blacksquare$

:::

::: {#thm-clique-two-point .theorem name="Two-point concentration (Bollobás–Erdős, Matula 1976)"}

There is $k=k(n)\sim2\log_2n$ such that $\omega(G(n,\tfrac12))\in\{k,k+1\}$ whp.

:::

::: {.proof}

1. For $k\sim2\log_2n$,
$$
\frac{f(n,k+1)}{f(n,k)}=\frac{n-k}{k+1}2^{-k}=n^{-1+o(1)}.
$$

2. Let $k_0$ be the value with $f(n,k_0)\ge n^{-1/2}>f(n,k_0+1)$. By step 1, $f(n,k_0-1)\ge n^{-1/2}\cdot n^{1-o(1)}\to\infty$ and $f(n,k_0+1)<n^{-1/2}\to0$.

3. By @thm-clique-second-moment, whp $k_0-1\le\omega<k_0+1$, i.e. $\omega\in\{k_0-1,k_0\}$. Take $k=k_0-1$. $\blacksquare$

:::

::: {#rmk-clique-number-1 .remark name="Independence and chromatic numbers"}

Outside a very sparse set of $n$ one even has one-point concentration. Complementing the graph gives two-point concentration of the independence number $\alpha(G(n,\tfrac12))$. Since $\chi(G)\ge n/\alpha(G)$, $\chi(G(n,\tfrac12))\ge(1+o(1))\,n/(2\log_2n)$ whp; later chapters (Janson's inequality, martingale concentration) show equality, $\chi\sim n/(2\log_2n)$.

:::

::: {#fig-clique-number-of-random-graph-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0)--(6,0) node[right] {$k$}; \draw[->] (0,0)--(0,1.8);
\draw[hl] (0.2,1.5) .. controls (2.0,1.4) and (2.6,0.1) .. (5.6,0.05);
\draw[faint] (0,0.5)--(5.6,0.5);
\node[lab] at (3.2,-0.4) {$k\approx2\log_2 n$};
\node[lab] at (-0.7,0.5) {$1$};
\end{tikzpicture}
\end{center}
```

Schematic graph of $f(n,k)=E[X]$ against $k$: it falls from huge to tiny around $k\approx2\log_2n$, so the clique number sits in a window of two values.

:::
