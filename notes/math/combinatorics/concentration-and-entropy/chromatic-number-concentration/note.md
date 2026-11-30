---
title: "Concentration of the Chromatic Number of Random Graphs"
sources: [mit18226-9]
requires: [math/combinatorics/concentration-and-entropy/bounded-differences-inequality, math/combinatorics/local-lemma-and-correlation/chromatic-number-of-random-graph]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 9, Section 9.3, in our own wording; proofs written out in steps. -->
<!-- TODO: in lem-clique-lower-tail-bd the estimate E|V(H)| = n^{3-o(1)}, E|E(H)| = n^{4-o(1)} is quoted, as in the lecture. -->

::: {#thm-shamir-spencer-window .theorem name="Concentration around the mean (Shamir–Spencer 1987)"}

For every $\lambda\ge0$, $Z=\chi(G(n,p))$ satisfies $\Pr(|Z-E[Z]|\ge\lambda\sqrt{n-1})\le2e^{-2\lambda^2}$.

:::

::: {.proof}

1. Use vertex exposure: write the graph as an element of $\Omega_2\times\dots\times\Omega_n$ with $\Omega_i=\{0,1\}^{i-1}$, the edges from vertex $i$ to earlier vertices.

2. Changing the edges at one vertex $v$ changes $\chi$ by at most $1$: from a proper colouring of $G$ with $\chi(G)$ colours get one of $G'$ with $\chi(G)+1$ by giving $v$ a new colour, and symmetrically.

3. Apply @thm-bounded-differences with $n-1$ coordinates and $c_i=1$. $\blacksquare$

:::

::: {#rmk-chromatic-number-concentration-1 .remark name="Without knowing the mean"}

The window has width $O(\sqrt n)$ around the mean although the mean itself may be unknown. Heckel (2021) showed $\chi(G(n,\frac12))$ is not concentrated on any interval of length $n^c$ for $c<\frac14$, contrary to expectations; the conjecture is that the width fluctuates between $n^{1/4+o(1)}$ and $n^{1/2+o(1)}$.

:::

::: {#lem-clique-lower-tail-bd .lemma name="Clique number lower tail by bounded differences (Bollobás's original route)"}

With $k_0$ as in @lem-alpha-lower-tail, $\Pr(\omega(G(n,\tfrac12))<k_0-3)\le e^{-n^{2-o(1)}}$.

:::

::: {.proof}

1. Let $k=k_0-3$ and let $Y$ be the maximum number of edge-disjoint $k$-cliques of $G$. Changing one edge changes $Y$ by at most $1$ (changing a vertex would not: many cliques may share it).

2. By @thm-bounded-differences over the $\binom n2$ edges, $\Pr(\omega<k)=\Pr(Y=0)\le\Pr(Y-E[Y]\le-E[Y])\le\exp\bigl(-2E[Y]^2/\binom n2\bigr)\le e^{-4E[Y]^2/n^2}$.

3. It remains to show $E[Y]\ge n^{2-o(1)}$. Let $H$ be the graph whose vertices are the $k$-cliques of $G$, adjacent if they share at least two vertices; $Y=\alpha(H)$. By a second moment computation (details omitted, as in the lecture), whp $|V(H)|\sim n^{3-o(1)}$ and $|E(H)|=n^{4-o(1)}$.

4. By Caro–Wei (@thm-caro-wei) with average degree $d$, $\alpha(H)\ge|V|/(1+d)\ge|V|^2/(|V|+2|E|)$, which is $n^{6-o(1)}/n^{4-o(1)}=n^{2-o(1)}$. Alternatively keep each vertex of $H$ with probability $q$: $\alpha(H)\ge q|V|-q^2|E|$, and $q=|V|/(2|E|)$ gives $|V|^2/(4|E|)$. $\blacksquare$

:::

::: {#thm-shamir-spencer-sparse .theorem name="Four-point concentration for sparse graphs (Shamir–Spencer 1987)"}

Let $\alpha>5/6$ and $p<n^{-\alpha}$. Then there is $u=u(n,p)$ with $\Pr(u\le\chi(G(n,p))\le u+3)=1-o(1)$.

:::

::: {#lem-three-colour-small-sets .lemma name="Small sets are 3-colourable"}

Fix $\alpha>5/6$ and $C$, and let $p\le n^{-\alpha}$. Then whp every set of at most $C\sqrt n$ vertices of $G(n,p)$ induces a $3$-colourable graph.

:::

::: {.proof}

1. If not, take a smallest vertex set $T$ with $G[T]$ not $3$-colourable. Then $G[T]$ has minimum degree at least $3$: a vertex of degree $<3$ could be removed and put back with a free colour. So $G[T]$ has at least $3|T|/2$ edges.

2. By the union bound the probability that some $t$-set with $4\le t\le C\sqrt n$ spans at least $3t/2$ edges is at most
$$
\sum_{t=4}^{C\sqrt n}\binom nt\binom{t^2/2}{3t/2}p^{3t/2}\le\sum_t\Bigl(\frac{ne}t\Bigr)^t\Bigl(\frac{te}3\Bigr)^{3t/2}n^{-3\alpha t/2}\le\sum_tO\bigl(n^{1-3\alpha/2}\sqrt t\bigr)^t\le\sum_tO\bigl(n^{1-3\alpha/2+1/4}\bigr)^t,
$$
which is $o(1)$ because $1-\frac{3\alpha}2+\frac14<0$ iff $\alpha>\frac56$. $\blacksquare$

:::

::: {.proof}

*Proof of @thm-shamir-spencer-sparse.*

1. It suffices to show that for every $\varepsilon>0$ there is $u$ with $\Pr(u\le\chi\le u+3)\ge1-3\varepsilon$. Let $u$ be the least integer with $\Pr(\chi(G(n,p))\le u)>\varepsilon$.

2. Let $Y$ be the least size of a set $S$ such that $G-S$ is $u$-colourable. By vertex exposure and @thm-bounded-differences, $\Pr(Y\le E[Y]-\lambda\sqrt n)\le e^{-2\lambda^2}$ and $\Pr(Y\ge E[Y]+\lambda\sqrt n)\le e^{-2\lambda^2}$; choose $\lambda=\lambda(\varepsilon)$ with $e^{-2\lambda^2}=\varepsilon$.

3. $\varepsilon<\Pr(\chi\le u)=\Pr(Y=0)\le\Pr(Y\le E[Y]-E[Y])\le\exp(-2E[Y]^2/n)$, which forces $E[Y]\le\lambda\sqrt n$. Hence $\Pr(Y\ge2\lambda\sqrt n)\le\varepsilon$.

4. So with probability at least $1-\varepsilon$ there is $S$ with $|S|\le2\lambda\sqrt n$ and $G-S$ $u$-colourable. By @lem-three-colour-small-sets, with probability $1-o(1)$ the graph $G[S]$ is $3$-colourable, giving $\chi\le u+3$; and $\chi\ge u$ with probability at least $1-\varepsilon$ by minimality of $u$ (as $\Pr(\chi\le u-1)\le\varepsilon$).

5. All three events hold with probability at least $1-3\varepsilon$. $\blacksquare$

:::

::: {#rmk-chromatic-number-concentration-2 .remark name="Sharper results"}

Łuczak (1991) and Alon–Krivelevich (1997) refined this: $\chi(G(n,n^{-\alpha}))$ has two-point concentration for every $\alpha>1/2$.

:::

::: {#fig-chromatic-number-concentration-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0)--(6.2,0) node[right] {$\chi$};
\draw[hl] (0.3,0.02) .. controls (2.4,0.02) and (2.2,1.5) .. (3,1.5) .. controls (3.8,1.5) and (3.6,0.02) .. (5.7,0.02);
\draw[faint] (2.2,0)--(2.2,1.2); \draw[faint] (3.8,0)--(3.8,1.2);
\node[lab] at (3,-0.45) {window $u,\dots,u+3$};
\end{tikzpicture}
\end{center}
```

For sparse $G(n,p)$ the chromatic number lives in a window of four values; for dense $p$ only an $O(\sqrt n)$ window is known.

:::
