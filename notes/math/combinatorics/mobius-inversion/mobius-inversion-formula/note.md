---
title: "The Möbius Function and Möbius Inversion"
sources: [stanley-ec1-3.7, stanley-ec1-3.8]
requires: [math/combinatorics/mobius-inversion/incidence-algebra, math/combinatorics/foundations/inclusion-exclusion]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Sections 3.7-3.8, in our own wording; proofs written out in steps. -->

::: {#def-mobius-function .definition name="Möbius function"}

The *Möbius function* $\mu$ of a locally finite poset $P$ is the inverse of $\zeta$ in the incidence algebra (@thm-invertible-incidence). Concretely,
$$
\mu(s,s)=1,\qquad \mu(s,u)=-\sum_{s\le t<u}\mu(s,t)\quad(s<u).
$$
It depends only on the interval $[s,u]$.

:::

::: {#thm-mobius-inversion .theorem name="Möbius inversion"}

Let $P$ be a locally finite poset in which every principal order ideal $\{s:s\le t\}$ is finite, and let $f,g:P\to\mathbb{R}$. Then
$$
g(t)=\sum_{s\le t}f(s)\ \ \forall t\iff f(t)=\sum_{s\le t}g(s)\,\mu(s,t)\ \ \forall t.
$$
Dually, if every filter $\{s:s\ge t\}$ is finite, then $g(t)=\sum_{s\ge t}f(s)\ \forall t$ iff $f(t)=\sum_{s\ge t}\mu(t,s)\,g(s)\ \forall t$.

:::

::: {.proof}

1. Regard $f,g$ as row vectors indexed by $P$ (finitely many non-zero entries of each sum). The left-hand condition says $g=f\zeta$, that is $g(t)=\sum_sf(s)\zeta(s,t)$.

2. Multiply on the right by $\mu=\zeta^{-1}$: $g\mu=f\zeta\mu=f$, which is the right-hand condition. Multiplying by $\zeta$ gives the converse.

3. The dual statement is the same computation with column vectors, $g=\zeta f$ and $f=\mu g$. $\blacksquare$

:::

::: {#prp-mobius-product .proposition name="Möbius function of a product"}

For posets $P,Q$ and the product $P\times Q$,
$$
\mu_{P\times Q}\bigl((s,s'),(t,t')\bigr)=\mu_P(s,t)\,\mu_Q(s',t').
$$

:::

::: {.proof}

1. By definition of the product order, $\zeta_{P\times Q}\bigl((s,s'),(t,t')\bigr)=\zeta_P(s,t)\zeta_Q(s',t')$.

2. The proposed $\mu_P\mu_Q$ then satisfies the convolution identity, because the sum over $(u,u')\in[(s,s'),(t,t')]$ factors into the product of a sum over $[s,t]$ and a sum over $[s',t']$, and the product of two sums that equal $\delta$ is $\delta\cdot\delta$.

3. By uniqueness of inverses, it is the Möbius function. $\blacksquare$

:::

::: {#cor-mobius-boolean .corollary name="Boolean lattice and inclusion-exclusion"}

In the Boolean lattice $B_n$ (a product of $n$ two-element chains, @prp-boolean-product), $\mu(S,T)=(-1)^{\#T-\#S}$ for $S\subseteq T$. Möbius inversion on $B_n$ gives the inclusion-exclusion formula: if $g(T)=\sum_{S\subseteq T}f(S)$ for all $T$, then $f(T)=\sum_{S\subseteq T}(-1)^{\#T-\#S}g(S)$ (compare @thm-inclusion-exclusion).

:::

::: {.proof}

1. On a $2$-chain $0<1$, $\mu(0,0)=\mu(1,1)=1$ and $\mu(0,1)=-1$.

2. @prp-mobius-product gives $\mu(S,T)=\prod_i\mu_{\{0<1\}}(\chi_S(i),\chi_T(i))=(-1)^{\#T-\#S}$. $\blacksquare$

:::

::: {#prp-hall-chains .proposition name="Hall's chain formula"}

For $s<t$,
$$
\mu(s,t)=\sum_{k\ge1}(-1)^kc_k(s,t),
$$
where $c_k(s,t)$ is the number of chains $s=t_0<t_1<\dots<t_k=t$ (and $\mu(s,s)=1$).

:::

::: {.proof}

1. Write $\zeta=\delta+\eta$ with $\eta=\zeta-\delta$. Then $\eta^k(s,t)=c_k(s,t)$ by @prp-zeta-powers, and $\eta^k=0$ on an interval of length less than $k$ chains.

2. On a finite interval the geometric series gives $\mu=(\delta+\eta)^{-1}=\sum_{k\ge0}(-1)^k\eta^k$.

3. Evaluating at $(s,t)$ with $s<t$, the term $k=0$ vanishes. $\blacksquare$

:::

::: {#exm-mobius-divisors .example name="Divisors of $12$"}

Order the divisors of $12$ by divisibility. This poset is the product of a chain with $3$ elements ($2^0,2^1,2^2$) and a chain with $2$ elements ($3^0,3^1$). On a chain $a_0<a_1<a_2$ one finds $\mu(a_i,a_i)=1$, $\mu(a_i,a_{i+1})=-1$ and all other values $0$. By @prp-mobius-product, $\mu(1,d)$ is $0$ if a square divides $d$, and $(-1)^r$ if $d$ is a product of $r$ distinct primes. This is the classical number-theoretic Möbius function, and Möbius inversion on the divisor poset gives the classical inversion formula.

:::

::: {#fig-mobius-inversion-formula-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.3cm,y=1.1cm]
  \foreach \n/\x/\y/\m in {1/0/0/1, 2/-1/1/{-1}, 3/1/1/{-1}, 4/-2/2/0, 6/0/2/1, 12/-1/3/0} {
    \node[box] (d\n) at (\x,\y) {\n};
    \node[lbl, accent] at (\x+0.65,\y) {\m};
  }
  \draw (d1)--(d2)--(d4)--(d12)--(d6)--(d2);
  \draw (d1)--(d3)--(d6);
\end{tikzpicture}
\end{center}
```

The divisors of $12$ ordered by divisibility. The number beside each divisor $d$ is $\mu(1,d)$

:::
