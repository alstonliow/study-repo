---
title: "Solymosi's Sum-Product Bound"
sources: [mit18225-8.3]
requires: [math/combinatorics/additive-structure/additive-energy-and-bsg, math/combinatorics/additive-structure/multiplication-table-problem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 8.3, in our own wording; proofs written out in steps. -->

::: {#thm-solymosi .theorem name="Solymosi's sum-product bound"}

For every finite set $A$ of positive reals, $|AA||A+A|^2\gtrsim|A|^4/\log|A|$. Consequently every finite $A\subseteq\mathbb R$ satisfies $\max\{|A+A|,|AA|\}\ge|A|^{4/3-o(1)}$.

:::

::: {.proof}

1. Let $E_\times(A)=|\{(a,b,c,d)\in A^4:ab=cd\}|$ be the multiplicative energy. By Cauchy–Schwarz as in the additive case, $E_\times(A)\ge|A|^4/|AA|$.

2. Let $r(s)=|\{(a,b)\in A^2:a/b=s\}|$; then $E_\times(A)=\sum_{s\in A/A}r(s)^2$. By pigeonhole over dyadic ranges there is $k\lesssim\log|A|$ such that $D=\{s:2^k\le r(s)<2^{k+1}\}$, $m=|D|$, satisfies $\sum_{s\in D}r(s)^2\gtrsim E_\times(A)/\log|A|$ and hence $m\,2^{2k+2}\gtrsim E_\times(A)/\log|A|$.

3. Write $D=\{s_1<\dots<s_m\}$ and let $\ell_i$ be the line $y=s_ix$ through the origin; let $\ell_{m+1}$ be the vertical ray $x=\min A$ above $\ell_m$. Put $L_j=(A\times A)\cap\ell_j$. Then $|L_j|=r(s_j)\ge2^k$ for $j\le m$ and $|L_{m+1}|\ge|L_m|$.

4. Lines $\ell_j,\ell_{j+1}$ are not parallel, so $|L_j+L_{j+1}|=|L_j||L_{j+1}|$. The sets $L_j+L_{j+1}$ lie in $A\times A+A\times A$, which has size $|A+A|^2$, and they are disjoint for different $j$ (they lie in different sectors, because $A$ consists of positive reals).

5. Therefore $|A+A|^2\ge\sum_{j=1}^m|L_j||L_{j+1}|\ge m\,2^{2k}\gtrsim E_\times(A)/\log|A|\ge|A|^4/(|AA|\log|A|)$. Rearranging gives the bound. For the corollary: $\max\{|A+A|,|AA|\}^3\gtrsim|A|^4/\log|A|$ (the case of general reals reduces to positive reals by passing to the larger of the positive and negative parts). $\blacksquare$

:::

::: {#rmk-solymosi-improvements .remark name="Improvements and finite fields"}

Konyagin–Shkredov improved the exponent to $4/3+c$ for a small $c>0$, since improved further but still small. In prime fields $\mathbb F_p$, for every $\varepsilon>0$ there are $\delta,c>0$ with $\max\{|A+A|,|AA|\}\ge c|A|^{1+\delta}$ for $1<|A|<p^{1-\varepsilon}$ (Bourgain–Katz–Tao, Bourgain–Glibichuk–Konyagin); this fails over nonprime fields, where $A$ may be a subfield.

:::

::: {#fig-solymosi-sum-product-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\draw[->] (0,0)--(4,0); \draw[->] (0,0)--(0,3.4);
\foreach \m/\i in {0.3/1,0.7/2,1.2/3,2.0/4}{\draw[emph] (0,0)--(3.2,{3.2*\m}); \node[tick] at (3.45,{3.2*\m}) {$\ell_\i$};}
\foreach \x/\y in {1.0/0.3,2.0/0.6,1.0/0.7,2.0/1.4,1.0/1.2,2.0/2.4}{\node[dot] at (\x,\y) {};}
\end{tikzpicture}
\end{center}
```

The lines $y=s_ix$ through the origin carry the points of $A\times A$ with ratio $s_i$; the sums of points on consecutive lines are all distinct.

:::
