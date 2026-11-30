---
title: "Discrepancy of Set Systems"
sources: [mit18226-5]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/probability/limit-theorems/chernoff-bounds]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 5, Section 5.1, in our own wording; proofs written out in steps. -->

Can the vertices of a set system be coloured red and blue so that every set is nearly balanced? Contrast this with $2$-colourability (@def-m-k), which only forbids monochromatic sets. A colouring is a map $\chi:[n]\to\{-1,1\}$ and the imbalance of a set $A$ is $|\sum_{i\in A}\chi(i)|$.

::: {#def-discrepancy .definition name="Discrepancy"}

For a family $\mathcal F$ of subsets of $[n]$, $\operatorname{disc}(\mathcal F)=\min_{\chi:[n]\to\{\pm1\}}\max_{A\in\mathcal F}\bigl|\sum_{i\in A}\chi(i)\bigr|$.

:::

::: {#thm-discrepancy-chernoff .theorem name="Discrepancy by the Chernoff bound"}

If $\mathcal F$ is a family of $m\ge2$ subsets of $[n]$, then $\operatorname{disc}(\mathcal F)\le2\sqrt{n\ln m}$.

:::

::: {.proof}

1. Choose $\chi(i)\in\{\pm1\}$ uniformly and independently.

2. Fix $A\in\mathcal F$ and let $S=\sum_{i\in A}\chi(i)$, a sum of $|A|\le n$ independent mean-zero variables with values in $[-1,1]$. Hoeffding's inequality (@thm-hoeffding-inequality) gives
$$
\Pr\bigl(S\ge t\bigr)\le\exp\Bigl(-\frac{2t^2}{4|A|}\Bigr)\le e^{-t^2/(2n)},
$$
and the same for $-S$.

3. Take $t=2\sqrt{n\ln m}$. Then $\Pr(|S|\ge t)\le2e^{-2\ln m}=2/m^2$.

4. By the union bound over the $m$ sets, the probability that some set has imbalance at least $t$ is at most $2/m<1$. $\blacksquare$

:::

::: {#thm-six-standard-deviations .theorem name="Six standard deviations suffice (Spencer 1985), quoted"}

If $\mathcal F$ is a family of $n$ subsets of $[n]$, then $\operatorname{disc}(\mathcal F)\le6\sqrt n$. More generally, for $m\ge n$ sets, $\operatorname{disc}(\mathcal F)=O\bigl(\sqrt{n\ln(2m/n)}\bigr)$.

:::

::: {#rmk-discrepancy-1 .remark name="Beyond the logarithm"}

Spencer's proof removes the logarithm with a semi-random partial colouring: relax to $[-1,1]$-valued colourings, start from the zero vector, and move the values randomly while keeping all sums controlled, freezing a vertex when its value reaches $\pm1$. Spencer's proof was not algorithmic; Bansal (2010) and Lovett–Meka (2015) gave efficient algorithms. A famous open problem is the Komlós conjecture: there is an absolute $K$ such that for any vectors $v_1,\dots,v_m$ in the unit ball of $\mathbb R^n$ there are signs with $\|\sum\varepsilon_iv_i\|_\infty\le K$; Banaszczyk proved $K=O(\sqrt{\ln n})$. Spencer's theorem gives the case where all coordinates are $O(n^{-1/2})$.

:::

::: {#fig-discrepancy-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[hl cell] at (0.9,0) {$+$}; \node[hl cell] at (1.8,0) {$-$}; \node[hl cell] at (2.7,0) {$+$};
\node[cell frame] at (3.6,0) {$-$}; \node[cell frame] at (4.5,0) {$+$}; \node[cell frame] at (5.4,0) {$-$};
\end{tikzpicture}
\end{center}
```

A $\pm1$ colouring of six points. The highlighted set $\{1,2,3\}$ has imbalance $1$ and the remaining set $\{4,5,6\}$ imbalance $1$.

:::
