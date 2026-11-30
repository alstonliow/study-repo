---
title: "Cauchy–Schwarz Proofs of Density Inequalities"
sources: [mit18225-5.2]
requires: [math/combinatorics/graph-limits-and-inequalities/edge-triangle-density, math/combinatorics/concentration-and-entropy/sidorenko-by-entropy]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 5.2, in our own wording; proofs written out in steps. The seven-edge example, the flag algebra results (5-cycles, inducibility) and the exercises are not reproduced. -->

::: {#thm-k22-sidorenko .theorem name="$K_{2,2}$ is Sidorenko"}

$t(K_{2,2},W)\ge t(K_2,W)^4$ for every graphon $W$.

:::

::: {.proof}

1. Write $\int_x$ for integration over a variable in $[0,1]$. Then $t(K_{1,2},W)=\int_x\bigl(\int_yW(x,y)\bigr)^2\ge\bigl(\int_{x,y}W\bigr)^2=t(K_2,W)^2$ by Cauchy–Schwarz (a square is the integral over a duplicated variable).

2. $t(K_{2,2},W)=\int_{z,z'}\bigl(\int_xW(x,z)W(x,z')\bigr)^2\ge\bigl(\int_{x,z,z'}W(x,z)W(x,z')\bigr)^2=t(K_{1,2},W)^2$.

3. Combine: $t(K_{2,2},W)\ge t(K_{1,2},W)^2\ge t(K_2,W)^4$. $\blacksquare$

:::

::: {#rmk-sum-of-squares .remark name="Sum-of-squares form"}

Each use of Cauchy–Schwarz is a sum of squares: $\int f^2-(\int f)^2=\frac12\int_{x,y}(f(x)-f(y))^2$. For instance $t(K_{1,2},W)-t(K_2,W)^2=\int_x(\int_yW(x,y)-t(K_2,W))^2$.

:::

::: {#thm-triangle-common .theorem name="Goodman: triangles are common"}

For every graphon $W$, $t(K_3,W)+t(K_3,1-W)\ge\frac14$. Equivalently, in every $2$-colouring of the edges of $K_n$ at least $(\frac14-o(1))$ of the triangles are monochromatic; the constant graphon $\frac12$ shows this is tight.

:::

::: {.proof}

1. Expanding the product, $t(K_3,1-W)=1-3t(K_2,W)+3t(K_{1,2},W)-t(K_3,W)$.

2. Hence $t(K_3,W)+t(K_3,1-W)=1-3t(K_2,W)+3t(K_{1,2},W)\ge1-3p+3p^2$ with $p=t(K_2,W)$, by Lemma $t(K_{1,2},W)\ge p^2$.

3. $1-3p+3p^2=\frac14+3(p-\frac12)^2\ge\frac14$. $\blacksquare$

:::

::: {#def-common-graph .definition name="Common graph"}

A graph $F$ is *common* if $t(F,W)+t(F,1-W)\ge2^{1-e(F)}$ for every graphon $W$, i.e. the constant $\frac12$ graphon minimises the number of monochromatic copies. $K_t$ is not common for $t\ge4$ (Thomason), so not every graph is common.

:::

::: {#prp-sidorenko-common .proposition name="Sidorenko graphs are common"}

Every Sidorenko graph (@def-sidorenko-property) is common. The converse fails: the triangle is common but not Sidorenko, as Sidorenko graphs are bipartite.

:::

::: {.proof}

With $p=t(K_2,W)$, $t(K_2,1-W)=1-p$. Sidorenko gives $t(F,W)+t(F,1-W)\ge p^{e}+(1-p)^{e}\ge2\bigl(\frac12\bigr)^{e}$ by convexity of $x\mapsto x^e$. $\blacksquare$

:::

::: {#thm-goodman-lower-bound .theorem name="Goodman's lower bound"}

$t(K_3,W)\ge t(K_2,W)\bigl(2t(K_2,W)-1\bigr)$ for every graphon $W$. Equality holds for $W=K_n$, so the bound is attained at the points $(1-\frac1n,(1-\frac1n)(1-\frac2n))$.

:::

::: {.proof}

1. Since $0\le W\le1$, $(1-W(x,z))(1-W(y,z))\ge0$, i.e. $W(x,z)W(y,z)\ge W(x,z)+W(y,z)-1$.

2. Multiply by $W(x,y)\ge0$ and integrate: $t(K_3,W)\ge2t(K_{1,2},W)-t(K_2,W)\ge2t(K_2,W)^2-t(K_2,W)$. $\blacksquare$

:::

::: {#rmk-flag-algebra .remark name="Flag algebras"}

All the above are nonnegative combinations of squares. Razborov's flag algebra method searches for such certificates by semidefinite programming: for an extremal problem "minimise $t(F_0,W)$ subject to $t(F_i,W)=q_i$" one adds up squares of expressions with unknown coefficients. It determines the lower boundary of the edge-triangle region and proved Erdős's conjecture that an $n$-vertex triangle-free graph has at most $(n/5)^5$ five-cycles (extremal graph the balanced blow-up of $C_5$) and that the inducibility of $C_5$ is $5!/(5^5-5)$.

:::

::: {#rmk-sos-incomplete .remark name="Sum-of-squares is incomplete"}

Not every true density inequality has a Cauchy–Schwarz proof: by Hatami–Norine, deciding whether a linear inequality between homomorphism densities holds is undecidable, whereas a sum-of-squares proof, found by enumeration alongside a search for counterexamples, would give an algorithm. (Compare Hilbert: not every nonnegative polynomial is a sum of squares, e.g. Motzkin's $x^4y^2+x^2y^4+1-3x^2y^2$; Artin: it is a sum of squares of rational functions.)

:::

::: {#fig-cauchy-schwarz-density-inequalities-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (x) at (0,0.8) {}; \node[small vertex] (y) at (0,-0.8) {};
\node[small vertex] (a) at (1.6,0.8) {}; \node[small vertex] (b) at (1.6,-0.8) {};
\draw (x)--(a)--(y)--(b)--(x);
\node[tick] at (0.8,-1.5) {$K_{2,2}$};
\draw[->,emph] (2.4,0)--(3.2,0) node[midway,above,tick] {C–S};
\node[small vertex] (x2) at (4,0.8) {}; \node[small vertex] (a2) at (5.6,0.8) {}; \node[small vertex] (b2) at (5.6,-0.8) {};
\draw (a2)--(x2)--(b2);
\node[tick] at (4.8,-1.5) {$K_{1,2}$ doubled};
\end{tikzpicture}
\end{center}
```

Folding $K_{2,2}$ along its middle: two copies of the path $K_{1,2}$ glued along a common leaf set, which is how Cauchy–Schwarz reduces $K_{2,2}$ to $K_{1,2}$.

:::
