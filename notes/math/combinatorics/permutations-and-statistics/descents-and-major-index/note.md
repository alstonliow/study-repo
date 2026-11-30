---
title: "Descents, Major Index and Exceedances"
sources: [mit18212-10]
requires: [math/combinatorics/permutations-and-statistics/inversions, math/combinatorics/permutations-and-statistics/cycles-and-records]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 10, in our own wording; proofs written out in steps. -->

::: {#def-descent .definition name="Descent, major index, exceedance"}

For $w\in S_n$:

- a *descent* is an index $i\in[n-1]$ with $w_i>w_{i+1}$; $\operatorname{des}(w)$ is their number and the *major index* is $\operatorname{maj}(w)=\sum_{i\text{ descent}}i$;
- an *exceedance* is an index $i$ with $w(i)>i$, and an *anti-exceedance* one with $w(i)<i$; their numbers are $\operatorname{exc}(w)$ and $\operatorname{aexc}(w)$.

The generating function $A_n(x)=\sum_{w\in S_n}x^{\operatorname{des}(w)}$ is the *Eulerian polynomial*.

:::

::: {#exm-descents .example name="Statistics of an example"}

For $w=(2,5,7,3,1,6,8,4)$ the descents are at $3$ ($7>3$), $4$ ($3>1$) and $7$ ($8>4$), so $\operatorname{des}(w)=3$ and $\operatorname{maj}(w)=3+4+7=14$. The exceedances are the positions $1,2,3,7$, so $\operatorname{exc}(w)=4$.

:::

::: {#fig-descents-and-major-index-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.600,0.600);
\node[lab] at (0.300,0.300) {$2$};
\draw[cell frame] (0.600,0.000) rectangle (1.200,0.600);
\node[lab] at (0.900,0.300) {$5$};
\draw[hl cell] (1.200,0.000) rectangle (1.800,0.600);
\node[lab] at (1.500,0.300) {$7$};
\draw[hl cell] (1.800,0.000) rectangle (2.400,0.600);
\node[lab] at (2.100,0.300) {$3$};
\draw[cell frame] (2.400,0.000) rectangle (3.000,0.600);
\node[lab] at (2.700,0.300) {$1$};
\draw[cell frame] (3.000,0.000) rectangle (3.600,0.600);
\node[lab] at (3.300,0.300) {$6$};
\draw[hl cell] (3.600,0.000) rectangle (4.200,0.600);
\node[lab] at (3.900,0.300) {$8$};
\draw[cell frame] (4.200,0.000) rectangle (4.800,0.600);
\node[lab] at (4.500,0.300) {$4$};
\node[lab,tick] at (1.80,-0.4) {$\searrow$};
\node[lab,tick] at (2.40,-0.4) {$\searrow$};
\node[lab,tick] at (4.20,-0.4) {$\searrow$};
\node[lab,tick] at (2.4,-0.85) {descents at positions $3,4,7$};
\end{tikzpicture}
\end{center}
```

The descents of $(2,5,7,3,1,6,8,4)$: the highlighted entries are larger than their right neighbours, so $\operatorname{des}=3$ and $\operatorname{maj}=3+4+7=14$.

:::

::: {#exm-descents-three .example name="All permutations of three letters"}

| $w$ | $123$ | $132$ | $213$ | $231$ | $312$ | $321$ |
|---|---|---|---|---|---|---|
| $\operatorname{des}$ | 0 | 1 | 1 | 1 | 1 | 2 |
| $\operatorname{maj}$ | 0 | 2 | 1 | 2 | 1 | 3 |

So $A_3(x)=1+4x+x^2$, while $\sum q^{\operatorname{maj}}=1+2q+2q^2+q^3$, which equals $\sum q^{\operatorname{inv}}$.

:::

::: {#thm-inv-maj .theorem name="Inversions and major index are equidistributed"}

$\displaystyle\sum_{w\in S_n}q^{\operatorname{maj}(w)}=\sum_{w\in S_n}q^{\operatorname{inv}(w)}$ (MacMahon).

:::

<!-- TODO: proof (bonus problem of MIT 18.212 Problem Set 1). Checked by computer for n <= 7 only. -->

::: {#thm-exceedances-descents .theorem name="Exceedances and descents are equidistributed"}

$\operatorname{exc}$ and $\operatorname{des}$ have the same distribution on $S_n$.

:::

::: {.proof}

1. *Exceedances and anti-exceedances.* If $w(i)=j>i$, then $w^{-1}(j)=i<j$. So $\operatorname{exc}(w)=\operatorname{aexc}(w^{-1})$. Since $w\mapsto w^{-1}$ is a bijection, $\operatorname{exc}$ and $\operatorname{aexc}$ are equidistributed.

2. *Anti-exceedances and descents.* Write $w$ in the normal form of @sec-math-combinatorics-permutations-and-statistics-permutations (each cycle starts with its largest element, cycles ordered by increasing maximum), and read it as the one-line permutation $\tilde w$ of @thm-cycles-records.

3. A position $i$ of $\tilde w$ with $\tilde w_i=x$ followed by $\tilde w_{i+1}$ lies inside a cycle, so $\tilde w_{i+1}=w(x)$, or $x$ ends a cycle and $\tilde w_{i+1}$ is the (larger) maximum of the next cycle. In the second case $i$ is an ascent. In the first case $i$ is a descent iff $w(x)<x$.

4. If $x$ is the last element of its cycle and the cycle has length $\ge2$, then $w(x)$ is the cycle's maximum, so $w(x)>x$ and $x$ is not an anti-exceedance; fixed points are not anti-exceedances either. Hence the descents of $\tilde w$ correspond exactly to the elements $x$ with $w(x)<x$, so $\operatorname{des}(\tilde w)=\operatorname{aexc}(w)$.

5. Since $w\mapsto\tilde w$ is a bijection, $\operatorname{aexc}$ and $\operatorname{des}$ are equidistributed; combine with step 1. $\blacksquare$

:::
