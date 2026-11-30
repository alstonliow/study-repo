---
title: "The Lopsided Local Lemma, Derangements and Latin Transversals"
sources: [mit18226-6]
requires: [math/combinatorics/local-lemma-and-correlation/lovasz-local-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 6, Section 6.5, in our own wording; proofs written out in steps. -->

In the proof of @thm-lll-general independence was used only to bound $\Pr(A_i\cap\bigcap_{j\in S_2}\overline{A_j})$ by $\Pr(A_i)$. An inequality in place of an equality suffices, so avoiding some bad events may even make avoiding others easier.

::: {#thm-lopsided-lll .theorem name="Lopsided local lemma (Erdős–Spencer 1991)"}

Let $A_1,\dots,A_n$ be events and $N(i)\subseteq[n]$ sets such that
$$
\Pr\Bigl(A_i\ \Big|\ \bigcap_{j\in S}\overline{A_j}\Bigr)\le\Pr(A_i)\qquad\text{for all }i\text{ and }S\subseteq[n]\setminus(N(i)\cup\{i\}).
$$
If $x_1,\dots,x_n\in[0,1)$ satisfy $\Pr(A_i)\le x_i\prod_{j\in N(i)}(1-x_j)$ for all $i$, then $\Pr(\bigcap_i\overline{A_i})\ge\prod_i(1-x_i)>0$. In particular if $|N(i)|\le d$, $\Pr(A_i)\le p$ and $ep(d+1)\le1$, then with positive probability no $A_i$ occurs.

:::

::: {.proof}

Repeat the proof of @thm-lll-general. Step 3 now uses $\Pr(A_i\mid\bigcap_{S_2}\overline{A_j})\le\Pr(A_i)$ with $S_2\subseteq[n]\setminus(N(i)\cup\{i\})$, which is the hypothesis. $\blacksquare$

:::

::: {#rmk-lopsided-lll-1 .remark name="Negative dependency graphs"}

The graph with neighbourhoods $N(i)$ is a *negative dependency graph*. As for ordinary dependency graphs, it must not be built by checking pairs of events only.

:::

::: {#def-random-injection .definition name="Random injection model"}

Let $X,Y$ be finite sets with $|X|\le|Y|$ and let $f:X\to Y$ be a uniformly random injection, viewed as a complete matching $M$ from $X$ to $Y$ in $K_{X,Y}$. For a (partial) matching $F$ in $K_{X,Y}$ let $A_F$ be the event $F\subseteq M$. For matchings $F_1,\dots,F_n$ the *canonical* graph joins $A_{F_i}$ and $A_{F_j}$ when $F_i,F_j$ are not vertex-disjoint.

:::

::: {#thm-random-injection-negative .theorem name="Canonical negative dependency (Lu–Székely)"}

In @def-random-injection, if the matching $F_0$ is vertex-disjoint from $F_1\cup\dots\cup F_k$, then
$$
\Pr\bigl(A_{F_0}\mid\overline{A_{F_1}},\dots,\overline{A_{F_k}}\bigr)\le\Pr(A_{F_0}).
$$

:::

::: {.proof}

1. Let $X_0\subseteq X$ and $Y_0\subseteq Y$ be the endpoints of $F_0$. For a matching $T$ let $\mathcal M_T$ be the set of complete matchings containing $T$ and none of $F_1,\dots,F_k$.

2. The left side is $|\mathcal M_{F_0}|/|\mathcal M_\emptyset|=|\mathcal M_{F_0}|/\sum_{T:X_0\hookrightarrow Y}|\mathcal M_T|$ and the right side is $1/\#\{T:X_0\hookrightarrow Y\}$. So it suffices to show $|\mathcal M_{F_0}|\le|\mathcal M_T|$ for every injection $T:X_0\hookrightarrow Y$.

3. Let $Y_1$ be the image of $T$, so $|Y_0|=|Y_1|$. Choose a permutation $\sigma$ of $Y$ that fixes every element outside $Y_0\cup Y_1$, maps $Y_0$ onto $Y_1$, and sends each $F_0$-edge $(x,y)$ to the $T$-edge $(x,\sigma(y))$. Applying $\sigma$ to the $Y$-endpoints maps complete matchings to complete matchings, and those containing $F_0$ to those containing $T$.

4. Let $M\in\mathcal M_{F_0}$ and let $(a,b)$ be an edge of some $F_i$, $i\ge1$. By hypothesis $a\notin X_0$ and $b\notin Y_0$. The matching $\sigma(M)$ contains $(a,b)$ iff $M$ contains $(a,\sigma^{-1}(b))$. If $b\notin Y_0\cup Y_1$ then $\sigma^{-1}(b)=b$, and $(a,b)\notin M$. If $b\in Y_1$ then $\sigma^{-1}(b)\in Y_0$, but every vertex of $Y_0$ is matched in $M$ to a vertex of $X_0\not\ni a$, so $(a,\sigma^{-1}(b))\notin M$. Hence $\sigma(M)$ avoids all $F_i$, so $\sigma$ injects $\mathcal M_{F_0}$ into $\mathcal M_T$. $\blacksquare$

:::

::: {#cor-derangement-lower-bound .corollary name="Derangement probability"}

A uniformly random permutation of $[n]$ has no fixed point with probability at least $(1-1/n)^n$.

:::

::: {.proof}

1. Take $X=Y=[n]$, $f$ a uniform permutation, and $F_i=\{(i,i)\}$. Let $A_i=A_{F_i}$ be the event $f(i)=i$, with $\Pr(A_i)=1/n$.

2. No two $F_i$ share a vertex, so the canonical negative dependency graph has no edges, and @thm-random-injection-negative says exactly that the hypothesis of @thm-lopsided-lll holds with $N(i)=\emptyset$.

3. Take $x_i=1/n$, so that $\Pr(A_i)\le x_i$. The lopsided local lemma gives $\Pr(\text{no fixed point})\ge\prod_i(1-1/n)=(1-1/n)^n$. $\blacksquare$

:::

::: {#rmk-lopsided-lll-2 .remark name="Sharpness"}

Inclusion–exclusion gives the exact probability $\sum_{i=0}^n(-1)^i/i!$, which tends to $1/e$, like $(1-1/n)^n$; so the bound is asymptotically sharp.

:::

::: {#thm-erdos-spencer-latin .theorem name="Latin transversals (Erdős–Spencer 1991)"}

Every $n\times n$ array in which each symbol appears at most $n/(4e)$ times has a Latin transversal, that is, $n$ entries with one in each row and column and all distinct.

:::

::: {.proof}

1. A transversal is a permutation $f:[n]\to[n]$ (the entry in row $i$ is in column $f(i)$). Choose $f$ uniformly: this is the random injection model with perfect matchings.

2. For every pair of equal entries in different rows and different columns let $B$ be the event that the transversal contains both entries; it is of the form $A_F$ for a matching $F$ of two edges.

3. Join two such events if their four entries share a row or column. By @thm-random-injection-negative this is a negative dependency graph.

4. Fix a pair of equal entries. The rows and columns they span contain fewer than $4n$ entries, and for each such entry $z$ there are at most $n/(4e)-1$ other entries equal to $z$. So the degree is at most $(4n-4)(n/(4e)-1)\le n(n-1)/e-1$.

5. Each bad event has probability $\frac1{n(n-1)}$ (two prescribed matched pairs). Then $ep(d+1)\le e\cdot\frac1{n(n-1)}\cdot\frac{n(n-1)}e=1$, so with positive probability no two equal entries are chosen. $\blacksquare$

:::

::: {#rmk-lopsided-lll-3 .remark name="Ryser's conjecture"}

Ryser conjectured (1967) that every odd-order Latin square has a transversal; for even order one conjectures a transversal missing at most one symbol (Ryser–Brualdi–Stein). Keevash–Pokrovskiy–Sudakov–Yepremyan proved that every order $n$ Latin square has a transversal with all but $O(\log n/\log\log n)$ symbols.

:::

::: {#fig-lopsided-local-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[hl cell] at (0,0) {1};
\node[cell frame] at (1,0) {2};
\node[cell frame] at (2,0) {3};
\node[cell frame] at (0,-1) {2};
\node[hl cell] at (1,-1) {3};
\node[cell frame] at (2,-1) {1};
\node[cell frame] at (0,-2) {3};
\node[cell frame] at (1,-2) {1};
\node[hl cell] at (2,-2) {2};
\end{tikzpicture}
\end{center}
```

A Latin square of order $3$ with the diagonal (highlighted) as a Latin transversal: one entry in each row and column, all distinct.

:::
