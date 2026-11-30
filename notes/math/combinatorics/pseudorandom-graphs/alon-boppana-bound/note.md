---
title: "The Alon–Boppana Bound and Ramanujan Graphs"
sources: [mit18225-3.6]
requires: [math/combinatorics/pseudorandom-graphs/expander-mixing-lemma, math/combinatorics/foundations/catalan-numbers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 3.6, in our own wording; proofs written out in steps. Friedman's theorem and the Ramanujan existence results are quoted, not proved. -->

::: {#thm-alon-boppana .theorem name="Alon–Boppana second eigenvalue bound"}

Fix $d$. For an $n$-vertex $d$-regular graph with adjacency eigenvalues $\lambda_1\ge\dots\ge\lambda_n$,
$$
\lambda_2\ge2\sqrt{d-1}-o(1)\qquad(n\to\infty).
$$
Consequently $\max\{|\lambda_2|,|\lambda_n|\}\ge2\sqrt{d-1}-o(1)$, and for every $\lambda<2\sqrt{d-1}$ there are only finitely many $(n,d,\lambda)$-graphs.

:::

::: {#lem-alon-boppana-test-vector .lemma name="Test vector"}

Let $G$ be $d$-regular, $st$ an edge, $V_i$ the vertices at distance exactly $i$ from $\{s,t\}$, and $r\ge1$. Let $x_v=(d-1)^{-i/2}$ for $v\in V_i$ with $i\le r$ and $x_v=0$ otherwise. Then
$$
\frac{\langle x,Ax\rangle}{\langle x,x\rangle}\ge2\sqrt{d-1}\Bigl(1-\frac1{r+1}\Bigr).
$$

:::

::: {#fig-alon-boppana-bound-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[dot] (s) at (-0.4,0) {}; \node[dot] (t) at (0.4,0) {};
\draw[emph] (s)--(t);
\foreach \i/\r in {1/0.9,2/1.5,3/2.1}{\draw[faint] (0,0) ellipse (\r*1.3 and \r*0.55);}
\node[tick] at (3.6,0) {$V_0$: $1$};
\node[tick] at (3.6,-0.55) {$V_1$: $(d-1)^{-1/2}$};
\node[tick] at (3.6,-1.1) {$V_2$: $(d-1)^{-1}$};
\node[tick] at (3.6,-1.65) {$V_3$: $(d-1)^{-3/2}$};
\end{tikzpicture}
\end{center}
```

The levels around the edge $st$ and the value of the test vector on each.

:::

::: {.proof}

1. With $L=dI-A$ one has $\langle x,Lx\rangle=\sum_{uv\in E}(x_u-x_v)^2$. Since $x$ is constant on each $V_i$, only edges between consecutive levels (and from $V_r$ outward) contribute:
$$
\langle x,Lx\rangle=\sum_{i=0}^{r-1}e(V_i,V_{i+1})\Bigl(\frac1{(d-1)^{i/2}}-\frac1{(d-1)^{(i+1)/2}}\Bigr)^2+\frac{e(V_r,V_{r+1})}{(d-1)^r}.
$$

2. Each vertex of $V_i$ has at most $d-1$ neighbours in $V_{i+1}$, so $e(V_i,V_{i+1})\le(d-1)|V_i|$. Hence
$$
\langle x,Lx\rangle\le\sum_{i=0}^{r-1}|V_i|\frac{(\sqrt{d-1}-1)^2}{(d-1)^i}+\frac{|V_r|(d-1)}{(d-1)^r}.
$$

3. Note $\langle x,x\rangle=\sum_{i\le r}|V_i|(d-1)^{-i}$. Collect terms: the right side equals $(d-2\sqrt{d-1})\sum_{i\le r}|V_i|(d-1)^{-i}+(2\sqrt{d-1}-1)\frac{|V_r|}{(d-1)^r}$, using $(\sqrt{d-1}-1)^2=d-2\sqrt{d-1}$.

4. Since $|V_{i+1}|\le(d-1)|V_i|$, the ratio $|V_i|(d-1)^{-i}$ is nonincreasing in $i$, so $|V_r|(d-1)^{-r}\le\langle x,x\rangle/(r+1)$. Thus $\langle x,Lx\rangle\le\bigl(d-2\sqrt{d-1}+\frac{2\sqrt{d-1}-1}{r+1}\bigr)\langle x,x\rangle$.

5. Therefore $\frac{\langle x,Ax\rangle}{\langle x,x\rangle}=d-\frac{\langle x,Lx\rangle}{\langle x,x\rangle}\ge2\sqrt{d-1}-\frac{2\sqrt{d-1}-1}{r+1}\ge\bigl(1-\frac1{r+1}\bigr)2\sqrt{d-1}$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-alon-boppana (test vectors)"}

1. Fix $r$ and let $n$ be large enough that two edges $st$ and $s't'$ are at distance at least $2r+2$ (the number of vertices within distance $k$ of an edge is at most $2(1+(d-1)+\dots+(d-1)^k)$, bounded for fixed $k$).

2. Let $x$ and $y$ be the test vectors of @lem-alon-boppana-test-vector for $st$ and $s't'$. Their supports are at distance at least $2$ from each other, so $\langle x,y\rangle=\langle x,Ay\rangle=0$.

3. Choose $c$ with $\sum_v(x-cy)_v=0$ (possible since $\langle y,\mathbf 1\rangle>0$) and put $z=x-cy\perp\mathbf 1$. Then $\langle z,z\rangle=\langle x,x\rangle+c^2\langle y,y\rangle$ and $\langle z,Az\rangle=\langle x,Ax\rangle+c^2\langle y,Ay\rangle\ge(1-\frac1{r+1})2\sqrt{d-1}\,\langle z,z\rangle$.

4. As $\mathbf 1$ is the top eigenvector, the Rayleigh quotient on $z\perp\mathbf 1$ is at most $\lambda_2$. Let $r\to\infty$ with $n$. $\blacksquare$

:::

::: {#rmk-edge-not-vertex .remark name="Why distance from an edge"}

Measuring distance from an edge instead of a vertex makes every vertex of $V_i$ ($i\ge1$) have at most $d-1$ later neighbours; from a single vertex the root has $d$, which spoils the bound $e(V_i,V_{i+1})\le(d-1)|V_i|$ at the first level.

:::

::: {#prp-alon-boppana-trace .proposition name="Trace-method proof of the weaker form"}

For fixed $d$ and every $k$, $\max\{|\lambda_2|,|\lambda_n|\}^{2k}\ge C_k(d-1)^k-\frac{d^{2k}}{n-1}$, where $C_k=\frac1{k+1}\binom{2k}{k}$. Taking $k\to\infty$ slowly gives $\max\{|\lambda_2|,|\lambda_n|\}\ge2\sqrt{d-1}-o(1)$.

:::

::: {.proof}

1. $\operatorname{tr}A^{2k}$ counts closed walks of length $2k$. From a vertex $v$, a closed walk in $G$ projects from a closed walk in the universal cover, the infinite $d$-regular tree, so there are at least as many as in the tree.

2. In the tree encode a closed walk from the root by a $\pm$ sequence (away from or towards the root). The sequence is a Dyck path, so there are $C_k$ patterns, with at least $d-1$ choices at each $+$ step ($d$ at the root) and exactly one at each $-$ step. So $\operatorname{tr}A^{2k}\ge nC_k(d-1)^k$.

3. On the other hand $\operatorname{tr}A^{2k}=\sum\lambda_i^{2k}\le d^{2k}+(n-1)\max\{|\lambda_2|,|\lambda_n|\}^{2k}$. Rearranging gives the inequality.

4. $C_k^{1/2k}\to2$, and for $k=o(\log n)$ the term $d^{2k}/(n-1)$ is negligible. $\blacksquare$

:::

::: {#def-ramanujan-graph .definition name="Ramanujan graph"}

A *Ramanujan graph* is a $d$-regular $(n,d,\lambda)$-graph with $\lambda=2\sqrt{d-1}$. A *bipartite Ramanujan graph* is a bipartite-$(n,d,\lambda)$-graph with $\lambda=2\sqrt{d-1}$.

:::

::: {#thm-friedman .theorem name="Friedman's second eigenvalue theorem"}

Fix $d\ge3$ and $\lambda>2\sqrt{d-1}$. With probability $1-o(1)$ a uniformly random $n$-vertex $d$-regular graph is an $(n,d,\lambda)$-graph. So the Alon–Boppana bound is asymptotically tight and random regular graphs are nearly Ramanujan.

:::

::: {#rmk-ramanujan-status .remark name="Existence of Ramanujan graphs"}

Infinitely many $d$-regular Ramanujan graphs exist when $d-1$ is a prime power (Lubotzky–Phillips–Sarnak, Margulis, Morgenstern), via Cayley graphs on $\mathrm{PSL}(2,q)$ and deep number theory; whether they exist for every $d\ge3$ is open, with $d=7$ the smallest open case. Marcus–Spielman–Srivastava proved by interlacing polynomials that bipartite Ramanujan graphs exist for every $d\ge3$. The number $2\sqrt{d-1}$ is the spectral radius of the infinite $d$-regular tree.

:::
