---
title: "The Graphon Counting Lemma"
sources: [mit18225-4.5]
requires: [math/combinatorics/graph-limits-and-inequalities/homomorphism-density]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 4.5, in our own wording; proofs written out in steps. -->

::: {#lem-cut-norm-functions .lemma name="Reformulation of the cut norm"}

For measurable $W:[0,1]^2\to\mathbb R$,
$$
\|W\|_\square=\sup_{u,v:[0,1]\to[0,1]}\Bigl|\int_{[0,1]^2}W(x,y)u(x)v(y)\,dx\,dy\Bigr|
$$
over measurable $u,v$.

:::

::: {.proof}

1. Taking $u=1_S$, $v=1_T$ shows the right side is at least the left.

2. The integral is bilinear in $(u,v)$. With $u$ fixed, the best $v$ is $1$ where $\int W(x,y)u(x)dx>0$ and $0$ elsewhere (for the supremum of the positive part), a $\{0,1\}$-valued function; likewise for $u$ with $v$ fixed. So $u,v$ may be taken $\{0,1\}$-valued without decreasing the value, and then both sides agree. $\blacksquare$

:::

::: {#prp-triangle-counting-graphon .proposition name="Triangle counting lemma"}

For graphons $W,U$, $|t(K_3,W)-t(K_3,U)|\le3\|W-U\|_\square$.

:::

::: {.proof}

1. For kernels $W_{12},W_{13},W_{23}$ put $t(W_{12},W_{13},W_{23})=\int W_{12}(x,y)W_{13}(x,z)W_{23}(y,z)$. It is trilinear, and $t(K_3,W)=t(W,W,W)$.

2. $t(W,W,W)-t(U,W,W)=\int(W-U)(x,y)W(x,z)W(y,z)$. For each fixed $z$, $x\mapsto W(x,z)$ and $y\mapsto W(y,z)$ are functions into $[0,1]$, so by @lem-cut-norm-functions the inner integral over $x,y$ is at most $\|W-U\|_\square$ in absolute value. Integrate over $z$.

3. The same holds in the other two arguments. Writing $t(W,W,W)-t(U,U,U)$ as a telescoping sum of three differences, each changing one argument, gives the bound $3\|W-U\|_\square$. $\blacksquare$

:::

::: {#thm-graphon-counting-lemma .theorem name="Counting lemma"}

For a graph $F$ and graphons $W,U$,
$$
|t(F,W)-t(F,U)|\le e(F)\,\delta_\square(W,U).
$$

:::

::: {.proof}

1. For graphons $W_e$ indexed by edges $e$ of $F$ put $t_F(W_e:e\in E(F))=\int\prod_{ij\in E(F)}W_{ij}(x_i,x_j)$. Changing one argument from $W$ to $U$ changes the value by at most $\|W-U\|_\square$, by the argument of the triangle case (integrate out all variables except the two endpoints of that edge, fix the rest, and use @lem-cut-norm-functions).

2. Changing the $e(F)$ arguments one by one gives $|t(F,W)-t(F,U)|\le e(F)\|W-U\|_\square$.

3. For every invertible measure preserving $\phi$, $t(F,U^\phi)=t(F,U)$. Applying step 2 to $U^\phi$ and taking the infimum over $\phi$ gives the claim. $\blacksquare$

:::

::: {#cor-cut-implies-left .corollary name="Cut convergence implies left convergence"}

Every Cauchy sequence of graphons in $\delta_\square$ is left-convergent, and if $\delta_\square(W_n,W)\to0$ then $W_n$ left-converges to $W$.

:::

::: {#fig-graphon-counting-lemma-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \k/\a/\b/\c in {0/W/W/W,1/U/W/W,2/U/U/W,3/U/U/U}{
 \begin{scope}[xshift=\k*2.4cm]
 \node[small vertex] (x) at (0,0) {}; \node[small vertex] (y) at (1.2,0) {}; \node[small vertex] (z) at (0.6,1) {};
 \draw (x)--(y) node[midway,below,tick] {$\a$};
 \draw (y)--(z) node[midway,right,tick] {$\b$};
 \draw (z)--(x) node[midway,left,tick] {$\c$};
 \end{scope}}
\foreach \k in {0,1,2}{\node[tick] at (\k*2.4+1.9,0.5) {$\approx$};}
\end{tikzpicture}
\end{center}
```

Replace $W$ by $U$ on one edge at a time; each swap costs at most $\|W-U\|_\square$.

:::
