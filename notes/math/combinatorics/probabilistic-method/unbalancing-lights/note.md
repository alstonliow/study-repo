---
title: "Unbalancing Lights"
sources: [mit18226-2]
requires: [math/combinatorics/probabilistic-method/first-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 2, Section 2.5, in our own wording; proofs written out in steps. -->

An $n\times n$ array of bulbs starts with some bulbs on. One move toggles a whole row or a whole column. Writing the state as $a_{ij}\in\{-1,1\}$ (on $=+1$), flipping rows by $x_i$ and columns by $y_j$ gives the state $a_{ij}x_iy_j$, and $\sum_{i,j}a_{ij}x_iy_j$ is the number of bulbs on minus the number off. Flipping everything at random gives $0$ in expectation, but a smarter choice does better: not every step of a probabilistic argument has to be random.

::: {#thm-unbalancing-lights .theorem name="Unbalancing lights"}

For every $a_{ij}\in\{-1,1\}$ there are $x_i,y_j\in\{-1,1\}$ with
$$
\sum_{i,j=1}^na_{ij}x_iy_j\ge\Bigl(\sqrt{\tfrac2\pi}+o(1)\Bigr)n^{3/2}.
$$

:::

::: {.proof}

1. Choose $y_1,\dots,y_n$ independently and uniformly from $\{-1,1\}$. Put $R_i=\sum_ja_{ij}y_j$.

2. Given $y$, choose $x_i$ to be the sign of $R_i$ (arbitrarily if $R_i=0$). Then the sum is $\sum_iR_ix_i=\sum_i|R_i|$.

3. Each $R_i$ is distributed as $S_n=\varepsilon_1+\dots+\varepsilon_n$ for i.i.d. uniform signs $\varepsilon_j$ (the $R_i$ are not independent of one another, but linearity of expectation needs no independence). By the central limit theorem, $E|S_n|/\sqrt n\to E|N|=\sqrt{2/\pi}$ for $N$ standard normal.

4. So $E\sum_i|R_i|=(\sqrt{2/\pi}+o(1))n^{3/2}$, and @prp-averaging-principle gives a choice of $y$ with at least this value. $\blacksquare$

:::

::: {#thm-hypergraph-unbalancing .theorem name="Unbalancing a coloured complete hypergraph"}

Let $k\ge2$ and $V=V_1\cup\dots\cup V_k$ with disjoint parts of size $n$. Colour every edge of the complete $k$-uniform hypergraph on $V$ red or blue so that every edge with one vertex in each part is blue. Then there is a set $S\subseteq V$ in which the numbers of blue and red edges differ by more than $c_kn^k$, for a constant $c_k>0$.

:::

::: {.proof}

We write the proof for $k=3$; the general case is identical.

1. Let $p_1,p_2,p_3\in[0,1]$ and put each vertex of $V_i$ into $S$ independently with probability $p_i$. Say an edge has *type* $\{i,j,l\}$ if its vertices lie in $V_i,V_j,V_l$ (parts may repeat). For $i\le j\le l$ let $a_{ijl}$ be the number of blue minus the number of red edges of that type. An edge of type $\{i,j,l\}$ lies in $S$ with probability $p_ip_jp_l$, so $E[\#\text{blue}-\#\text{red in }S]=f(p_1,p_2,p_3)=\sum_{i\le j\le l}a_{ijl}\,p_ip_jp_l$ is a polynomial with $|a_{ijl}|\le n^3$ and coefficient $a_{123}=n^3$ of $p_1p_2p_3$.

2. @lem-polynomial-compactness gives a constant $c>0$, independent of the colouring, and a point $p\in[0,1]^3$ with $|f(p)|\ge cn^3$.

3. Then some outcome $S$ has $|\#\text{blue}-\#\text{red}|\ge cn^3$ (the expected value of a random variable has absolute value at most its maximum absolute value). A tiny adjustment of the constant gives the strict inequality. $\blacksquare$

:::

::: {#lem-polynomial-compactness .lemma name="A uniformly non-small polynomial"}

Let $P_k$ be the set of polynomials $g(p_1,\dots,p_k)$ of degree at most $k$ with all coefficients of absolute value at most $1$ and with coefficient exactly $1$ at $p_1\cdots p_k$. There is $c_k>0$ such that every $g\in P_k$ satisfies $|g(p)|\ge c_k$ for some $p\in[0,1]^k$.

:::

::: {.proof}

1. Put $M(g)=\max_{p\in[0,1]^k}|g(p)|$. For $g\in P_k$ the polynomial $g$ is non-zero, so $M(g)>0$.

2. $P_k$ is a compact subset of a finite-dimensional space of coefficient vectors, and $M$ is continuous on it. So $M$ attains a positive minimum $c_k$. $\blacksquare$

:::

::: {#fig-unbalancing-lights-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[hl cell] at (0,0) {$+$};
\node[cell frame] at (1,0) {$-$};
\node[hl cell] at (2,0) {$+$};
\node[cell frame] at (3,0) {$-$};
\node[hl cell] at (0,-1) {$+$};
\node[hl cell] at (1,-1) {$+$};
\node[cell frame] at (2,-1) {$-$};
\node[cell frame] at (3,-1) {$-$};
\node[cell frame] at (0,-2) {$-$};
\node[hl cell] at (1,-2) {$+$};
\node[hl cell] at (2,-2) {$+$};
\node[hl cell] at (3,-2) {$+$};
\node[hl cell] at (0,-3) {$+$};
\node[cell frame] at (1,-3) {$-$};
\node[cell frame] at (2,-3) {$-$};
\node[hl cell] at (3,-3) {$+$};
\end{tikzpicture}
\end{center}
```

A $4\times4$ array of $\pm1$ entries. Flipping rows and columns changes the sum $\sum a_{ij}x_iy_j$; the theorem guarantees a flipping with sum about $0.8\,n^{3/2}$.

:::
