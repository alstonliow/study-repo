---
title: "Quasirandom Graphs"
sources: [mit18225-3.1]
requires: [math/combinatorics/graph-regularity/graph-counting-and-removal, math/linear-algebra/eigenvalues/symmetric-matrices]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 3.1 (Chung–Graham–Wilson), in our own wording; proofs written out in steps. The implication DISC => COUNT uses a two-sided counting lemma: the lower bound is the counting lemma of the regularity branch, the matching upper bound is proved the same way with the inequalities reversed and is not written out. -->

::: {#def-quasirandom .definition name="Quasirandom conditions"}

Fix $p\in[0,1]$ and let $(G_n)$ be graphs on $n$ vertices with $(p+o(1))\binom n2$ edges. Write $e(X,Y)=|\{(x,y)\in X\times Y:xy\in E\}|$ and $e(X)$ for the number of edges inside $X$. Consider:

- **DISC** (discrepancy): $e(X,Y)=p|X||Y|+o(n^2)$ for all $X,Y\subseteq V(G)$.
- **DISC'**: $e(X)=p\binom{|X|}{2}+o(n^2)$ for all $X\subseteq V(G)$.
- **COUNT**: for every graph $H$, the number of labelled copies of $H$ (injective maps $V(H)\to V(G)$ preserving edges) is $(p^{e(H)}+o(1))n^{v(H)}$.
- **C4**: the number of labelled $4$-cycles is at most $(p^4+o(1))n^4$.
- **CODEG**: $\sum_{u,v}\bigl|\operatorname{codeg}(u,v)-p^2n\bigr|=o(n^3)$, where $\operatorname{codeg}(u,v)$ is the number of common neighbours.
- **EIG**: the adjacency eigenvalues satisfy $\lambda_1=pn+o(n)$ and $\max_{i\ge2}|\lambda_i|=o(n)$.

A sequence satisfying them (they are equivalent by @thm-quasirandom-equivalence) is called *quasirandom* of density $p$.

:::

::: {#thm-quasirandom-equivalence .theorem name="Chung–Graham–Wilson"}

The six conditions DISC, DISC', COUNT, C4, CODEG, EIG are equivalent.

:::

::: {#fig-quasirandom-graphs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[box] (D) at (0,0) {DISC};
  \node[box] (D2) at (0,1.4) {DISC'};
  \node[box] (C) at (2.8,0) {COUNT};
  \node[box] (C4) at (5.6,0) {C4};
  \node[box] (E) at (5.6,1.4) {EIG};
  \node[box] (CO) at (2.8,-1.4) {CODEG};
  \draw[->] (D)--(C); \draw[->] (C)--(C4); \draw[->] (C4)--(CO); \draw[->] (CO)--(D);
  \draw[<->] (D)--(D2); \draw[<->] (C4)--(E);
\end{tikzpicture}
\end{center}
```

The implications proved: DISC $\Rightarrow$ COUNT $\Rightarrow$ C4 $\Rightarrow$ CODEG $\Rightarrow$ DISC, DISC $\Leftrightarrow$ DISC', C4 $\Leftrightarrow$ EIG

:::

::: {#prp-min-four-cycles .proposition name="Minimum density of 4-cycles"}

An $n$-vertex graph with at least $pn^2/2$ edges has at least $p^4n^4$ labelled closed walks of length $4$. Hence it has at least $(p^4-o(1))n^4$ labelled $4$-cycles.

:::

::: {.proof}

1. The number of closed walks $w,x,y,z$ of length $4$ equals $\sum_{w,y}\operatorname{codeg}(w,y)^2$ (choose the opposite corners $w,y$, then the two middle vertices independently).

2. By Cauchy–Schwarz, $\sum_{w,y}\operatorname{codeg}(w,y)^2\ge\frac1{n^2}\bigl(\sum_{w,y}\operatorname{codeg}(w,y)\bigr)^2$, and $\sum_{w,y}\operatorname{codeg}(w,y)=\sum_x\deg(x)^2$.

3. Again $\sum_x\deg(x)^2\ge\frac1n(\sum_x\deg x)^2=\frac{(2e)^2}n\ge p^2n^3$. So the count is at least $\frac1{n^2}(p^2n^3)^2=p^4n^4$.

4. Closed walks that are not cycles use fewer than four distinct vertices, and there are $O(n^3)$ of those. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-quasirandom-equivalence.*

1. *DISC $\Leftrightarrow$ DISC'.* DISC gives DISC' by $e(X,X)=2e(X)$. Conversely, $e(X,Y)=e(X\cup Y)+e(X\cap Y)-e(X\setminus Y)-e(Y\setminus X)$ (counting ordered pairs), and the same identity holds for $p|X||Y|$ up to $O(n)$, so DISC' implies DISC.

2. *DISC $\Rightarrow$ COUNT.* DISC says that $(V,V)$ is $\varepsilon$-regular of density $p+o(1)$ for every fixed $\varepsilon$ and large $n$. The graph counting lemma (@thm-graph-counting, with all $X_i=V(G)$, together with its two-sided version) gives $(p^{e(H)}+o(1))n^{v(H)}$ homomorphisms, and all but $O(n^{v(H)-1})$ are injective.

3. *COUNT $\Rightarrow$ C4.* Take $H=C_4$.

4. *C4 $\Rightarrow$ CODEG.* Let the number of closed $4$-walks be $\sum\operatorname{codeg}^2\le(p^4+o(1))n^4$, and $\sum\operatorname{codeg}=\sum_x\deg(x)^2\ge(p^2-o(1))n^3$. Expanding,
$$
\sum_{u,v}\bigl(\operatorname{codeg}(u,v)-p^2n\bigr)^2=\sum\operatorname{codeg}^2-2p^2n\sum\operatorname{codeg}+p^4n^4\le o(n^4).
$$
By Cauchy–Schwarz over the $n^2$ pairs, $\sum|\operatorname{codeg}-p^2n|\le n\cdot o(n^2)=o(n^3)$.

5. *CODEG $\Rightarrow$ DISC.* First, $\sum_x\deg(x)^2=p^2n^3+o(n^3)$ and $\sum_x\deg x=(p+o(1))n^2$ give $\sum_x(\deg x-pn)^2=o(n^3)$, hence $\sum_{y\in Y}|\deg y-pn|=o(n^2)$ for every $Y$. For $X,Y\subseteq V$ put $f(x)=|N(x)\cap Y|-p|Y|$. Then $e(X,Y)-p|X||Y|=\sum_{x\in X}f(x)\le\sqrt{n\sum_{x\in V}f(x)^2}$. Moreover
$$
\sum_xf(x)^2=\sum_{y,y'\in Y}\operatorname{codeg}(y,y')-2p|Y|\sum_{y\in Y}\deg y+np^2|Y|^2=p^2n|Y|^2-2p^2n|Y|^2+np^2|Y|^2+o(n^3)=o(n^3).
$$
So $|e(X,Y)-p|X||Y||=o(n^2)$.

6. *C4 $\Rightarrow$ EIG.* $\sum_i\lambda_i^4=\operatorname{tr}A^4\le(p^4+o(1))n^4$, and $\lambda_1\ge\frac{\langle\mathbf 1,A\mathbf 1\rangle}{n}=\frac{2e}n=(p+o(1))n$. So $\lambda_1^4\ge(p^4-o(1))n^4$ and $\sum_{i\ge2}\lambda_i^4=o(n^4)$, giving $\max_{i\ge2}|\lambda_i|=o(n)$; also $\lambda_1\le(\operatorname{tr}A^4)^{1/4}\le(p+o(1))n$.

7. *EIG $\Rightarrow$ C4.* We have $\operatorname{tr}A^4=\lambda_1^4+\sum_{i\ge2}\lambda_i^4\le\lambda_1^4+\max_{i\ge2}\lambda_i^2\cdot\sum_i\lambda_i^2$, and $\sum_i\lambda_i^2=2e\le n^2$ while $\max_{i\ge2}\lambda_i^2=o(n^2)$. So $\operatorname{tr}A^4\le(p+o(1))^4n^4+o(n^4)$. Closed $4$-walks differ from $4$-cycles by $O(n^3)$. $\blacksquare$

:::

::: {#prp-random-graphs-quasirandom .proposition name="Random graphs are quasirandom"}

For fixed $p$, with probability $1$ a sequence $G_n\sim G(n,p)$ is quasirandom of density $p$.

:::

::: {.proof}

1. By the Chernoff bound $\Pr(|S-\mathbb ES|\ge t)\le2e^{-t^2/(2m)}$ for a sum $S$ of $m$ independent Bernoulli variables, for each $X\subseteq V$ we get $\Pr\bigl(|e(X)-p\binom{|X|}2|>\varepsilon n^2\bigr)\le2e^{-\varepsilon^2n^2}$ (here $m=\binom{|X|}2\le n^2/2$).

2. A union bound over the $2^n$ sets $X$ gives failure probability at most $2^{n+1}e^{-\varepsilon^2n^2}$, which is summable in $n$; by Borel–Cantelli, DISC' holds almost surely. $\blacksquare$

:::

::: {#exm-quasirandom-examples .example name="Explicit quasirandom graphs"}

(i) The Paley graph on $\mathbb F_p$, $p\equiv1\pmod4$, with density $1/2$ (@thm-paley-eigenvalues). (ii) Cayley graphs on $\mathrm{PSL}(2,p)$ with a symmetric generating set $S$ such that $|S|/p^3$ converges. (iii) The graph on $\mathbb F_p^2$ joining two points when the slope of the line through them lies in $S\subseteq\mathbb F_p\cup\{\infty\}$, quasirandom as long as $|S|/p$ converges. Examples (ii) and (iii) are discussed in the notes on quasirandom groups and are left as exercises.

:::

<!-- Examples (ii) and (iii) are only stated, as in the lecture notes; the problem set asks to verify (iii). -->
