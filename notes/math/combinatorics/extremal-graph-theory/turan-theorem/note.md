---
title: "Forbidding a Clique: Turán's Theorem"
sources: [mit18225-1.2]
requires: [math/combinatorics/extremal-graph-theory/mantel-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.2, in our own wording; proofs written out in steps. Alternative proofs (Zykov symmetrisation, the random-ordering proof) are separate blocks; a fifth proof by Lagrangians is in the graph-homomorphism-inequalities branch. -->

::: {#def-turan-graph .definition name="Turán graph"}

The *Turán graph* $T_{n,r}$ is the complete $r$-partite graph on $n$ vertices whose parts have sizes $\lfloor n/r\rfloor$ or $\lceil n/r\rceil$. Write $e(T_{n,r})$ for its number of edges.

:::

::: {#fig-turan-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[dotgraph]
\node (v00) at (0.45,1.90) {};
\node (v01) at (0.00,1.90) {};
\node (v02) at (-0.45,1.90) {};
\node (v10) at (-1.87,-0.56) {};
\node (v11) at (-1.65,-0.95) {};
\node (v12) at (-1.42,-1.34) {};
\node (v20) at (1.31,-1.53) {};
\node (v21) at (1.53,-1.14) {};
\node (v22) at (1.76,-0.76) {};
\node (v23) at (1.98,-0.37) {};
\draw[faint] (v00)--(v10);
\draw[faint] (v00)--(v11);
\draw[faint] (v00)--(v12);
\draw[faint] (v00)--(v20);
\draw[faint] (v00)--(v21);
\draw[faint] (v00)--(v22);
\draw[faint] (v00)--(v23);
\draw[faint] (v01)--(v10);
\draw[faint] (v01)--(v11);
\draw[faint] (v01)--(v12);
\draw[faint] (v01)--(v20);
\draw[faint] (v01)--(v21);
\draw[faint] (v01)--(v22);
\draw[faint] (v01)--(v23);
\draw[faint] (v02)--(v10);
\draw[faint] (v02)--(v11);
\draw[faint] (v02)--(v12);
\draw[faint] (v02)--(v20);
\draw[faint] (v02)--(v21);
\draw[faint] (v02)--(v22);
\draw[faint] (v02)--(v23);
\draw[faint] (v10)--(v20);
\draw[faint] (v10)--(v21);
\draw[faint] (v10)--(v22);
\draw[faint] (v10)--(v23);
\draw[faint] (v11)--(v20);
\draw[faint] (v11)--(v21);
\draw[faint] (v11)--(v22);
\draw[faint] (v11)--(v23);
\draw[faint] (v12)--(v20);
\draw[faint] (v12)--(v21);
\draw[faint] (v12)--(v22);
\draw[faint] (v12)--(v23);
\end{tikzpicture}
\end{center}
```

The Turán graph $T_{10,3}=K_{3,3,4}$, drawn with its three parts as clusters; all edges between different clusters are present

:::

::: {#lem-complete-multipartite-maximum .lemma name="Most edges in an $r$-partite graph"}

Among $n$-vertex graphs that are $r$-partite, $T_{n,r}$ is the unique graph with the maximum number of edges. Moreover
$$
e(T_{n,r})\le\Bigl(1-\frac1r\Bigr)\frac{n^2}{2},
$$
with equality if and only if $r\mid n$.

:::

::: {.proof}

1. A graph with the maximum number of edges is a complete $r$-partite graph with parts of sizes $n_1,\dots,n_r$, since adding the missing edges between parts keeps it $r$-partite.

2. If two parts have $|A|+2\le|B|$, moving a vertex from $B$ to $A$ changes the number of edges by $(|A|+1)(|B|-1)-|A||B|=|B|-|A|-1>0$. So in a maximal graph all part sizes differ by at most one, which characterises $T_{n,r}$.

3. For the bound, $e(T_{n,r})=\frac12\bigl(n^2-\sum_in_i^2\bigr)$ and $\sum_in_i^2\ge\frac1r\bigl(\sum_in_i\bigr)^2=n^2/r$ by Cauchy–Schwarz, with equality if and only if all $n_i$ are equal, that is $r\mid n$. $\blacksquare$

:::

::: {#thm-turan .theorem name="Turán's theorem"}

Among all $n$-vertex $K_{r+1}$-free graphs, the Turán graph $T_{n,r}$ is the unique graph with the maximum number of edges. In particular
$$
\operatorname{ex}(n,K_{r+1})=e(T_{n,r})\le\Bigl(1-\frac1r\Bigr)\frac{n^2}{2},
$$
so $\operatorname{ex}(n,K_{r+1})=\bigl(1-\frac1r-o(1)\bigr)\frac{n^2}{2}$ for fixed $r$.

:::

::: {.proof}

1. We induct on $r$. For $r=1$ a $K_2$-free graph has no edges, and $T_{n,1}$ is the empty graph.

2. Let $r\ge2$ and assume the claim for $r-1$. Let $G$ be $K_{r+1}$-free and let $v$ be a vertex of maximum degree. Put $A=N(v)$ and $B=V\setminus A$. The set $A$ induces a $K_r$-free graph, since a $K_r$ in $A$ together with $v$ would be a $K_{r+1}$. So $e(A)\le e(T_{|A|,r-1})$.

3. Every vertex has degree at most $\deg v=|A|$, so the number of edges with an endpoint in $B$ is at most $\sum_{x\in B}\deg x\le|A||B|$.

4. Hence
$$
e(G)\le e(T_{|A|,r-1})+|A||B|\le e(T_{n,r}),
$$
because the middle expression is the number of edges of an $n$-vertex $r$-partite graph (one part $B$, the remaining vertices split equitably into $r-1$ parts), and @lem-complete-multipartite-maximum applies.

5. Equality forces $B$ to be independent (else $\sum_{x\in B}\deg x$ overcounts), $A$ to induce $T_{|A|,r-1}$, and the final step to be an equality; so $G$ is $r$-partite, and by @lem-complete-multipartite-maximum $G=T_{n,r}$. $\blacksquare$

:::

::: {#prp-turan-zykov .proposition name="Turán's theorem by symmetrisation"}

The extremal graphs for $\operatorname{ex}(n,K_{r+1})$ are the complete multipartite graphs with at most $r$ parts, hence $T_{n,r}$.

:::

::: {.proof}

1. Let $G$ be $K_{r+1}$-free with the maximum number of edges. If $x,y$ are non-adjacent, then $\deg x=\deg y$: otherwise, say $\deg x>\deg y$, delete $y$ and add a *clone* $x'$ of $x$ (the same neighbours, not adjacent to $x$). A clique cannot contain both $x$ and $x'$, so the new graph is still $K_{r+1}$-free but has more edges, contradicting maximality.

2. Suppose $x$ is non-adjacent to both $y$ and $z$. By step 1, $\deg x=\deg y=\deg z$. If $yz$ were an edge, delete $y,z$ and add two clones of $x$. The edges drop by $\deg y+\deg z-1=2\deg x-1$ and rise by $2\deg x$, a net gain of $1$, and the graph stays $K_{r+1}$-free; a contradiction. So $y,z$ are non-adjacent.

3. Therefore non-adjacency is transitive, hence an equivalence relation; its classes are independent sets joined completely to each other. So $G$ is complete multipartite, with at most $r$ parts since it is $K_{r+1}$-free. By @lem-complete-multipartite-maximum, $G=T_{n,r}$. $\blacksquare$

:::

::: {#prp-turan-random-ordering .proposition name="Turán's bound by a random ordering"}

If $G$ is an $n$-vertex $K_{r+1}$-free graph with $m$ edges, then $m\le(1-\frac1r)\frac{n^2}{2}$.

:::

::: {.proof}

1. Order the vertices uniformly at random and let $X$ be the set of vertices adjacent to all earlier vertices. Then $X$ is a clique, so $|X|\le r$.

2. A vertex $v$ lies in $X$ exactly when it precedes all its $n-1-\deg v$ non-neighbours, hence $\Pr(v\in X)=1/(n-\deg v)$.

3. By linearity of expectation and convexity of $t\mapsto1/(n-t)$ (Jensen),
$$
r\ge\mathbb E|X|=\sum_v\frac1{n-\deg v}\ge\frac{n}{\,n-\frac1n\sum_v\deg v\,}=\frac{n}{n-2m/n}.
$$

4. Solving for $m$ gives $m\le(1-1/r)n^2/2$. $\blacksquare$

:::

::: {#rmk-turan-theorem-1 .remark name="Stability and the equality case"}

Keeping track of equality, as in the proofs above, shows that near-extremal graphs are close to $T_{n,r}$: a $K_{r+1}$-free graph with at least $e(T_{n,r})-k$ edges can be made $r$-partite by deleting at most $k$ edges (a stability result, a problem-set exercise). The idea of proving $\operatorname{ex}(n,H)$ for non-cliques only asymptotically is developed in the next notes on Turán density and the Erdős–Stone–Simonovits theorem.

:::
