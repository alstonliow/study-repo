---
title: "Finding a GAP in a Bohr Set"
sources: [mit18225-7.10]
requires: [math/combinatorics/additive-structure/geometry-of-numbers]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 7.10, in our own wording; proofs written out in steps. -->

::: {#thm-gap-in-bohr .theorem name="Large GAP in a Bohr set"}

Let $N$ be prime. Every Bohr set $\mathrm{Bohr}(R,\varepsilon)$ in $\mathbb Z/N\mathbb Z$ of dimension $d$ and width $\varepsilon\in(0,1)$ contains a proper GAP of dimension at most $d$ and volume at least $(\varepsilon/d)^dN$.

:::

::: {.proof}

1. Let $R=\{r_1,\dots,r_d\}$, $v=(r_1/N,\dots,r_d/N)$. Then $x\in\mathrm{Bohr}(R,\varepsilon)$ iff some element of $xv+\mathbb Z^d$ lies in $[-\varepsilon,\varepsilon]^d$.

2. Let $\Lambda=\mathbb Z^d+\mathbb Zv$; each unit cube contains $N$ points of $\Lambda$ so $\det\Lambda=1/N$. Let $K=[-\varepsilon,\varepsilon]^d$, with successive minima $\lambda_1..\lambda_d$ and directional basis $b_j$, $\|b_j\|_\infty\le\lambda_j\varepsilon$.

3. Each $b_j\in x_jv+\mathbb Z^d$ for some $0\le x_j<N$. Let $L_j=\lceil1/(\lambda_jd)\rceil$. For $0\le l_j<L_j$ we have $\|\sum l_jb_j\|_\infty<\sum_j\varepsilon/d=\varepsilon$ (using $\|l_jb_j\|_\infty<\varepsilon/d$), so $\|(l_1x_1+\dots+l_dx_d)r_i/N\|\le\varepsilon$ for all $i$: the GAP $\{l_1x_1+\dots+l_dx_d\}$ lies in the Bohr set.

4. Volume: $L_1\cdots L_d\ge\frac1{\lambda_1\cdots\lambda_dd^d}\ge\frac{\operatorname{vol}K}{2^d\det\Lambda\,d^d}=\frac{(2\varepsilon)^dN}{2^dd^d}=(\varepsilon/d)^dN$ by Minkowski's second theorem.

5. Proper: if $\sum l_ix_i\equiv\sum l_i'x_i\pmod N$ then $b=\sum(l_i-l_i')b_i\in\mathbb Z^d$ has $\|b\|_\infty\le\sum_i\|b_i\|_\infty L_i\le\sum_i\lambda_i\varepsilon\cdot\frac1{\lambda_id}\cdot(1+\ldots)<1$ in the sense of step 3, so $b=0$ and, as $b_1..b_d$ is a basis, $l_i=l_i'$. $\blacksquare$

:::

::: {#fig-gap-in-bohr-set-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\draw[cell frame] (-1.5,-1.5) rectangle (1.5,1.5);
\foreach \i in {-2,...,2}{\foreach \j in {-2,...,2}{\node[dot] at ({\i*0.5+\j*0.2},{\j*0.55-\i*0.1}) {};}}
\draw[hl] (-0.4,-0.4) rectangle (0.4,0.4);
\node[tick] at (0,-1.9) {a box $[-\varepsilon,\varepsilon]^d$ contains a GAP of lattice points};
\end{tikzpicture}
\end{center}
```

The Bohr set is a box in the lattice $\mathbb Z^d+\mathbb Zv$; short independent lattice vectors generate a GAP inside it.

:::
