---
title: "Thresholds for Containing a Fixed Subgraph"
sources: [mit18226-4]
requires: [math/combinatorics/probabilistic-method/second-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 4, Section 4.2, in our own wording; proofs written out in steps. -->

Thresholds are treated in general in the next note. Here we say that $q_n$ is a threshold for containing $H$ if $G(n,p_n)$ contains $H$ with probability $o(1)$ when $p_n\ll q_n$ and with probability $1-o(1)$ when $p_n\gg q_n$.

::: {#exm-first-moment-not-enough .example name="The first moment is not enough"}

Let $H$ be $K_4$ with a pendant edge attached at one vertex. It has $5$ vertices and $7$ edges, so $E[X_H]\asymp n^5p^7$ tends to infinity when $p\gg n^{-5/7}$. Yet for $n^{-5/7}\ll p\ll n^{-2/3}$ the graph $G(n,p)$ has no $K_4$ whp, hence no copy of $H\supseteq K_4$. The threshold is $n^{-2/3}$, not $n^{-5/7}$. The reason is that the densest part of $H$, the $K_4$, appears later than $H$'s expected count suggests.

:::

::: {#def-max-density .definition name="Edge-vertex ratio and maximum subgraph density"}

For a graph $H$ put $\rho(H)=e_H/v_H$, half the average degree, and
$$
m(H)=\max_{H'\subseteq H}\rho(H').
$$

:::

::: {#exm-m-of-k4-pendant .example name="Example"}

For the graph $H$ of @exm-first-moment-not-enough, $\rho(H)=7/5$, while the subgraph $K_4$ has $\rho(K_4)=6/4=3/2$. One checks that no subgraph is denser, so $m(H)=3/2$. (Goldberg 1984 computes $m(H)$ in polynomial time by network flows.)

:::

::: {#thm-bollobas-subgraph-threshold .theorem name="Threshold for a fixed subgraph (Bollobás 1981)"}

For every fixed graph $H$, $n^{-1/m(H)}$ is a threshold for $G(n,p)$ to contain $H$ as a subgraph.

:::

::: {.proof}

1. Let $H'\subseteq H$ attain $\rho(H')=m(H)$. If $p\ll n^{-1/m(H)}$ then the expected number of copies of $H'$ is $\asymp n^{v_{H'}}p^{e_{H'}}=o(1)$, since $p^{e_{H'}}\ll n^{-e_{H'}/m(H)}=n^{-v_{H'}}$. By Markov's inequality $G(n,p)$ has no copy of $H'$, hence none of $H$, whp.

2. Let $p\gg n^{-1/m(H)}$. For a labelled copy $J$ of $H$ in $K_n$ let $A_J$ be the event that $J\subseteq G(n,p)$. Write $J'\sim J$ if $J'\ne J$ and $E(J')\cap E(J)\ne\emptyset$. Then
$$
\Delta^*=\sum_{J'\sim J}\Pr(A_{J'}\mid A_J)=\sum_{J'\sim J}p^{|E(J')\setminus E(J)|}.
$$

3. Fix an overlap pattern: $J'\sim J$ shares $v_I=|V(J)\cap V(J')|$ vertices and $e_I\ge1$ edges. The shared edges span a subgraph $I'$ of $H$ with $v'\le v_I$ vertices and $e_I$ edges, and $\rho(I')\le m(H)$, so $p\gg n^{-1/m(H)}\ge n^{-v'/e_I}$. Hence $n^{v_I}p^{e_I}\ge n^{v'}p^{e_I}\gg1$.

4. The number of $J'$ with this pattern is $O(n^{v_H-v_I})$ and each has $\Pr(A_{J'}\mid A_J)=p^{e_H-e_I}$. So the pattern contributes $O(n^{v_H-v_I}p^{e_H-e_I})=O\bigl(n^{v_H}p^{e_H}/(n^{v_I}p^{e_I})\bigr)\ll n^{v_H}p^{e_H}$.

5. There are finitely many overlap patterns, so $\Delta^*\ll n^{v_H}p^{e_H}\asymp E[X_H]$, which tends to infinity because $p\gg n^{-1/m(H)}\ge n^{-v_H/e_H}$. By @lem-delta-variance, $G(n,p)$ contains $H$ whp. $\blacksquare$

:::

::: {#rmk-subgraph-thresholds-1 .remark name="Concentration"}

The proof shows that for $p\gg n^{-1/m(H)}$ the number of copies of $H$ is concentrated: $X_H\sim E[X_H]=\binom n{v_H}\frac{v_H!}{\operatorname{aut}(H)}p^{e_H}\sim\frac{n^{v_H}p^{e_H}}{\operatorname{aut}(H)}$ whp.

:::

::: {#fig-subgraph-thresholds-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[small vertex] (a) at (0,0) {}; \node[small vertex] (b) at (1.4,0) {};
\node[small vertex] (c) at (1.4,1.4) {}; \node[small vertex] (d) at (0,1.4) {};
\node[small vertex] (e) at (2.8,0) {};
\draw[hl] (a)--(b)--(c)--(d)--(a); \draw[hl] (a)--(c); \draw[hl] (b)--(d);
\draw[faint] (b)--(e);
\end{tikzpicture}
\end{center}
```

$K_4$ with a pendant edge. The densest subgraph (highlighted $K_4$, ratio $3/2$) fixes the threshold $n^{-2/3}$.

:::
