---
title: "Norm Graphs and the Tightness of KST"
sources: [mit18225-1.10]
requires: [math/combinatorics/extremal-graph-theory/polarity-graph, math/discrete/number-theory/primitive-roots]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 1.10, in our own wording; proofs written out in steps. The key algebraic input (Kollár–Rónyai–Szabó) is quoted without proof; Brown's K_{3,3}-free graph is only sketched, as in the lecture notes. -->

::: {#thm-brown-graph .theorem name="Brown's $K_{3,3}$-free graph"}

For all $n$, $\operatorname{ex}(n,K_{3,3})\ge\bigl(\tfrac12-o(1)\bigr)n^{5/3}$.

:::

<!-- Quoted with the construction only: p the largest prime below n^{1/3}, d a nonzero element of F_p (a quadratic residue if p = 3 mod 4, otherwise a non-residue); vertices F_p^3, with (x,y,z) ~ (a,b,c) when (a-x)^2+(b-y)^2+(c-z)^2 = d. Each vertex has (1-o(1))p^2 neighbours; K_{3,3}-freeness (no sphere contains three collinear points) is not proved here. -->

::: {#def-norm-map .definition name="Norm map"}

For a prime $p$ and $s\ge2$, the *norm* $N:\mathbb F_{p^s}\to\mathbb F_p$ is
$$
N(x)=x\cdot x^p\cdot x^{p^2}\cdots x^{p^{s-1}}=x^{(p^s-1)/(p-1)}.
$$
Its values lie in $\mathbb F_p$ since $N(x)^p=N(x)$. As $\mathbb F_{p^s}^\times$ is cyclic of order $p^s-1$, each nonzero value is attained by exactly $(p^s-1)/(p-1)$ elements; in particular $|\{x:N(x)=1\}|=(p^s-1)/(p-1)$.

:::

::: {#thm-krs-system .theorem name="Kollár–Rónyai–Szabó"}

Let $F$ be a field and $a_{ij},b_i\in F$ with $a_{ij}\ne a_{i'j}$ for all $i\ne i'$ and every $j$. Then the system
$$
(x_1-a_{i1})(x_2-a_{i2})\cdots(x_s-a_{is})=b_i,\qquad i=1,\dots,s,
$$
has at most $s!$ solutions $(x_1,\dots,x_s)\in F^s$.

:::

<!-- Quoted without proof (algebraic geometry). For b = 0 the solutions are exactly the s! permutation choices x_i = a_{i,pi(i)}; the theorem says moving b away from 0 cannot create more. -->

::: {#def-norm-graph .definition name="Norm graph"}

$\mathrm{NormGraph}_{p,s}$ has vertex set $\mathbb F_{p^s}$, with distinct $a,b$ adjacent when $N(a+b)=1$.

:::

::: {#prp-norm-graph-free .proposition name="Norm graphs are $K_{s,s!+1}$-free"}

$\mathrm{NormGraph}_{p,s}$ has at least $p^{2s-1}/2$ edges and no $K_{s,s!+1}$.

:::

::: {.proof}

1. Every vertex $a$ has at least $(p^s-1)/(p-1)-1\ge p^{s-1}$ neighbours (we subtract $1$ in case $N(a+a)=1$). So $e\ge p^{s}\cdot p^{s-1}/2$.

2. Let $y_1,\dots,y_s$ be distinct vertices. A common neighbour $x$ satisfies $N(x+y_i)=1$ for each $i$. Since $(x+y)^{p^j}=x^{p^j}+y^{p^j}$ in characteristic $p$,
$$
(x+y_i)(x^p+y_i^p)\cdots(x^{p^{s-1}}+y_i^{p^{s-1}})=1,\qquad i=1,\dots,s.
$$

3. Put $x_j=x^{p^{j-1}}$ and $a_{ij}=-y_i^{p^{j-1}}$. Then $a_{ij}\ne a_{i'j}$ for $i\ne i'$, since $y\mapsto y^{p^{j-1}}$ is injective. By @thm-krs-system there are at most $s!$ tuples $(x_1,\dots,x_s)$, hence at most $s!$ values of $x$. So any $s$ vertices have at most $s!$ common neighbours. $\blacksquare$

:::

::: {#def-projective-norm-graph .definition name="Projective norm graph"}

Let $N:\mathbb F_{p^{s-1}}\to\mathbb F_p$ be the norm of @def-norm-map for $s-1$ in place of $s$. $\mathrm{ProjNormGraph}_{p,s}$ has vertex set $\mathbb F_{p^{s-1}}\times\mathbb F_p^\times$, and $(X,x)$, $(Y,y)$ are adjacent when $N(X+Y)=xy$.

:::

::: {#prp-projective-norm-graph-free .proposition name="Projective norm graphs are $K_{s,(s-1)!+1}$-free"}

Every vertex of $\mathrm{ProjNormGraph}_{p,s}$ has degree at least $p^{s-1}-2$, and the graph contains no $K_{s,(s-1)!+1}$.

:::

::: {.proof}

1. The neighbours of $(X,x)$ are the pairs $(Y,N(X+Y)/x)$ with $Y\ne-X$ (the second coordinate must be nonzero); this gives $p^{s-1}-1$ vertices, of which at most one is $(X,x)$ itself.

2. Let $(Y_1,y_1),\dots,(Y_s,y_s)$ be distinct and let $(X,x)$ be a common neighbour: $N(X+Y_i)=xy_i$ for all $i$. If $Y_i=Y_j$ then $y_i=y_j$, so the $Y_i$ are distinct.

3. Divide the $i$-th equation by the $s$-th ($i<s$), and then by $N(Y_i-Y_s)$. Using multiplicativity of $N$ and $\frac{X+Y_i}{(X+Y_s)(Y_i-Y_s)}=\frac1{X+Y_s}+\frac1{Y_i-Y_s}$ we get, with $z=1/(X+Y_s)$ and $c_i=1/(Y_i-Y_s)$,
$$
N(z+c_i)=\frac{y_i}{N(Y_i-Y_s)\,y_s},\qquad i=1,\dots,s-1.
$$

4. The $c_i$ are distinct. Expanding $N$ with the Frobenius identity as in @prp-norm-graph-free gives $s-1$ equations of the form in @thm-krs-system in the $s-1$ unknowns $z^{p^{j-1}}$. So there are at most $(s-1)!$ values of $z$, hence of $X$.

5. The value $x=N(X+Y_1)/y_1$ is determined by $X$. So there are at most $(s-1)!$ common neighbours. $\blacksquare$

:::

::: {#thm-norm-graph-tightness .theorem name="KST is tight for large $t$"}

For every $s\ge2$, $\operatorname{ex}(n,K_{s,(s-1)!+1})\ge\bigl(\tfrac12-o(1)\bigr)n^{2-1/s}$. Consequently $\operatorname{ex}(n,K_{s,t})=\Theta_{s,t}(n^{2-1/s})$ whenever $t>(s-1)!$.

:::

::: {.proof}

1. Take $p$ the largest prime with $p^{s-1}(p-1)\le n$; then $p=(1-o(1))n^{1/s}$ by @thm-prime-gaps.

2. By @prp-projective-norm-graph-free the graph $\mathrm{ProjNormGraph}_{p,s}$ is $K_{s,(s-1)!+1}$-free, has $p^{s-1}(p-1)\le n$ vertices and at least $\frac12(p^{s-1}-2)p^{s-1}(p-1)=(\tfrac12-o(1))n^{2-1/s}$ edges. Add isolated vertices up to $n$.

3. For $t>(s-1)!$ the graph is $K_{s,t}$-free, and the upper bound is @thm-kst. $\blacksquare$

:::

::: {#fig-norm-graphs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \draw[->] (0,0) -- (5.6,0) node[right,lab]{$n$};
  \draw[->] (0,0) -- (0,3.3) node[above,lab]{edges};
  \draw[emph, domain=0.05:5.2, samples=30] plot (\x, {0.45*(\x)^(1.5)/1.2});
  \draw[faint, domain=0.05:5.2, samples=30] plot (\x, {0.8*(\x)^(1.0)});
  \node[lab,anchor=west] at (3.4,3.1) {$n^{2-1/s}$ (KST, tight)};
\end{tikzpicture}
\end{center}
```

Schematic: for $t>(s-1)!$ the number of edges of an extremal $K_{s,t}$-free graph grows like $n^{2-1/s}$, strictly between linear and quadratic

:::
