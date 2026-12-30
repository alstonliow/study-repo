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
The *Möbius transform* is its inverse: it recovers $a$ from $\hat a$.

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

Running the same loops with subtraction, $g_{b+1}(S)=g_b(S)-g_b(S\setminus\{b\})$ for $b\in S$, recovers $a$ from $\hat a$.

:::

::: {.proof}

1. Each round is an invertible linear map: it adds the entry of $S\setminus\{b\}$ to the entry of $S$ for all $S\ni b$ and leaves the others. Those entries are not changed in the same round, so subtracting them undoes it.

2. The inverse of the composition is the composition of the inverses in reverse order; since the rounds for different bits commute, the order does not matter. $\square$

:::

::: {#exm-sos-1 .example name="Counting subsets"}

To count, for each mask $S$, the number of array elements that are submasks of $S$, set $a(x)$ to the number of occurrences of $x$ and apply the zeta transform. @exm-sos-2 runs this on six numbers.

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

Sums over *supersets*, $h(S)=\sum_{T\supseteq S}a(T)$, use the same rounds in the other direction: for every $S$ without bit $b$, set $g(S)\gets g(S)+g(S\cup\{b\})$. Subtraction inverts them. This is correct because complementing the masks turns supersets into subsets.

The zeta rounds need no subtraction, so $+$ may be replaced by any associative and commutative operation. Each submask is still met exactly once, since the two parts in step 2 of the proof of @thm-sos-zeta are disjoint. With $\max$, each $S$ gets the largest value on its submasks (or supersets). The state may also be a short summary that can be merged, such as the two largest values. The inverse does not carry over: a maximum cannot be undone.

The transform also turns the *OR-convolution*
$$c(S)=\sum_{T\cup U=S}a(T)b(U)$$
into a pointwise product, $\hat c=\hat a\cdot\hat b$. Indeed, $\hat a(S)\,\hat b(S)$ is the sum of $a(T)b(U)$ over $T\subseteq S$ and $U\subseteq S$. These are all pairs with $T\cup U\subseteq S$, so the sum is $\hat c(S)$. Hence $c$ costs two zeta transforms, a product and a Möbius transform.
