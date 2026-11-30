---
title: "Permutations and Their Notations"
sources: [mit18212-9]
requires: [math/combinatorics/foundations/selection]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lecture 9, in our own wording. -->

::: {#def-symmetric-group .definition name="Permutation, symmetric group"}

Write $[n]=\{1,2,\dots,n\}$. A *permutation* of $[n]$ is a bijection $w\colon[n]\to[n]$. The set of all permutations of $[n]$ is the *symmetric group* $S_n$, with $|S_n|=n!$; the product $uw$ is the composition $i\mapsto u(w(i))$.

:::

::: {#def-permutation-notations .definition name="Notations for permutations"}

The permutation $w$ can be written in several ways:

- *one-line notation* $(w_1,w_2,\dots,w_n)$ with $w_i=w(i)$;
- *two-line notation*, the same list below the row $1,2,\dots,n$;
- *cycle notation*: follow $i\mapsto w(i)\mapsto w(w(i))\mapsto\cdots$ until $i$ returns, and write each cycle in parentheses;
- the *permutation matrix* with a $1$ at position $(i,w(i))$ and $0$ elsewhere, which is a placement of $n$ non-attacking rooks on an $n\times n$ board.

An element $i$ with $w(i)=i$ is a *fixed point*, a cycle of length $1$.

:::

::: {#exm-permutation-notations .example name="One permutation, four notations"}

$w=(2,5,7,3,1,6,8,4)$ in one-line notation has $w(1)=2$, $w(2)=5$, $w(5)=1$, so $(1\,2\,5)$ is a cycle; similarly $3\to7\to8\to4\to3$. In cycle notation
$$
w=(1\,2\,5)(3\,7\,8\,4)(6),
$$
with the fixed point $6$. It has $3$ cycles.

:::

::: {#fig-permutations-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (n1) at (0.00,0.80) {$1$};
\node[small vertex] (n2) at (0.69,-0.40) {$2$};
\node[small vertex] (n5) at (-0.69,-0.40) {$5$};
\draw[->] (n1) -- (n2);
\draw[->] (n2) -- (n5);
\draw[->] (n5) -- (n1);
\node[small vertex] (n3) at (3.00,0.90) {$3$};
\node[small vertex] (n7) at (3.90,0.00) {$7$};
\node[small vertex] (n8) at (3.00,-0.90) {$8$};
\node[small vertex] (n4) at (2.10,-0.00) {$4$};
\draw[->] (n3) -- (n7);
\draw[->] (n7) -- (n8);
\draw[->] (n8) -- (n4);
\draw[->] (n4) -- (n3);
\node[small vertex] (n6) at (5.7,0) {$6$}; \draw[->] (n6) to[loop above] (n6);
\end{tikzpicture}
\end{center}
```

The cycles of $w=(2,5,7,3,1,6,8,4)$: an arrow $i\to w(i)$ for every $i$. The permutation is the disjoint union of the cycles $(1\,2\,5)$, $(3\,7\,8\,4)$ and the fixed point $6$.

:::

::: {#rmk-cycle-normal-form .remark name="Cycle notation is not unique"}

A cycle may be started at any of its elements and the cycles may be listed in any order. One can normalize: start each cycle at its largest element and list the cycles by increasing largest element. This normal form is used in @sec-math-combinatorics-permutations-and-statistics-cycles-and-records.

:::
