---
title: "Sign-Reversing Involutions"
sources: [stanley-ec1-2.6]
requires: [math/combinatorics/foundations/inclusion-exclusion, math/combinatorics/foundations/combinations]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 2.6, in our own wording; proofs written out in steps. -->

::: {#def-signed-set .definition name="Signed weighted set"}

A *signed weighted set* is a finite set $S$ with a sign $\operatorname{sgn}(s)\in\{+1,-1\}$ and a weight $w(s)$ (in a commutative ring) for each $s\in S$. Its *signed weight* is $\sum_{s\in S}\operatorname{sgn}(s)\,w(s)$.

:::

::: {#thm-sign-reversing-involution .theorem name="The involution principle"}

Let $\iota:S\to S$ be an involution ($\iota\circ\iota=\mathrm{id}$) such that every $s$ with $\iota(s)\ne s$ satisfies $w(\iota(s))=w(s)$ and $\operatorname{sgn}(\iota(s))=-\operatorname{sgn}(s)$. Then
$$
\sum_{s\in S}\operatorname{sgn}(s)\,w(s)=\sum_{\substack{s\in S\\ \iota(s)=s}}\operatorname{sgn}(s)\,w(s).
$$

:::

::: {.proof}

1. The non-fixed points of $\iota$ split into two-element orbits $\{s,\iota(s)\}$.

2. In each such orbit the two elements have the same weight and opposite signs, so their contributions cancel.

3. Only the fixed points remain. $\blacksquare$

:::

::: {#exm-involution-binomial .example name="Alternating sum of binomial coefficients"}

Let $n\ge1$ and let $S$ be the set of subsets of $[n]$, with $\operatorname{sgn}(A)=(-1)^{\#A}$ and weight $1$. Define $\iota(A)=A\triangle\{1\}$, which adds $1$ to $A$ if $1\notin A$ and removes it otherwise. It is an involution without fixed points that changes the size by $1$, hence the sign. By @thm-sign-reversing-involution, $\sum_{k}(-1)^k\binom nk=0$.

:::

::: {#fig-sign-reversing-involutions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=1.2cm]
  \foreach \s/\x/\y in {{\varnothing}/0/0, {1}/0/1, {2}/1/0, {12}/1/1, {3}/2/0, {13}/2/1, {23}/3/0, {123}/3/1} {
    \node[box] (n\x\y) at (\x,\y) {$\s$};
  }
  \foreach \x in {0,1,2,3} { \draw[hl] (n\x0) -- (n\x1); }
  \node[lbl, anchor=west] at (3.7,0.5) {toggle $1$};
\end{tikzpicture}
\end{center}
```

The subsets of $\{1,2,3\}$ with $A\leftrightarrow A\triangle\{1\}$ drawn as vertical edges. Every subset is paired with a subset of the opposite parity, so the signed count is $0$

:::

::: {#exm-involution-inclusion-exclusion .example name="Inclusion-exclusion"}

Let $A_1,\dots,A_m\subseteq\Omega$ be finite sets. We prove that the number of $x\in\Omega$ lying in no $A_i$ is $\sum_{T\subseteq[m]}(-1)^{\#T}\bigl|\bigcap_{i\in T}A_i\bigr|$ (@thm-inclusion-exclusion), where the empty intersection is $\Omega$.

1. Let $S$ be the set of pairs $(x,T)$ with $T\subseteq[m]$ and $x\in\bigcap_{i\in T}A_i$, with sign $(-1)^{\#T}$ and weight $1$. Its signed weight is the right-hand side.

2. For $(x,T)$ let $i$ be the smallest index with $x\in A_i$, if there is one. Put $\iota(x,T)=(x,T\triangle\{i\})$. This is again in $S$ (adding $i$ keeps $x$ in the intersection, removing $i$ does so as well), the smallest such index is unchanged, so $\iota$ is an involution that changes the sign.

3. The fixed points are the pairs where no $i$ exists, that is $x\notin A_1\cup\dots\cup A_m$, with $T=\varnothing$. They all have sign $+1$, and there are as many as elements of $\Omega$ outside all $A_i$. $\blacksquare$

:::

::: {#rmk-sign-reversing-involutions-1 .remark name="Why this is useful"}

The principle replaces an algebraic cancellation by an explicit bijection on the terms, and it leaves behind exactly the set of "unpaired" objects. The same idea cancels the terms in Euler's pentagonal number theorem (@thm-pentagonal) and in the Lindström–Gessel–Viennot lemma (@thm-lgv), where the unpaired objects are the non-intersecting path systems.

:::
