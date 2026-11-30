---
title: "The Arithmetic Regularity Lemma"
sources: [mit18225-6.6]
requires: [math/combinatorics/fourier-and-roth/fourier-analysis-on-finite-field-spaces, math/combinatorics/graph-regularity/regularity-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.6, in our own wording; proofs written out in steps. The exercises (uniformity vs. hyperplane discrepancy, spectral proof of the graph regularity lemma, epsilon-uniform subspaces) are not included. -->

::: {#def-fourier-uniform .definition name="Fourier uniformity"}

$A\subseteq\mathbb F_p^n$ is *$\varepsilon$-uniform* if $|\widehat{1_A}(r)|\le\varepsilon$ for all $r\ne0$; it is *$\varepsilon$-uniform on an affine subspace $W$* if $A\cap W$ is $\varepsilon$-uniform as a subset of $W$. This is the analogue of an $\varepsilon$-regular pair and is equivalent, up to a factor $p-1$, to small density deviation on every hyperplane.

:::

::: {#thm-arithmetic-regularity .theorem name="Arithmetic regularity lemma (Green)"}

For every $\varepsilon>0$ and prime $p$ there is $M$ such that for every $A\subseteq\mathbb F_p^n$ there is a subspace $W$ of codimension at most $M$ such that $A$ is $\varepsilon$-uniform on all but at most an $\varepsilon$-fraction of the cosets of $W$.

:::

::: {#def-subspace-energy .definition name="Energy of a subspace"}

For $A\subseteq\mathbb F_p^n$ and a subspace $W$ the *energy* is $q_A(W)=\mathbb E_x\bigl(\frac{|A\cap(x+W)|}{|W|}\bigr)^2=\|1_A*\mu_W\|_2^2=\sum_{r\in W^\perp}|\widehat{1_A}(r)|^2$ (by Parseval and $\widehat{1_A*\mu_W}=\widehat{1_A}\,1_{W^\perp}$). So convolving with $\mu_W$ averages along cosets of $W$ in physical space and keeps only $W^\perp$ in Fourier space.

:::

::: {#lem-energy-monotone .lemma name="Energy increases under refinement"}

If $U\le W$ are subspaces then $q_A(U)\ge q_A(W)$.

:::

::: {.proof}

$U\le W$ gives $W^\perp\subseteq U^\perp$, so the Fourier sum for $U$ has more nonnegative terms. $\blacksquare$

:::

::: {#lem-local-energy-increment .lemma name="Local energy increment"}

If $A\subseteq\mathbb F_p^n$ is not $\varepsilon$-uniform, there is a codimension-one subspace $W$ with $q_A(W)>(|A|/p^n)^2+\varepsilon^2$.

:::

::: {.proof}

Take $r\ne0$ with $|\widehat{1_A}(r)|>\varepsilon$ and $W=r^\perp$, so $W^\perp\ni0,r$. Then $q_A(W)=\sum_{s\in W^\perp}|\widehat{1_A}(s)|^2\ge|\widehat{1_A}(0)|^2+|\widehat{1_A}(r)|^2>(|A|/p^n)^2+\varepsilon^2$. $\blacksquare$

:::

::: {#lem-global-energy-increment .lemma name="Global energy increment"}

Let $W\le\mathbb F_p^n$ be a subspace such that $A$ is not $\varepsilon$-uniform on more than an $\varepsilon$-fraction of the $W$-cosets. Then there is $U\le W$ with $\operatorname{codim}U-\operatorname{codim}W\le p^{\operatorname{codim}W}$ and $q_A(U)>q_A(W)+\varepsilon^3$.

:::

::: {.proof}

1. For each coset $W'$ where $A$ is not $\varepsilon$-uniform, @lem-local-energy-increment gives $r\in\mathbb F_p^n\setminus W^\perp$ such that cutting $W'$ by $r^\perp$ raises the local energy by more than $\varepsilon^2$. Let $R$ be the set of the chosen $r$, one per bad coset ($|R|\le p^{\operatorname{codim}W}$, the number of cosets), and put $U=W\cap R^\perp$.

2. By monotonicity (@lem-energy-monotone) applied on each coset, the energy rises by more than $\varepsilon^2$ on each of the $>\varepsilon$-fraction of bad cosets and does not fall on the others, so overall by more than $\varepsilon^3$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-arithmetic-regularity"}

Start with $W_0=\mathbb F_p^n$ and apply @lem-global-energy-increment while the conclusion fails. The energy lies in $[0,1]$ and rises by more than $\varepsilon^3$ per step, so there are fewer than $\varepsilon^{-3}$ steps, and $\operatorname{codim}W_{i+1}\le\operatorname{codim}W_i+p^{\operatorname{codim}W_i}$, so the final codimension is bounded by a tower of $p$'s of height $O(\varepsilon^{-3})$. $\blacksquare$

:::

::: {#rmk-arithmetic-regularity-bounds .remark name="Lower bounds and general groups"}

As for Szemerédi's lemma (Gowers), tower-type bounds are necessary (Green; Hosseini–Lovett–Moshkovitz–Shapira). Over arbitrary finite abelian groups (and $\mathbb Z$) one uses Bohr sets instead of subspaces.

:::

::: {#thm-arithmetic-decomposition .theorem name="Arithmetic regularity decomposition"}

For every sequence $\varepsilon_0\ge\varepsilon_1\ge\dots>0$ there is $M$ such that every $f:\mathbb F_p^n\to[0,1]$ can be written $f=f_{\mathrm{str}}+f_{\mathrm{psr}}+f_{\mathrm{sml}}$ with

- $f_{\mathrm{str}}=f*\mu_W$ for a subspace $W$ of codimension at most $M$ (structured);
- $\|\widehat{f_{\mathrm{psr}}}\|_\infty\le\varepsilon_{\operatorname{codim}W}$ (pseudorandom);
- $\|f_{\mathrm{sml}}\|_2\le\varepsilon_0$ (small).

:::

::: {.proof}

1. Define $k_0=0$, $k_{i+1}=\max\{k_i,\lceil\varepsilon_{k_i}^{-2}\rceil\}$. Order $\mathbb F_p^n=\{r_1,r_2,\dots\}$ with $|\widehat f(r_1)|\ge|\widehat f(r_2)|\ge\dots$. By Parseval $\sum_j|\widehat f(r_j)|^2\le1$, hence $|\widehat f(r_k)|\le k^{-1/2}$.

2. There is $m\le\lceil\varepsilon_0^{-2}\rceil$ with $\sum_{k_m<j\le k_{m+1}}|\widehat f(r_j)|^2\le\varepsilon_0^2$; otherwise adding over $m$ contradicts $\sum|\widehat f|^2\le1$.

3. Let $W=\{r_1,\dots,r_{k_m}\}^\perp$ and $f_{\mathrm{str}}=f*\mu_W$ (the large spectrum). Let $f_{\mathrm{psr}}$ have transform $\widehat f(r_j)$ for $j>k_{m+1}$, $r_j\notin W^\perp$ and zero elsewhere, and $f_{\mathrm{sml}}=f-f_{\mathrm{str}}-f_{\mathrm{psr}}$ (the middle range).

4. Checks: $\operatorname{codim}W\le k_m$ bounded in terms of the sequence; $|\widehat{f_{\mathrm{psr}}}(r_j)|\le k_{m+1}^{-1/2}\le\varepsilon_{k_m}\le\varepsilon_{\operatorname{codim}W}$; $\|f_{\mathrm{sml}}\|_2^2\le\sum_{k_m<j\le k_{m+1}}|\widehat f(r_j)|^2\le\varepsilon_0^2$ by Parseval. $\blacksquare$

:::

::: {#rmk-spectral-regularity .remark name="Spectral proof for graphs"}

The same idea proves the graph regularity lemma by splitting the adjacency matrix according to its eigenvalues $\lambda_i\le n/\sqrt i$ into a large-eigenvalue part, a small-eigenvalue part of small spectral norm and a middle part of small trace; level sets of the top eigenvectors give the partition (Tao).

:::

::: {#fig-arithmetic-regularity-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.9]
\foreach \i in {0,...,5}{\foreach \j in {0,...,3}{\draw[cell frame] (\i*0.6,\j*0.6) rectangle +(0.6,0.6);}}
\foreach \i/\j in {1/1,4/2}{\fill[hl cell] (\i*0.6,\j*0.6) rectangle +(0.6,0.6);}
\node[tick] at (1.8,-0.4) {cosets of $W$: all but one pair are $\varepsilon$-uniform};
\node[tick] at (1.8,2.8) {$\operatorname{codim}W\le M$};
\end{tikzpicture}
\end{center}
```

The cosets of $W$ tile the space; $A$ is $\varepsilon$-uniform on all but an $\varepsilon$-fraction (shaded: the exceptions).

:::
