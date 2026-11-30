---
title: "Hölder-Type Proofs of Density Inequalities"
sources: [mit18225-5.3]
requires: [math/combinatorics/graph-limits-and-inequalities/cauchy-schwarz-density-inequalities, math/analysis/measure-theory/integral-inequalities]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 5.3, in our own wording; proofs written out in steps. The application to independent sets in regular graphs (Kahn-Zhao via generalized Holder) is only referenced: the theorem and its entropy proof are in the note on independent sets in regular graphs. -->

::: {#thm-complete-bipartite-sidorenko .theorem name="$K_{s,t}$ is Sidorenko"}

$t(K_{s,t},W)\ge t(K_2,W)^{st}$ for all graphons $W$.

:::

::: {.proof}

1. $t(K_{s,1},W)=\int_x\bigl(\int_yW(x,y)\bigr)^s\ge\bigl(\int_{x,y}W\bigr)^s=t(K_2,W)^s$ by Jensen (Hölder with exponent $s$).

2. $t(K_{s,t},W)=\int_{y_1,\dots,y_s}\bigl(\int_x\prod_iW(x,y_i)\bigr)^t\ge\bigl(\int_{x,y_1..y_s}\prod_iW(x,y_i)\bigr)^t=t(K_{s,1},W)^t$.

3. Combine: $t(K_{s,t},W)\ge t(K_2,W)^{st}$. $\blacksquare$

:::

::: {#thm-three-edge-path-sidorenko .theorem name="The $3$-edge path is Sidorenko"}

For the path $P_4=w\,x\,y\,z$ on four vertices, $t(P_4,W)\ge t(K_2,W)^3$.

:::

::: {.proof}

1. Let $g(x)=\int_yW(x,y)$ be the degree. Then $t(P_4,W)=\int_{x,y}g(x)W(x,y)g(y)$.

2. (Lee's argument.) Write $W=\bigl(\frac W{g(x)}\bigr)^{1/3}\bigl(\frac W{g(y)}\bigr)^{1/3}\bigl(Wg(x)g(y)\bigr)^{1/3}$ and apply Hölder with three factors of exponent $3$:
$$
\int_{x,y}W\le\Bigl(\int\frac W{g(x)}\Bigr)^{1/3}\Bigl(\int\frac W{g(y)}\Bigr)^{1/3}\Bigl(\int Wg(x)g(y)\Bigr)^{1/3}.
$$

3. Since $\int_{x,y}W/g(x)=\int_x1=1$ and likewise for $y$, we get $t(K_2,W)\le t(P_4,W)^{1/3}$. $\blacksquare$

:::

::: {#thm-finner-triangle .theorem name="Generalized Hölder inequality for a triangle (Finner)"}

For measure spaces $X,Y,Z$ and measurable $f:X\times Y\to\mathbb R$, $g:X\times Z\to\mathbb R$, $h:Y\times Z\to\mathbb R$,
$$
\int_{x,y,z}f(x,y)g(x,z)h(y,z)\le\|f\|_2\|g\|_2\|h\|_2 .
$$

:::

::: {.proof}

Put $A(y)=\int_xf(x,y)^2$ and $B(z)=\int_xg(x,z)^2$.

1. Cauchy–Schwarz in $x$: $\int_xf(x,y)g(x,z)\le A(y)^{1/2}B(z)^{1/2}$, so the integral is at most $\int_{y,z}h(y,z)A(y)^{1/2}B(z)^{1/2}$.

2. Cauchy–Schwarz in $(y,z)$: this is at most $\|h\|_2\bigl(\int_{y,z}A(y)B(z)\bigr)^{1/2}=\|h\|_2\bigl(\int_yA\bigr)^{1/2}\bigl(\int_zB\bigr)^{1/2}=\|h\|_2\|f\|_2\|g\|_2$. $\blacksquare$

:::

::: {#rmk-projection-inequality .remark name="Loomis–Whitney"}

Taking $1_K(x,y,z)\le f(x,y)g(x,z)h(y,z)$ with $f,g,h$ indicators of the three projections gives $|K|^2\le|\pi_{xy}K||\pi_{xz}K||\pi_{yz}K|$ for a body $K\subseteq\mathbb R^3$. In particular a body with all three coordinate projections of area at most $1$ has volume at most $1$. More generally, if every coordinate lies in exactly $k$ of the projected index sets $I_1,\dots,I_\ell\subseteq[d]$, then $|K|^k\le\prod|\pi_{I_i}K|$.

:::

::: {#thm-generalized-holder .theorem name="Generalized Hölder inequality"}

Let $X_1,\dots,X_m$ be measure spaces, $I_1,\dots,I_\ell\subseteq[m]$ such that every $j\in[m]$ lies in exactly $k$ of the $I_i$, and $f_i:\prod_{j\in I_i}X_j\to\mathbb R$. Then
$$
\int f_1(\pi_{I_1}x)\cdots f_\ell(\pi_{I_\ell}x)\,dx\le\|f_1\|_k\cdots\|f_\ell\|_k .
$$
If all $X_j$ are probability spaces, "exactly $k$" may be weakened to "at most $k$".

:::

::: {.proof}

Generalize the three Cauchy–Schwarz steps of @thm-finner-triangle: integrate one variable at a time, applying Hölder with exponent $k$ to the $k$ factors containing that variable. $\blacksquare$

:::

::: {#cor-density-upper-bound .corollary name="Upper bound on $F$-density"}

For every graph $F$ with maximum degree at most $k$ and every graphon $W$,
$$
t(F,W)\le\|W\|_k^{e(F)}\le t(K_2,W)^{e(F)/k}.
$$

:::

::: {.proof}

Apply @thm-generalized-holder in its probability space form with one factor $W(x_i,x_j)$ per edge, each vertex in at most $k$ factors. Then $\|W\|_k^k=\int W^k\le\int W=t(K_2,W)$ as $0\le W\le1$. $\blacksquare$

:::

::: {#rmk-holder-clique-bound .remark name="Consequences and applications"}

For $F=K_r$ ($k=r-1$) this gives a new proof of $t(K_r,W)\le t(K_2,W)^{r/2}$ (@thm-max-clique-density), including $t(K_3,W)\le t(K_2,W)^{3/2}$. The Finner-type inequality with different exponents $p_i$ (each variable satisfying $\sum_{i\ni j}1/p_i=1$, or $\le1$ for probability spaces) is the tool for the Kahn–Zhao bound on independent sets in regular graphs (see @thm-kahn-zhao for the statement and an entropy proof). Using Shearer's entropy inequality instead is the topic of the next section of the lectures.

:::

::: {#fig-holder-density-inequalities-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (x) at (0,0) {$x$}; \node[small vertex] (y) at (2,0) {$y$}; \node[small vertex] (z) at (1,1.6) {$z$};
\draw (x)--(y) node[midway,below,tick] {$f$};
\draw (x)--(z) node[midway,left,tick] {$g$};
\draw (y)--(z) node[midway,right,tick] {$h$};
\node[tick] at (1,-0.9) {each variable lies in exactly $2$ factors: $L^2$ norms};
\end{tikzpicture}
\end{center}
```

The triangle case of the generalized Hölder inequality.

:::
