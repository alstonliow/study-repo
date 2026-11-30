---
title: "The LYM Inequality"
sources: [mit18226-1]
requires: [math/combinatorics/probabilistic-method/first-moment-method, math/combinatorics/posets-and-lattices/ranked-posets-and-sperner]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1, Section 1.2 (Sperner), in our own wording; proofs written out in steps. -->
<!-- Sperner's theorem itself is already in math/combinatorics/posets-and-lattices/ranked-posets-and-sperner (thm-sperner, via a symmetric chain decomposition); this note adds the random-chain proof of the stronger LYM form. -->

A family $\mathcal F$ of subsets of $[n]$ is an *antichain* if no member contains another. The family of all $k$-subsets is an antichain of size $\binom nk$. The Sperner bound (@thm-sperner) says no antichain is larger than $\binom n{\lfloor n/2\rfloor}$; a random maximal chain proves a stronger inequality.

::: {#thm-lym-inequality .theorem name="LYM inequality (Yamamoto, Meshalkin, Lubell, Bollobás)"}

If $\mathcal F$ is an antichain of subsets of $[n]$, then
$$
\sum_{A\in\mathcal F}\binom n{|A|}^{-1}\le1.
$$

:::

::: {.proof}

1. Choose a permutation $\sigma$ of $[n]$ uniformly at random and form the maximal chain
$$
\emptyset\subset\{\sigma(1)\}\subset\{\sigma(1),\sigma(2)\}\subset\dots\subset[n].
$$

2. For $A\subseteq[n]$ let $E_A$ be the event that $A$ occurs in this chain. This happens exactly when the elements of $A$ occupy the first $|A|$ positions of $\sigma$, which holds for $|A|!\,(n-|A|)!$ permutations. Hence $\Pr(E_A)=\binom n{|A|}^{-1}$.

3. If $A\ne B$ lie in the antichain $\mathcal F$, then $E_A$ and $E_B$ cannot both occur, since the members of a chain are comparable. So the events $E_A$, $A\in\mathcal F$, are disjoint.

4. Therefore $\sum_{A\in\mathcal F}\Pr(E_A)\le1$. $\blacksquare$

:::

::: {#cor-sperner-from-lym .corollary name="Sperner's theorem from LYM"}

Every antichain in $2^{[n]}$ has at most $\binom n{\lfloor n/2\rfloor}$ members.

:::

::: {.proof}

Since $\binom n{|A|}\le\binom n{\lfloor n/2\rfloor}$ for every $A$, the LYM inequality gives $|\mathcal F|\binom n{\lfloor n/2\rfloor}^{-1}\le1$. $\blacksquare$

:::

::: {#rmk-lym-inequality-1 .remark name="Equality"}

Equality in the LYM inequality holds exactly for the families $\binom{[n]}k$ of all sets of one size; the argument shows that equality needs every maximal chain to meet $\mathcal F$. LYM is a special case of Bollobás' two families theorem (see the next note).

:::

::: {#fig-lym-inequality-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (s0) at (0,0) {\tiny $\emptyset$};
\node[small vertex] (s1) at (-1.6,1.2) {\tiny $1$};
\node[small vertex] (s2) at (0,1.2) {\tiny $2$};
\node[small vertex] (s3) at (1.6,1.2) {\tiny $3$};
\node[small vertex] (s12) at (-1.6,2.4) {\tiny $12$};
\node[small vertex] (s13) at (0,2.4) {\tiny $13$};
\node[small vertex] (s23) at (1.6,2.4) {\tiny $23$};
\node[small vertex] (s123) at (0,3.6) {\tiny $123$};
\draw[faint] (s0)--(s1); \draw[hl] (s0)--(s2); \draw[faint] (s0)--(s3);
\draw[faint] (s1)--(s12); \draw[faint] (s1)--(s13); \draw[hl] (s2)--(s12); \draw[faint] (s2)--(s23);
\draw[faint] (s3)--(s13); \draw[faint] (s3)--(s23);
\draw[hl] (s12)--(s123); \draw[faint] (s13)--(s123); \draw[faint] (s23)--(s123);
\end{tikzpicture}
\end{center}
```

The chain $\emptyset\subset2\subset12\subset123$ of the permutation $\sigma=(2,1,3)$ in $2^{[3]}$. An antichain meets each such chain in at most one set.

:::
