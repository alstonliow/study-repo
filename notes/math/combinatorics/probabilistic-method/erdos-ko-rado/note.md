---
title: "The Erdős–Ko–Rado Theorem"
sources: [mit18226-1]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 1, Section 1.2, in our own wording; proofs written out in steps. -->

A family $\mathcal F$ of sets is *intersecting* if any two members meet. Without a size restriction the largest intersecting family in $2^{[n]}$ has $2^{n-1}$ members: a set and its complement cannot both belong to it, and all sets containing the element $1$ do. For $k$-uniform families the answer is subtler.

::: {#thm-erdos-ko-rado .theorem name="Erdős–Ko–Rado (1961)"}

If $n\ge2k$, every intersecting family of $k$-element subsets of $[n]$ has at most $\binom{n-1}{k-1}$ members.

:::

::: {#lem-contiguous-sets .lemma name="Intersecting arcs on a cycle"}

Place $1,\dots,n$ on a circle in some order, with $n\ge2k$, and call a $k$-set *contiguous* if it occupies $k$ consecutive positions. An intersecting family of contiguous $k$-sets has at most $k$ members.

:::

::: {.proof}

1. Let $A$ be a contiguous set in the family. A contiguous set $B\ne A$ meeting $A$ starts at one of the $k-1$ positions inside $A$ after the first, or ends at one of the $k-1$ positions inside $A$ before the last. So $2(k-1)$ other contiguous sets meet $A$.

2. They split into $k-1$ pairs: the set beginning at the $j$-th position of $A$ and the set ending just before the $j$-th position are disjoint, because $n\ge2k$ leaves them room. An intersecting family contains at most one set of each pair.

3. Hence it has at most $1+(k-1)=k$ members. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-erdos-ko-rado.*

1. Order $[n]$ around a circle uniformly at random (a uniformly random cyclic order). A fixed $k$-set is contiguous with probability $n/\binom nk$: there are $n$ blocks of $k$ consecutive positions, and the set is equally likely to occupy any of the $\binom nk$ position sets.

2. By linearity of expectation, the expected number of members of $\mathcal F$ that are contiguous is $|\mathcal F|\,n/\binom nk$.

3. By @lem-contiguous-sets the number is at most $k$ for every circular order. So $|\mathcal F|\,n/\binom nk\le k$.

4. Therefore $|\mathcal F|\le\frac kn\binom nk=\binom{n-1}{k-1}$. $\blacksquare$

:::

::: {#rmk-erdos-ko-rado-1 .remark name="Necessity of the hypothesis"}

For $n<2k$ any two $k$-sets meet by pigeonhole, so all $\binom nk$ sets form an intersecting family, which can exceed $\binom{n-1}{k-1}$. The family of all $k$-sets through a fixed element attains the bound for $n\ge2k$.

:::

::: {#fig-erdos-ko-rado-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,...,7} { \node[small vertex] (v\i) at ({90-45*\i}:1.4) {\tiny \the\numexpr\i+1\relax}; }
\foreach \i/\j in {0/1,1/2,2/3} { \draw[hl] (v\i)--(v\j); }
\foreach \i/\j in {3/4,4/5,5/6,6/7,7/0} { \draw[faint] (v\i)--(v\j); }
\end{tikzpicture}
\end{center}
```

Eight points on a circle, $k=4$. The highlighted arc is a contiguous $4$-set; $2(k-1)=6$ other contiguous sets meet it.

:::
