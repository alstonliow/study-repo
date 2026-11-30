---
title: "Large Sum-Free Subsets"
sources: [mit18226-2, mit18226f22-1]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 2, Section 2.2, in our own wording; proofs written out in steps. -->

A subset $A$ of an abelian group is *sum-free* if there are no $a,b,c\in A$ with $a+b=c$.

::: {#thm-sum-free-subset .theorem name="Large sum-free subsets (Erdős 1965)"}

Every set $A$ of $n$ non-zero integers contains a sum-free subset of size at least $n/3$.

:::

::: {.proof}

1. For $\theta\in[0,1]$ let $A_\theta=\{a\in A:\{a\theta\}\in(1/3,2/3)\}$, where $\{\cdot\}$ is the fractional part.

2. $A_\theta$ is sum-free. If $a,b,c\in A_\theta$ and $a+b=c$ then $\{c\theta\}\equiv\{a\theta\}+\{b\theta\}\pmod 1$. But $\{a\theta\}+\{b\theta\}\in(2/3,4/3)$, which modulo $1$ lies in $(2/3,1)\cup[0,1/3)$ and so misses $(1/3,2/3)$.

3. Choose $\theta$ uniformly. For $a\ne0$ the number $\{a\theta\}$ is uniform on $[0,1]$, so $\Pr(a\in A_\theta)=1/3$ and $E|A_\theta|=n/3$.

4. By @prp-averaging-principle some $\theta$ gives $|A_\theta|\ge n/3$. $\blacksquare$

:::

::: {#rmk-sum-free-subsets-1 .remark name="Refinements"}

If $\theta$ is tiny then $A_\theta=\emptyset$, so $|A_\theta|<n/3$ with positive probability, and hence $|A_\theta|>n/3$ with positive probability. This is the Alon–Kleitman improvement to $(n+1)/3$. Bourgain obtained $(n+2)/3$ by Fourier analysis, the best known; whether $(n+f(n))/3$ with $f\to\infty$ is possible is open. Eberhard–Green–Manners constructed sets whose largest sum-free subset has size at most $(1/3+o(1))n$.

:::

::: {#fig-sum-free-subsets-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (6,0.5);
\draw[hl box] (2,0) rectangle (4,0.5);
\node[lab] at (0,-0.4) {$0$};
\node[lab] at (2,-0.4) {$\tfrac13$};
\node[lab] at (4,-0.4) {$\tfrac23$};
\node[lab] at (6,-0.4) {$1$};
\end{tikzpicture}
\end{center}
```

The middle third $(1/3,2/3)$ of $\mathbb R/\mathbb Z$ is sum-free: the sum of two of its points lands in $(2/3,4/3)$, which avoids it.

:::
