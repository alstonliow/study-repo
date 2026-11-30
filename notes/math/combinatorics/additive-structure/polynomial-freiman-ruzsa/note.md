---
title: "The Polynomial Freiman–Ruzsa Conjecture"
sources: [mit18225-7.12]
requires: [math/combinatorics/additive-structure/freiman-bounded-exponent, math/combinatorics/additive-structure/freiman-theorem-proof]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.12, in our own wording. The conjectures are stated without proof (open); the equivalence of the first two is proved. The note was written from the lecture text of Fall 2023 as it stood; later developments are not reflected. -->

::: {#exm-pfr-motivation .example name="Why one subspace is not enough"}

In $\mathbb F_2^{m+n}$ let $A=\{e_1,\dots,e_n\}\times\mathbb F_2^m$. Then $K=|A+A|/|A|\sim n/2$ and $A$ is not contained in a subspace of size $O(K)|A|$ (the optimal constant is $f(K)=\Theta(2^{2K}/K)$), but $A$ is covered by the $n$ translates $\{e_i\}\times\mathbb F_2^m$ of a subspace of size $|A|/n$.

:::

::: {#cnj-pfr-f2 .conjecture name="Polynomial Freiman–Ruzsa in $\mathbb F_2^n$"}

If $A\subseteq\mathbb F_2^n$ has $|A+A|\le K|A|$ then there is a subspace $V$ with $|V|\le|A|$ such that $A$ is covered by $K^{O(1)}$ cosets of $V$. Sanders proved the quasipolynomial bound $\exp((\log K)^{O(1)})$ cosets.

:::

::: {#cnj-pfr-f2-dense .conjecture name="Equivalent form: one dense affine subspace"}

If $|A+A|\le K|A|$ then there is an affine subspace $V$ with $|V|\le|A|$ and $|V\cap A|\ge K^{-O(1)}|A|$.

:::

::: {#prp-pfr-equivalence .proposition name="The two forms are equivalent"}

@cnj-pfr-f2 and @cnj-pfr-f2-dense are equivalent.

:::

::: {.proof}

1. The first implies the second by pigeonhole: some coset of $V$ contains at least a $K^{-O(1)}$ fraction of $A$.

2. Conversely let $V$ be as in the second form and $B=V\cap A$. Then $|A+B|\le|A+A|\le K|A|\le K^{O(1)}|B|$, so the covering lemma gives $T\subseteq A$ with $|T|\le K^{O(1)}$ and $A\subseteq T+B-B$. Since $B-B$ lies in the direction space $V_0$ of $V$, a subspace with $|V_0|=|V|\le|A|$, the sets $t+V_0$ cover $A$. $\blacksquare$

:::

::: {#cnj-pfr-additive-functions .conjecture name="Equivalent form: nearly linear maps"}

If $f:\mathbb F_2^n\to\mathbb F_2^n$ has $|\{f(x+y)-f(x)-f(y)\}|\le K$ then there is a linear $g$ with $|\{f(x)-g(x)\}|\le K^{O(1)}$. (A bound $2^K$ is straightforward.)

:::

::: {#cnj-pfr-u3-inverse .conjecture name="Equivalent form: $U^3$ inverse theorem with polynomial bounds"}

If $\|f\|_\infty\le1$ and $\|f\|_{U^3}\ge1/K$ for $f:\mathbb F_2^n\to\mathbb C$, then there is a quadratic polynomial $q$ over $\mathbb F_2$ with $|\mathbb E_xf(x)(-1)^{q(x)}|\ge K^{-O(1)}$. Here $\|f\|_{U^3}^8=\mathbb E_{x,y_1,y_2,y_3}\prod_{S\subseteq\{1,2,3\}}\mathcal C^{|S|}f\bigl(x+\sum_{i\in S}y_i\bigr)$ ($\mathcal C$ is complex conjugation), the norm that controls $4$-APs. Phases $(-1)^{q(x)}$ have $\|\cdot\|_{U^3}=1$.

:::

::: {#rmk-pfr-equivalence .remark name="Quantitative equivalence"}

The four forms are equivalent up to polynomial changes of the bounds (Green–Tao; Lovett).

:::

::: {#def-convex-progression .definition name="Convex progression"}

A *centered convex progression* in an abelian group $\Gamma$ is an affine map $\phi:\mathbb Z^d\cap B\to\Gamma$ with $B$ a centrally symmetric convex body, of dimension $d$ and volume $|\mathbb Z^d\cap B|$. A *centered convex coset progression* is $P+H$ with $P$ such a progression and $H$ a subgroup, of volume $|H|\operatorname{vol}P$.

:::

::: {#cnj-pfr-integers .conjecture name="PFR in $\mathbb Z$ and in general abelian groups"}

If $A$ is a finite subset of an abelian group with $|A+A|\le K|A|$ then $A$ can be covered by $K^{O(1)}$ translates of a centered convex coset progression of dimension $O(\log K)$ and volume at most $|A|$. GAPs do not suffice (Lovett–Regev). Sanders' bound: $\exp((\log K)^{O(1)})$ translates and dimension $(\log K)^{O(1)}$.

:::

::: {#fig-polynomial-freiman-ruzsa-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,3}{\draw[regionA] (\i*1.5,0) rectangle +(1.2,0.8); \node[tick] at (\i*1.5+0.6,0.4) {$e_{\the\numexpr\i+1\relax}+V$};}
\node[tick] at (3,-0.5) {$A$ is covered by few cosets of a subspace $V$, not by one subspace};
\end{tikzpicture}
\end{center}
```

The example $A=\{e_1,\dots,e_n\}\times\mathbb F_2^m$: $n$ translates of one subspace of size $|A|/n$.

:::
