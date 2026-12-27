---
title: "Minimal Rotation"
sources: []
requires: [cs/strings/knuth-morris-pratt]
status: draft
---

<!-- Added 2026-12-01 for the CSES string problems, in our own wording. TODO: add a source. -->

Among all cyclic rotations of a string $s$ of length $n$, the lexicographically smallest one is its *minimal rotation*. Comparing all $n$ rotations directly takes $O(n^2)$; there are linear-time methods.

::: {#def-lyndon .definition name="Lyndon word"}

A non-empty string $w$ is a *Lyndon word* if it is strictly smaller than each of its proper suffixes. Every string has a unique factorisation $s=w_1w_2\cdots w_k$ into Lyndon words with $w_1\ge w_2\ge\dots\ge w_k$.

:::

::: {#thm-duval .theorem name="Duval's algorithm"}

The Lyndon factorisation of $s$ is computed in $O(n)$ time as follows. Set $i=0$. While $i<n$, set $j=i+1$, $k=i$ and repeat: if $j<n$ and $s_k\le s_j$, then (if $s_k<s_j$ set $k=i$, else $k=k+1$) and $j=j+1$. When the loop stops, output the factor $s[i..i+j-k)$ repeatedly, advancing $i$ by $j-k$ each time, while $i\le k$.

:::

::: {.proof}

1. Invariant: the scanned part $s[i..j)$ has the form $u^pu'$ with $u=s[i..i+j-k)$ a Lyndon word, $p\ge1$ and $u'$ a proper prefix of $u$.

2. A larger next character, $s_k<s_j$, turns the whole scanned part into one Lyndon word, so the period becomes $j+1-i$ and $k$ returns to $i$. An equal character continues the period.

3. A smaller character, $s_k>s_j$, ends the block: $u^p$ consists of $p$ factors equal to $u$, which are output, and $u'$ is rescanned from the new $i$.

4. Each rescanned part is shorter than the output length, so $j$ moves forward at most $2n$ times in total. $\square$

:::

::: {#thm-min-rotation .theorem name="Minimal rotation via Duval"}

Apply Duval's algorithm to $ss$. The minimal rotation of $s$ starts at the beginning of the last Lyndon factor that starts at a position $<n$.

:::

::: {.proof}

1. Every rotation of $s$ is a substring of $ss$ of length $n$ starting at some position in $[0,n)$.

2. The factors of $ss$ in non-increasing order are Lyndon words; the one that begins at the last start position below $n$ is the smallest suffix of $ss$ starting in that range, and a prefix of it of length $n$ is the smallest length-$n$ window.

3. The factorisation of $ss$ is computed in $O(2n)$ time. $\square$

:::

::: {#exm-min-rotation-1 .example name="Example"}

For $s=\texttt{cab}$, $ss=\texttt{cabcab}$ factors as $\texttt{c}\cdot\texttt{abc}\cdot\texttt{ab}$ (blocks non-increasing: $\texttt{c}\ge\texttt{abc}\ge\texttt{ab}$). The last factor starting before position $3$ is $\texttt{abc}$ at position $1$, so the minimal rotation is $\texttt{abc}$.

:::

::: {#rmk-min-rotation-1 .remark name="Other methods"}

Booth's algorithm uses a KMP-style failure function over $ss$ and also finds the minimal rotation in $O(n)$ time. The two-pointer method is shorter to write. It keeps two different candidate starts $i\ne j$ and a length $k$, at first $i=0$, $j=1$, $k=0$, with indices modulo $n$. While $i,j,k<n$, compare $s_{i+k}$ with $s_{j+k}$. If they are equal, add $1$ to $k$. Otherwise add $k+1$ to the start with the larger letter, add $1$ to $j$ if now $i=j$, and set $k=0$. The minimal rotation starts at $\min(i,j)$. Suffix arrays (@sec-cs-strings-suffix-arrays) give it in $O(n\log n)$.

:::
