---
title: "q-Multinomial Coefficients and Inversions of Words"
sources: [mit18212-8, mit18212-9]
requires: [math/combinatorics/q-analogues/q-binomial-coefficients]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 8-9, in our own wording; proofs written out in steps. The multiset case is an exercise in the lecture. -->

::: {#def-q-multinomial .definition name="q-multinomial coefficient"}

For $n=n_1+\dots+n_r$ with $n_i\ge0$,
$$
\binom n{n_1,\dots,n_r}_q=\frac{[n]_q!}{[n_1]_q!\cdots[n_r]_q!}.
$$
For $r=2$ this is $\binom n{n_1}_q$.

:::

::: {#def-word-inversion .definition name="Inversions of a word"}

A *word* is a permutation of the multiset $\{1^{n_1},2^{n_2},\dots,r^{n_r}\}$. An *inversion* of $w=(w_1,\dots,w_n)$ is a pair $i<j$ with $w_i>w_j$; $\operatorname{inv}(w)$ is their number.

:::

::: {#thm-q-multinomial .theorem name="Inversions of multiset permutations"}

$$
\binom n{n_1,\dots,n_r}_q=\sum_{w}q^{\operatorname{inv}(w)},
$$
summed over all words $w$ of the multiset $\{1^{n_1},\dots,r^{n_r}\}$.

:::

::: {.proof}

1. Give the values $1,\dots,n_1$ the letter $1$, the values $n_1+1,\dots,n_1+n_2$ the letter $2$, and so on. For $\sigma\in S_n$ let $w(\sigma)$ be the word of letters of $\sigma_1,\dots,\sigma_n$, and let $\sigma^{(i)}\in S_{n_i}$ be the pattern formed by the entries of $\sigma$ with letter $i$ (their relative order).

2. The map $\sigma\mapsto(w,\sigma^{(1)},\dots,\sigma^{(r)})$ is a bijection from $S_n$ onto triples of a word and one permutation for each letter: from the word and the patterns one reconstructs $\sigma$ by filling the positions of letter $i$ with the pattern $\sigma^{(i)}$ shifted to the right range of values.

3. A pair of positions $p<q$ is an inversion of $\sigma$ iff either the letters differ and $w_p>w_q$ (a larger letter means larger values), or the letters are equal and the pair is an inversion of $\sigma^{(i)}$. So $\operatorname{inv}(\sigma)=\operatorname{inv}(w)+\sum_i\operatorname{inv}(\sigma^{(i)})$.

4. Summing $q^{\operatorname{inv}}$ and using @thm-inversion-generating-function: $[n]_q!=\Bigl(\sum_wq^{\operatorname{inv}(w)}\Bigr)\prod_i[n_i]_q!$. $\blacksquare$

:::

::: {#cor-q-multinomial-properties .corollary name="Degree and symmetry"}

The $q$-multinomial coefficient is a polynomial with non-negative integer coefficients of degree $d=\sum_{a<b}n_an_b$, and its coefficients are palindromic.

:::

::: {.proof}

The maximal number of inversions is $d$ (every pair of different letters inverted), attained by the weakly decreasing word. Reversing a word replaces $\operatorname{inv}$ by $d-\operatorname{inv}$, because every pair of positions with different letters is an inversion in exactly one of the word and its reverse. $\blacksquare$

:::

::: {#exm-q-multinomial-two-letters .example name="Two letters"}

For $n_1=k,n_2=n-k$ a word in the letters $1,2$ is a lattice path (up for $1$, right for $2$) in a $k\times(n-k)$ box, and its inversions are the boxes of the diagram above the path. This is the bijection behind @thm-q-binomial-diagrams.

:::

::: {#fig-q-multinomial-coefficients-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.000,0.000) rectangle (0.600,0.600);
\node[lab] at (0.300,0.300) {$2$};
\draw[cell frame] (0.600,0.000) rectangle (1.200,0.600);
\node[lab] at (0.900,0.300) {$1$};
\draw[cell frame] (1.200,0.000) rectangle (1.800,0.600);
\node[lab] at (1.500,0.300) {$2$};
\draw[cell frame] (1.800,0.000) rectangle (2.400,0.600);
\node[lab] at (2.100,0.300) {$1$};
\draw[hl] (0.30,0.6) .. controls (0.30,1.15) and (0.90,1.15) .. (0.90,0.6);
\draw[hl] (0.30,0.6) .. controls (0.30,1.55) and (2.10,1.55) .. (2.10,0.6);
\draw[hl] (1.50,0.6) .. controls (1.50,1.15) and (2.10,1.15) .. (2.10,0.6);
\end{tikzpicture}
\end{center}
```

The word $2121$ has $3$ inversions (arcs from a $2$ to a later $1$), so it contributes $q^3$ to $\binom42_q$.

:::

::: {#prp-q-binomial-theorem .proposition name="q-binomial theorem"}

If $x,y$ are non-commuting variables with $yx=q\,xy$ ($q$ central), then
$$
(x+y)^n=\sum_{k=0}^n\binom nk_q\,x^ky^{n-k}.
$$

:::

::: {.proof}

1. Expanding gives the sum over all words in $x$ and $y$ of length $n$. Reorder a word with $k$ letters $x$ into $x^ky^{n-k}$: each time $y$ passes an $x$ to its right ($yx\to q\,xy$) the factor $q$ appears.

2. The total power of $q$ is the number of pairs $i<j$ with $y$ at position $i$ and $x$ at position $j$. Writing $1$ for $x$ and $2$ for $y$, this is the number of inversions of the word.

3. By @thm-q-multinomial the sum over words with $k$ letters $x$ is $\binom nk_q$. $\blacksquare$

:::

::: {#exm-q-binomial-theorem .example name="n = 2"}

$(x+y)^2=x^2+yx+xy+y^2=x^2+(1+q)xy+y^2$.

:::
