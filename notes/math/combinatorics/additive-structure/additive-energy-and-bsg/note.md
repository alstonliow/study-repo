---
title: "Additive Energy and the Balog–Szemerédi–Gowers Theorem"
sources: [mit18225-7.13]
requires: [math/combinatorics/additive-structure/plunnecke-inequality, math/combinatorics/extremal-graph-theory/dependent-random-choice]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.13, in our own wording; proofs written out in steps. -->

::: {#def-additive-energy .definition name="Additive energy"}

For finite $A,B$ in an abelian group, $E(A,B)=|\{(a,b,a',b')\in A\times B\times A\times B:a+b=a'+b'\}|$ and $E(A)=E(A,A)$. With $r_{A,B}(x)=|\{(a,b):a+b=x\}|$, $E(A,B)=\sum_xr_{A,B}(x)^2$, an $L^2$ quantity ("energy"); it counts $4$-cycles in the bipartite Cayley graph. The trivial bounds are $2|A|^2-|A|\le E(A)\le|A|^3$: the lower bound is tight for sets without nontrivial solutions, the upper bound for subgroups.

:::

::: {#prp-doubling-implies-energy .proposition name="Small doubling implies large energy"}

If $|A+A|\le K|A|$ then $E(A)\ge|A|^3/K$.

:::

::: {.proof}

By Cauchy–Schwarz, $E(A)=\sum_{x\in A+A}r_A(x)^2\ge\frac{(\sum r_A(x))^2}{|A+A|}=\frac{|A|^4}{|A+A|}\ge\frac{|A|^3}K$. $\blacksquare$

:::

::: {#exm-energy-not-doubling .example name="The converse fails"}

Let $A=[N]\cup S$ with $S=\{2^{N+i}:0\le i<N\}$ (powers of $2$ have all pairwise sums distinct). The interval alone gives $E(A)\ge E([N])=\Theta(N^3)=\Theta(|A|^3)$, but $|A+A|\ge|S+S|=\binom{N+1}2$, so the doubling constant is at least $N/4$. Large energy only yields a large *subset* of small doubling (here $[N]$), which is the content of the Balog–Szemerédi–Gowers theorem.

:::

::: {#thm-bsg .theorem name="Balog–Szemerédi–Gowers"}

If $E(A)\ge|A|^3/K$ then there is $A'\subseteq A$ with $|A'|\ge K^{-O(1)}|A|$ and $|A'+A'|\le K^{O(1)}|A'|$. It follows from the two-set version: if $|A|,|B|\le n$ and $E(A,B)\ge n^3/K$ there are $A'\subseteq A$, $B'\subseteq B$ with $|A'|,|B'|\ge K^{-O(1)}n$ and $|A'+B'|\le K^{O(1)}n$.

:::

::: {.proof}

For the single-set version apply the two-set version with $B=A$; then by @cor-ruzsa-plus-triangle with $A'$, $B'$ in place of the sets, $|A'+A'|\le\frac{|A'+B'|^2}{|B'|}\le K^{O(1)}|A|$. $\blacksquare$

:::

::: {#def-restricted-sumset .definition name="Restricted sumset"}

For a bipartite graph $G$ on $A\cup B$, $A+_GB=\{a+b:(a,b)\in E(G)\}$.

:::

::: {#thm-graph-bsg .theorem name="Graph BSG"}

Let $G$ be bipartite on $A\cup B$ with $|A|,|B|\le n$, $e(G)\ge n^2/K$ and $|A+_GB|\le Kn$. Then there are $A'\subseteq A$, $B'\subseteq B$ with $|A'|,|B'|\ge K^{-O(1)}n$ and $|A'+B'|\le K^{O(1)}n$.

:::

::: {#prp-graph-bsg-implies-bsg .proposition name="Graph BSG implies the two-set BSG"}

@thm-graph-bsg implies the two-set version of @thm-bsg.

:::

::: {.proof}

1. Let $S=\{x:r_{A,B}(x)\ge n/(2K)\}$ be the popular sums and let $G$ join $a,b$ iff $a+b\in S$.

2. Unpopular sums contribute at most $\frac n{2K}\sum r_{A,B}(x)\le\frac{n}{2K}|A||B|\le\frac{n^3}{2K}$ to $E(A,B)$, so $\sum_{x\in S}r_{A,B}(x)^2\ge\frac{n^3}{2K}$.

3. As $r_{A,B}\le n$, $e(G)=\sum_{x\in S}r_{A,B}(x)\ge\frac1n\sum_{x\in S}r_{A,B}(x)^2\ge\frac{n^2}{2K}$. Also $A+_GB\subseteq S$ and $|S|\le\frac{|A||B|}{n/2K}\le2Kn$. Apply @thm-graph-bsg with $2K$. $\blacksquare$

:::

::: {#lem-path-length-2 .lemma name="Path of length $2$"}

Let $\delta,\varepsilon>0$ and $G$ bipartite on $A\cup B$ with $e(G)\ge\delta|A||B|$. There is $U\subseteq A$ with $|U|\ge\delta|A|/2$ such that at least a $(1-\varepsilon)$ fraction of the pairs $(x,y)\in U^2$ have at least $\varepsilon\delta^2|B|/2$ common neighbours.

:::

::: {.proof}

1. Call $(x,y)\in A^2$ *unfriendly* if it has $<\varepsilon\delta^2|B|/2$ common neighbours. Choose $v\in B$ uniformly and let $U=N(v)$; then $\mathbb E|U|=e(G)/|B|\ge\delta|A|$.

2. For a pair, $\mathbb P(x,y\in U)=\operatorname{codeg}(x,y)/|B|$, so unfriendly pairs satisfy $<\varepsilon\delta^2/2$. Hence the number $X$ of unfriendly pairs in $U^2$ has $\mathbb EX<\frac{\varepsilon\delta^2}2|A|^2$.

3. $\mathbb E(|U|^2-X/\varepsilon)\ge(\mathbb E|U|)^2-\mathbb EX/\varepsilon>\frac{\delta^2}2|A|^2$. Take $v$ with $|U|^2-X/\varepsilon\ge\frac{\delta^2}2|A|^2$. Then $|U|\ge\delta|A|/\sqrt2\ge\delta|A|/2$ and $X\le\varepsilon|U|^2$. $\blacksquare$

:::

::: {#lem-path-length-3 .lemma name="Path of length $3$"}

Let $G$ be bipartite on $A\cup B$ with $e(G)\ge\delta|A||B|$. There are $A'\subseteq A$, $B'\subseteq B$ with $|A'|\ge c\delta^C|A|$, $|B'|\ge c\delta^C|B|$ such that every $(a,b)\in A'\times B'$ is joined by at least $c\delta^C|A||B|$ paths of length $3$ ($c,C$ absolute constants).

:::

::: {.proof}

1. Let $A_1=\{a:\deg a\ge\delta|B|/2\}$; removing low-degree vertices loses at most $\delta|A||B|/2$ edges so $|A_1|\ge\delta|A|/2$.

2. Apply @lem-path-length-2 on $(A_1,B)$ with $\varepsilon=\delta/10$ to get $A_2\subseteq A_1$, $|A_2|\ge\delta^2|A|/4$, in which at most a $\delta/10$ fraction of pairs are unfriendly (fewer than $\delta^3|B|/20$ common neighbours).

3. Let $B'=\{b:\deg(b,A_2)\ge\delta|A_2|/4\}$. Since each vertex of $A_2$ has $\ge\delta|B|/2$ neighbours, counting edges shows $|B'|\ge\delta|B|/4$.

4. Let $A'=\{a\in A_2:a$ is friendly to at least $(1-\delta/5)|A_2|$ vertices of $A_2\}$; then $|A'|\ge|A_2|/2\ge\delta^2|A|/8$.

5. For $(a,b)\in A'\times B'$, $b$ has $\ge\delta|A_2|/4$ neighbours in $A_2$ and $a$ is friendly to all but $\delta|A_2|/5$ of $A_2$, so at least $\delta|A_2|/20$ vertices $a_1\in A_2$ are both adjacent to $b$ and friendly to $a$. Each gives $\ge\delta^3|B|/20$ choices of $b_1$ with path $a\,b_1\,a_1\,b$. So the number of $3$-paths is $\ge\frac\delta{20}|A_2|\frac{\delta^3}{20}|B|\ge\frac{\delta^6}{1600}|A||B|$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-graph-bsg"}

1. Since $e(G)\ge n^2/K$, $|A|,|B|\ge n/K$ and $e(G)\ge\delta|A||B|$ with $\delta=1/K$. By @lem-path-length-3 there are $A',B'$ of size $\ge K^{-O(1)}n$ such that each $(a,b)\in A'\times B'$ has $\ge K^{-O(1)}n^2$ paths $a\,b_1\,a_1\,b$ in $G$.

2. For such a path put $x=a+b_1$, $y=a_1+b_1$, $z=a_1+b$, all in $A+_GB$. Then $a+b=x-y+z$.

3. So each element of $A'+B'$ has $\ge K^{-O(1)}n^2$ representations $x-y+z$ with $x,y,z\in A+_GB$ (the triples for different paths are different, since $(a,b)$ and the path are recoverable). Hence $K^{-O(1)}n^2|A'+B'|\le|A+_GB|^3\le K^3n^3$, i.e. $|A'+B'|\le K^{O(1)}n$. $\blacksquare$

:::

::: {#fig-additive-energy-and-bsg-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {$a$}; \node[small vertex] (b1) at (1.6,0.8) {$b_1$}; \node[small vertex] (a1) at (3.2,0.8) {$a_1$}; \node[small vertex] (b) at (4.8,0) {$b$};
\draw (a)--(b1) node[midway,above,tick] {$x$}; \draw (b1)--(a1) node[midway,above,tick] {$y$}; \draw (a1)--(b) node[midway,above,tick] {$z$};
\node[tick] at (2.4,-0.8) {$a+b=x-y+z$, with $x=a+b_1$, $y=a_1+b_1$, $z=a_1+b$};
\end{tikzpicture}
\end{center}
```

A path of length $3$ from $a$ to $b$ writes $a+b$ as $x-y+z$ with $x,y,z$ sums along edges.

:::
