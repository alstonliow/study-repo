---
title: "The Sparse Triangle Counting Lemma"
sources: [mit18225-9.5]
requires: [math/combinatorics/additive-structure/dense-model-theorem, math/combinatorics/graph-limits-and-inequalities/graphon-counting-lemma]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 9.5, in our own wording; the proof is written out in steps. The generalization to arbitrary subgraphs and hypergraphs (an exercise) is not included. Constants are hidden in epsilon^{Omega(1)} as in the lectures. -->

::: {#def-sparse-counting-setup .definition name="Setup"}

Let $X,Y,Z$ be finite probability spaces and $f,g,\nu:(X\times Y)\cup(X\times Z)\cup(Y\times Z)\to\mathbb R$ edge-weighted tripartite graphs: $\nu$ the normalised host (pseudorandom) graph, $f$ the normalised relatively dense subgraph, $g$ its dense model. Assume

- $0\le f\le\nu$ and $0\le g\le1$ pointwise;
- ($3$-linear forms) $|t(F,\nu)-1|\le\varepsilon$ for every $F\subseteq K_{2,2,2}$;
- $\|f-g\|_\square\le\varepsilon$ on each of $X\times Y$, $X\times Z$, $Y\times Z$.

:::

::: {#thm-sparse-triangle-counting .theorem name="Sparse triangle counting lemma (Conlon–Fox–Zhao)"}

Under the setup, $|t(K_3,f)-t(K_3,g)|\le\varepsilon^{\Omega(1)}$.

:::

::: {#rmk-densification .remark name="Strategy: densification"}

If $\nu\equiv1$ this is the dense triangle counting lemma (replace $f$ by $g$ one edge at a time). In general reduce to the case where $\nu$ is replaced by $1$ on one of the three bipartite graphs, one at a time. Let $\operatorname{Sparsity}(\nu)\in\{0,1,2,3\}$ be the number of the three bipartite graphs on which $\nu\not\equiv1$ and prove by induction SparseTCL($k$): the lemma holds when $\operatorname{Sparsity}(\nu)\le k$. SparseTCL($0$) is the dense lemma.

:::

::: {#lem-strong-linear-forms .lemma name="Strong linear forms"}

Under the setup, $\bigl|\mathbb E_{x,y,z,z'}(\nu(x,y)-1)f(x,z)f(x,z')f(y,z)f(y,z')\bigr|\le\varepsilon^{\Omega(1)}$, and the same holds with any of the four $f$'s replaced by $g$.

:::

::: {.proof}

1. By Cauchy–Schwarz in $(y,z,z')$ the square of the expression is at most $\mathbb E_{y,z,z'}\bigl(\mathbb E_x(\nu(x,y)-1)f(x,z)f(x,z')\bigr)^2\cdot\mathbb E_{y,z,z'}f(y,z)^2f(y,z')^2$. In the second factor use $f\le\nu$ (legitimate only after the square has appeared) to bound it by $\mathbb E\,\nu(y,z)^2\nu(y,z')^2\le1+\varepsilon$ by the $3$-linear forms condition.

2. The first factor expands to $\mathbb E_{x,x',y,z,z'}(\nu(x,y)-1)(\nu(x',y)-1)f(x,z)f(x,z')f(x',z)f(x',z')$. Apply Cauchy–Schwarz again, pairing the two factors with $\nu-1$, and then $f\le\nu$ on the rest: this is at most $\mathbb E(\nu(x,y)-1)(\nu(x',y)-1)\nu(x,z)\cdots$ over a $K_{2,2,2}$-type configuration, which is an alternating sum of densities $t(F,\nu)\in[1-\varepsilon,1+\varepsilon]$ with $F\subseteq K_{2,2,2}$ whose main terms $1$ cancel, hence at most $\varepsilon^{\Omega(1)}$ (and the other factor is $\le1+\varepsilon$).

3. The cases with some $f$ replaced by $g$ are the same, using $g\le1$ in place of $f\le\nu$. $\blacksquare$

:::

::: {.proof name="Proof of @thm-sparse-triangle-counting"}

1. *Induction setup.* Assume SparseTCL($k-1$), $k=\operatorname{Sparsity}(\nu)$, and that $\nu\not\equiv1$ on $X\times Y$.

2. *Codegrees.* Let $\nu_\wedge(x,y)=\mathbb E_z\nu(x,z)\nu(y,z)$, $f_\wedge,g_\wedge$ likewise. Then $t(K_3,f)=\langle f,f_\wedge\rangle$, $t(K_3,g)=\langle g,g_\wedge\rangle$, and $t(K_3,f)-t(K_3,g)=\langle f,f_\wedge-g_\wedge\rangle+\langle f-g,g_\wedge\rangle$. As $0\le g\le1$, the dense argument gives $|\langle f-g,g_\wedge\rangle|\le\|f-g\|_\square\le\varepsilon$.

3. By Cauchy–Schwarz $\langle f,f_\wedge-g_\wedge\rangle^2\le\mathbb E[\nu(f_\wedge-g_\wedge)^2]\cdot\mathbb E\nu$, and $\mathbb E\nu\le1+\varepsilon$. By @lem-strong-linear-forms (after expanding the square), $\langle\nu-1,(f_\wedge-g_\wedge)^2\rangle\le\varepsilon^{\Omega(1)}$, so it remains to show $\mathbb E[(f_\wedge-g_\wedge)^2]\le\varepsilon^{\Omega(1)}$. (This is the densified step: the codegree graphs behave like dense graphs.)

4. Expand $\mathbb E[(f_\wedge-g_\wedge)^2]=\langle f_\wedge,f_\wedge\rangle-\langle f_\wedge,g_\wedge\rangle-\langle g_\wedge,f_\wedge\rangle+\langle g_\wedge,g_\wedge\rangle$; each term is a $4$-cycle density, and it suffices that each term is within $\varepsilon^{\Omega(1)}$ of $\langle g_\wedge,g_\wedge\rangle$. Each is another triangle count $\mathbb E\,f_\wedge(x,y)f(x,z)f(y,z)$ against $\mathbb E\,g_\wedge(x,y)g(x,z)g(y,z)$.

5. *Capping.* Let $\overline{f_\wedge}=\min\{f_\wedge,1\}$. Then $0\le f_\wedge-\overline{f_\wedge}\le|\nu_\wedge-1|$ and $(\mathbb E|\nu_\wedge-1|)^2\le\mathbb E(\nu_\wedge-1)^2\le3\varepsilon$ by the $3$-linear forms condition, so replacing $f_\wedge$ by $\overline{f_\wedge}$ changes each term by at most $\varepsilon^{\Omega(1)}$.

6. *Cut norm of codegrees.* For $A\subseteq X$, $B\subseteq Y$, $\langle f_\wedge-g_\wedge,1_{A\times B}\rangle$ is a difference of triangle counts with $(f,g,\nu)$ replaced by $(1_{A\times B},1_{A\times B},1)$ on $X\times Y$, which lowers the sparsity by one, so by the induction hypothesis (plus the capping error) $\|f_\wedge-g_\wedge\|_\square\le\varepsilon^{\Omega(1)}$.

7. Now $\langle\overline{f_\wedge},\ldots\rangle$ is a triangle count in which the weight on $X\times Y$ is $\overline{f_\wedge}\le1$ (the host $\nu$ there has been replaced by $1$), $\|\overline{f_\wedge}-g\|_\square$ is small by step 6, and the induction hypothesis SparseTCL($k-1$) gives the required closeness of $\langle\overline{f_\wedge},f_\wedge\rangle$ to $\langle g_\wedge,g_\wedge\rangle$; the other terms likewise. Hence $\mathbb E[(f_\wedge-g_\wedge)^2]\le\varepsilon^{\Omega(1)}$, which closes the induction. $\blacksquare$

:::

::: {#fig-sparse-triangle-counting-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \k/\a/\b/\c in {0/{$\nu$}/{$\nu$}/{$\nu$},1/{$1$}/{$\nu$}/{$\nu$},2/{$1$}/{$1$}/{$\nu$},3/{$1$}/{$1$}/{$1$}}{
 \begin{scope}[xshift=\k*2.6cm]
 \node[small vertex] (x) at (0,0) {}; \node[small vertex] (y) at (1.3,0) {}; \node[small vertex] (z) at (0.65,1.1) {};
 \draw (x)--(y) node[midway,below,tick] {\a}; \draw (y)--(z) node[midway,right,tick] {\b}; \draw (z)--(x) node[midway,left,tick] {\c};
 \end{scope}}
\foreach \k in {0,1,2}{\draw[->,emph] (\k*2.6+1.7,0.5)--(\k*2.6+2.3,0.5);}
\end{tikzpicture}
\end{center}
```

Densification: the host graph $\nu$ is replaced by $1$ on one bipartite graph at a time, until the dense counting lemma applies.

:::
