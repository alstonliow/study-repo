---
title: "Sum over Subsets DP"
sources: []
requires: [cs/dp-intervals-trees-subsets/bitmask-dp]
aliases: [cs/algorithm-design/sos-dp]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-01 for the CSES bitwise problems, in our own wording. TODO: add a source. -->

Given values $a_S$ for all subsets $S\subseteq\{0,\dots,n-1\}$ (stored as bitmasks), we often need for every $S$ the sum of the values of its subsets. Summing directly takes $O(3^n)$ time; the following takes $O(n2^n)$.

::: {#def-sos-zeta .definition name="Zeta and Möbius transforms"}

The *zeta transform* of $a$ is
$$\hat a(S)=\sum_{T\subseteq S}a(T).$$
The *Möbius transform* is the inverse transformation, obtained by replacing $\hat a$ with $a$ and recovering the original values.

:::

::: {#thm-sos-zeta .theorem name="Computing the zeta transform"}

Let $g_0=a$ and for $b=0,\dots,n-1$ define
$$g_{b+1}(S)=\begin{cases}g_b(S)+g_b(S\setminus\{b\}) & b\in S,\\ g_b(S) & b\notin S.\end{cases}$$
Then $g_n=\hat a$, and the computation takes $O(n2^n)$ time.

:::

::: {.proof}

1. Claim: $g_b(S)$ is the sum of $a(T)$ over all $T\subseteq S$ that agree with $S$ on the bits $b,\dots,n-1$ (they may differ only in bits $0,\dots,b-1$).

2. For $b=0$ the only such $T$ is $S$ itself. For the step, if $b\notin S$ then $T$ must also lack $b$, so nothing changes. If $b\in S$, the sets $T$ counted by $g_{b+1}(S)$ either contain $b$ (counted by $g_b(S)$) or lack it (counted by $g_b(S\setminus\{b\})$), and these are disjoint.

3. For $b=n$ the condition is empty, so $g_n(S)=\hat a(S)$. There are $n$ rounds over $2^n$ masks. $\square$

:::

::: {#thm-sos-mobius .theorem name="Inverse"}

Running the same loops with subtraction, $g_{b+1}(S)=g_b(S)-g_b(S\setminus\{b\})$ for $b\in S$, recovers $a$ from $\hat a$. For supersets, apply the step to the masks without $b$ and add to those containing $b$ the other way round.

:::

::: {.proof}

1. Each round is an invertible linear map: it adds the entry of $S\setminus\{b\}$ to the entry of $S$ for all $S\ni b$ and leaves the others. Those entries are not changed in the same round, so subtracting them undoes it.

2. The inverse of the composition is the composition of the inverses in reverse order; since the rounds for different bits commute, the order does not matter. $\square$

:::

::: {#exm-sos-1 .example name="Counting subsets"}

To count, for each mask $S$, the number of array elements that are submasks of $S$, set $a(x)$ to the number of occurrences of $x$ and apply the zeta transform. Counting elements $x$ with $x\,\&\,y=0$ for a given $y$ is the same as counting the submasks of the complement of $y$.

:::

```{=latex}
\begin{algorithm}
\caption{Zeta and Möbius transforms}
\begin{algorithmic}
\INPUT $n$, $a(S)$ and a sign $\sigma$
\OUTPUT $g$: zeta ($+1$), Möbius ($-1$)
\STATE $g\gets a$
\FOR{$b=0$ to $n-1$}
    \FOR{each mask $S$ with bit $b$ set}
        \STATE $g(S)\gets g(S)+\sigma\,g(S\setminus\{b\})$
    \ENDFOR
\ENDFOR
\RETURN $g$
\end{algorithmic}
\end{algorithm}
```

::: {#fig-sos-dp-1 .animation}
The eight masks of three bits for @exm-sos-2: the zeta transform in three rounds (bit 0, 1, 2), then the Möbius transform in three rounds that gives the counts back.
:::

The transform turns OR-convolution into pointwise multiplication: for the OR-convolution $c(S)=\sum_{T\cup U=S}a(T)b(U)$ one has $\hat c=\hat a\cdot\hat b$ pointwise, so $c$ is found by two zeta transforms, a product, and a Möbius transform. Counting subsets of an array with a given AND uses the superset sum and inclusion-exclusion.
