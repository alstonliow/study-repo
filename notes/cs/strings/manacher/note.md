---
title: "Manacher's Algorithm"
sources: []
requires: [cs/data-structures/amortized-analysis]
aliases: [cs/algorithm-topics/manacher]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-26 for the CSES string problems, in our own wording. TODO: add a source. -->

A string has up to $\Theta(n^2)$ palindromic substrings, but all of them can be described by $2n-1$ numbers computed in $O(n)$ time.

::: {#def-palindromic-radius .definition name="Palindromic radii"}

For a string $s_0\dots s_{n-1}$ let $d_1(i)$ be the largest $r\ge1$ such that $s_{i-r+1..i+r-1}$ is a palindrome (odd length $2r-1$, centre $i$), and $d_2(i)$ the largest $r\ge0$ such that $s_{i-r..i+r-1}$ is a palindrome (even length $2r$, centre between $i-1$ and $i$).

:::

::: {#thm-manacher .theorem name="Manacher's algorithm"}

All $d_1(i)$ and $d_2(i)$ can be computed in $O(n)$ time, by one pass for each. A pass keeps the palindrome $[l,r]$ found so far whose right end $r$ is largest. For $i\le r$ it starts from the value at the mirror centre in $[l,r]$, cut off at $r-i+1$. Then it extends by comparing characters.

:::

```{=latex}
\begin{algorithm}
\caption{Manacher: both arrays of radii}
\begin{algorithmic}
\INPUT A string $s_0\dots s_{n-1}$
\STATE $l\gets0$; $r\gets-1$ \COMMENT{odd lengths}
\FOR{$i=0$ \TO $n-1$}
    \STATE $k\gets1$
    \IF{$i\le r$}
        \STATE $k\gets\min\{d_1(l+r-i),\,r-i+1\}$
    \ENDIF
    \WHILE{$i-k\ge0$, $i+k<n$ and $s_{i-k}=s_{i+k}$}
        \STATE $k\gets k+1$
    \ENDWHILE
    \STATE $d_1(i)\gets k$
    \IF{$i+k-1>r$}
        \STATE $l\gets i-k+1$; $r\gets i+k-1$
    \ENDIF
\ENDFOR
\STATE $l\gets0$; $r\gets-1$ \COMMENT{even lengths}
\FOR{$i=0$ \TO $n-1$}
    \STATE $k\gets0$
    \IF{$i\le r$}
        \STATE $k\gets\min\{d_2(l+r-i+1),\,r-i+1\}$
    \ENDIF
    \WHILE{$i-k\ge1$, $i+k<n$ and $s_{i-k-1}=s_{i+k}$}
        \STATE $k\gets k+1$
    \ENDWHILE
    \STATE $d_2(i)\gets k$
    \IF{$i+k-1>r$}
        \STATE $l\gets i-k$; $r\gets i+k-1$
    \ENDIF
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {.proof}

1. *The start is valid.* Let $i\le r$. Reflection $x\mapsto l+r-x$ keeps the letters inside $[l,r]$. It sends the odd centre $i$ to $l+r-i$. It sends the even centre between $i-1$ and $i$ to the centre between $l+r-i$ and $l+r-i+1$. So the radius at the mirror centre also holds at $i$, as far as it stays inside $[l,r]$.

2. *The result is exact.* The loop stops at the first mismatch or at the end of the string.

3. *Time.* If the mirror radius is smaller than $r-i+1$, its palindrome ends inside $[l,r]$, so the loop fails at once. Otherwise every successful comparison moves the right end past $r$. Hence each pass has at most $n$ successful and $n$ failing comparisons.

:::

::: {#exm-manacher-1 .example name="abacaba"}

For $s=\text{abacaba}$ the odd radii are $d_1=(1,2,1,4,1,2,1)$, so the longest palindrome is the whole string, centred at index $3$ with length $2\cdot4-1=7$. The number of palindromic substrings is $\sum d_1(i)+\sum d_2(i)=12+0=12$.

:::

::: {#fig-manacher-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \c [count=\i from 0] in {a,b,a,c,a,b,a} {
  \draw[cell frame] (0.7*\i,0) rectangle +(0.7,0.7); \node[lab] at (0.7*\i+0.35,0.35) {\c};
  \node[lab,tick] at (0.7*\i+0.35,-0.4) {\i};
}
\draw[hl cell] (2.1,0) rectangle +(0.7,0.7);
\draw[<->,hl] (0,1.0) -- (4.9,1.0);
\node[lab,tick] at (2.45,1.4) {radius $d_1(3)=4$};
\end{tikzpicture}
\end{center}
```

@exm-manacher-1: the centre $3$ of abacaba and the palindrome of radius $4$ around it.

:::

The longest palindromic substring has length $\max_i\max\{2d_1(i)-1,\;2d_2(i)\}$. The radii also tell in $O(1)$ time whether $s_l\dots s_r$, of length $L=r-l+1$, is a palindrome:

- for odd $L$, test $d_1\bigl((l+r)/2\bigr)\ge(L+1)/2$;
- for even $L$, test $d_2\bigl((l+r+1)/2\bigr)\ge L/2$.
