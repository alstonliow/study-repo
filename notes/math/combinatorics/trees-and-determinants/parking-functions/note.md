---
title: "Parking Functions"
sources: [mit18212-33]
requires: [math/combinatorics/trees-and-determinants/cayley-formula]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 33, in our own wording; proofs written out in steps. The circular argument is due to Pollak. The tree inversion polynomial (Kreweras) is only stated. -->

::: {#def-parking-function .definition name="Parking function"}

There are $n$ parking spots $1,\dots,n$ on a one-way street and $n$ cars; car $i$ prefers spot $f(i)\in[n]$. The cars arrive in the order $1,\dots,n$; car $i$ drives to spot $f(i)$ and parks in the first free spot at or after $f(i)$. If there is none, it fails. The function $f\colon[n]\to[n]$ is a *parking function* if all cars park.

:::

::: {#exm-parking .example name="n = 4"}

$f=(2,3,1,2)$ is a parking function (cars park in spots $2,3,1,4$), while $f=(2,3,3,2)$ is not: cars $1,2,3$ take spots $2,3,4$ and car $4$ finds spots $2,3,4$ occupied.

:::

::: {#fig-parking-functions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[faint] (0.3,0) -- (4.5,0);
\draw[cell frame] (0.6,0.1) rectangle (1.4,0.9); \node[lab,tick] at (1,-0.3) {1};
\draw[cell frame] (1.6,0.1) rectangle (2.4,0.9); \node[lab,tick] at (2,-0.3) {2};
\draw[cell frame] (2.6,0.1) rectangle (3.4,0.9); \node[lab,tick] at (3,-0.3) {3};
\draw[cell frame] (3.6,0.1) rectangle (4.4,0.9); \node[lab,tick] at (4,-0.3) {4};
\node[lab] at (2,0.5) {$c_1$};
\node[lab] at (3,0.5) {$c_2$};
\node[lab] at (1,0.5) {$c_3$};
\node[lab] at (4,0.5) {$c_4$};
\end{tikzpicture}
\end{center}
```

The parking function $f=(2,3,1,2)$: car $c_1$ takes spot $2$, $c_2$ spot $3$, $c_3$ spot $1$, and $c_4$, who prefers the occupied spot $2$, drives on to spot $4$.

:::

::: {#thm-parking-equivalent .theorem name="Characterizations"}

For $f\colon[n]\to[n]$ the following are equivalent:

1. $f$ is a parking function;
2. $\#\{i\mid f(i)\ge n-k+1\}\le k$ for $k=1,\dots,n$;
3. there is a permutation $w\in S_n$ with $f(i)\le w(i)$ for all $i$.

:::

::: {.proof}

1. *(1)⇒(2).* A car with $f(i)\ge n-k+1$ parks in one of the last $k$ spots, which hold at most $k$ cars.

2. *(2)⇒(1).* Suppose a car fails. When it fails, the spots from its preference to $n$ are occupied. Extend this block of occupied spots to the left as far as possible: it is $j,\dots,n$ with spot $j-1$ empty ($j\ge2$, since $n-1$ cars cannot fill all $n$ spots). Spot $j-1$ stays empty forever. Every car that parked in $j,\dots,n$ preferred a spot $\ge j$ (otherwise it would have stopped at $j-1$), and so did the failing car. That is $n-j+2$ cars with preference $\ge j=n-k+1$ for $k=n-j+1$, contradicting (2).

3. *(2)⇔(3).* Sort the values $f(i)$ increasingly as $g_1\le\dots\le g_n$. Condition (3) holds iff $g_i\le i$ for all $i$ (assign the permutation values $1,\dots,n$ in the order of the sorted $g$: if some $g_i>i$ the $n-i+1$ largest values would all need $w\ge g_i>i$, impossible as only $n-i$ values exceed $i$; conversely $g_i\le i$ gives $w$ sorted). And $g_i\le i$ for all $i$ is exactly (2) with $k=n-i+1$. $\blacksquare$

:::

::: {#thm-parking-count .theorem name="Counting parking functions (Pyke; Konheim–Weiss)"}

There are $(n+1)^{n-1}$ parking functions $[n]\to[n]$.

:::

::: {.proof}

1. Put $n+1$ spots on a circle and let the $n$ cars prefer spots in $\mathbb Z/(n+1)$: there are $(n+1)^n$ preference functions $g$. Each car parks in the first free spot clockwise from its preference, so all $n$ cars park and exactly one spot stays empty.

2. Adding $1$ to every preference (mod $n+1$) rotates the whole parking and maps the functions with empty spot $i$ bijectively to those with empty spot $i+1$. So each empty spot occurs for $(n+1)^n/(n+1)=(n+1)^{n-1}$ functions.

3. A function with spot $n+1$ empty has no car preferring $n+1$ and no car passing over $n+1$; it is exactly a parking function on the line. $\blacksquare$

:::

::: {#thm-tree-inversions .theorem name="Tree inversion polynomial (Kreweras)"}

Root the trees on $\{0,1,\dots,n\}$ at $0$ and call a pair $(i,j)$ an *inversion* of $T$ if $i<j$ and $j$ lies on the path from $0$ to $i$. Then
$$
\sum_Tx^{\operatorname{inv}(T)}=\sum_{f\text{ parking}}x^{\binom{n+1}2-f(1)-\dots-f(n)} .
$$

:::

<!-- TODO: proof (Problem Set 3, Problem 10; the lecture states it and checks it via recurrences). At x = 1 both sides are (n+1)^{n-1}. -->
