---
title: "The Hook Walk Proof of the Hook Length Formula"
sources: [mit18212-5, mit18212-6]
requires: [math/combinatorics/young-tableaux/hook-length-formula]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 5-6, in our own wording (proof of Greene, Nijenhuis and Wilf, 1979); proofs written out in steps. -->

The proof of @thm-hook-length is by induction on $n$ using @prp-syt-recurrence. It reduces to showing that certain numbers are the probabilities of a random process.

::: {#def-hook-walk .definition name="Hook walk"}

Let $\lambda\vdash n$. A *hook walk* starts at a uniformly random box $u_0$ of $\lambda$. From a box $u$ it jumps to a box chosen uniformly among the $h(u)-1$ other boxes of the hook of $u$ (the boxes to the right of $u$ and below $u$). It stops when it reaches a corner ($h=1$).

:::

::: {#fig-hook-walk-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,-0.60) rectangle (0.60,0.00);
\node[lab] at (0.30,-0.30) {$8$};
\draw[hl cell] (0.60,-0.60) rectangle (1.20,0.00);
\node[lab] at (0.90,-0.30) {$7$};
\draw[cell frame] (1.20,-0.60) rectangle (1.80,0.00);
\node[lab] at (1.50,-0.30) {$5$};
\draw[cell frame] (1.80,-0.60) rectangle (2.40,0.00);
\node[lab] at (2.10,-0.30) {$4$};
\draw[cell frame] (2.40,-0.60) rectangle (3.00,0.00);
\node[lab] at (2.70,-0.30) {$1$};
\draw[cell frame] (0.00,-1.20) rectangle (0.60,-0.60);
\node[lab] at (0.30,-0.90) {$6$};
\draw[cell frame] (0.60,-1.20) rectangle (1.20,-0.60);
\node[lab] at (0.90,-0.90) {$5$};
\draw[cell frame] (1.20,-1.20) rectangle (1.80,-0.60);
\node[lab] at (1.50,-0.90) {$3$};
\draw[cell frame] (1.80,-1.20) rectangle (2.40,-0.60);
\node[lab] at (2.10,-0.90) {$2$};
\draw[cell frame] (0.00,-1.80) rectangle (0.60,-1.20);
\node[lab] at (0.30,-1.50) {$5$};
\draw[hl cell] (0.60,-1.80) rectangle (1.20,-1.20);
\node[lab] at (0.90,-1.50) {$4$};
\draw[cell frame] (1.20,-1.80) rectangle (1.80,-1.20);
\node[lab] at (1.50,-1.50) {$2$};
\draw[hl cell] (1.80,-1.80) rectangle (2.40,-1.20);
\node[lab] at (2.10,-1.50) {$1$};
\draw[cell frame] (0.00,-2.40) rectangle (0.60,-1.80);
\node[lab] at (0.30,-2.10) {$2$};
\draw[cell frame] (0.60,-2.40) rectangle (1.20,-1.80);
\node[lab] at (0.90,-2.10) {$1$};
\draw[->,hl] (0.90,-0.30) -- (0.90,-1.50);
\draw[->,hl] (0.90,-1.50) -- (2.10,-1.50);
\end{tikzpicture}
\end{center}
```

A hook walk on the shape $(5,4,4,2)$ (boxes show hook lengths): from the box $(1,2)$ it jumps down to $(3,2)$ and then right to the corner $(3,4)$, where it stops.

:::

::: {#lem-hook-reduction .lemma name="Reduction to a probability"}

Assume the formula $f^\mu=|\mu|!/H(\mu)$ holds for all diagrams with fewer boxes than $\lambda$. Then it holds for $\lambda$ provided that, for every corner $v$ of $\lambda$, the hook walk ends at $v$ with probability
$$
p(v)=\frac{1}{n}\,\frac{H(\lambda)}{H(\lambda-v)} .
$$

:::

::: {.proof}

1. The walk always ends at some corner, so $\sum_vp(v)=1$, i.e. $\dfrac{n!}{H(\lambda)}=\sum_v\dfrac{(n-1)!}{H(\lambda-v)}$.

2. By induction the right side is $\sum_vf^{\lambda-v}$, which equals $f^\lambda$ by @prp-syt-recurrence. $\blacksquare$

:::

::: {#lem-weighted-paths .lemma name="Weighted lattice paths in a grid"}

Let $x_1,\dots,x_k,y_1,\dots,y_\ell>0$. In a grid with rows $1,\dots,\ell+1$ and columns $1,\dots,k+1$ give the box $(i,j)$ with $i\le\ell,\ j\le k$ the weight $\frac1{x_j+y_i}$, the box $(\ell+1,j)$ with $j\le k$ the weight $\frac1{x_j}$, the box $(i,k+1)$ with $i\le\ell$ the weight $\frac1{y_i}$, and the corner $(\ell+1,k+1)$ the weight $1$. The sum over all paths from $(1,1)$ to $(\ell+1,k+1)$ with unit steps right or down, of the product of the weights of all boxes on the path, is
$$
\frac1{x_1\cdots x_k\,y_1\cdots y_\ell}.
$$

:::

::: {.proof}

1. Induct on $k+\ell$. If $k=0$ or $\ell=0$ there is one path, along the last column or last row, with the stated product.

2. For $k,\ell\ge1$ the first step goes right or down. The remaining sums are the same quantity for the grid without the first column (variables $x_2,\dots,x_k,y_1,\dots,y_\ell$) or without the first row, so the total is
$$
\frac1{x_1+y_1}\left(\frac1{x_2\cdots x_k\,y_1\cdots y_\ell}+\frac1{x_1\cdots x_k\,y_2\cdots y_\ell}\right)=\frac1{x_1+y_1}\cdot\frac{x_1+y_1}{x_1\cdots x_k\,y_1\cdots y_\ell}. \qquad\blacksquare
$$

:::

::: {#lem-hook-walk-sum .lemma name="Weighted hook walks"}

With the same weights, the sum over all *jump paths* from any box to $(\ell+1,k+1)$ (each jump moves right in a row or down in a column by any positive amount), of the product of the weights of the boxes visited, is
$$
\prod_{j=1}^{k}\Bigl(1+\frac1{x_j}\Bigr)\prod_{i=1}^{\ell}\Bigl(1+\frac1{y_i}\Bigr).
$$

:::

::: {.proof}

1. A jump path visits a set of rows $I$ and a set of columns $J$, both containing the last row and column. Deleting the unvisited rows and columns turns the path into a unit-step path of the subgrid, starting in its top-left box.

2. The weight of a box depends only on its row variable and column variable, so the subgrid has the weights of @lem-weighted-paths with the variables $x_j$ ($j\in J$) and $y_i$ ($i\in I$). Conversely every unit-step path in such a subgrid is a jump path of the big grid.

3. Summing over $I$ and $J$ and applying @lem-weighted-paths to each subgrid gives $\sum_{I,J}\prod_{j\in J}\frac1{x_j}\prod_{i\in I}\frac1{y_i}$, which is the product above. $\blacksquare$

:::

::: {#thm-hook-walk .theorem name="Hook walk probabilities"}

For every corner $v$ of $\lambda$ the hook walk ends at $v$ with probability $p(v)=\dfrac1n\dfrac{H(\lambda)}{H(\lambda-v)}$. Consequently @thm-hook-length holds.

:::

::: {.proof}

1. Let $v=(r,c)$. A walk ending at $v$ only moves right and down, so it stays in the rectangle of rows $\le r$ and columns $\le c$. A walk $u_0\to\dots\to u_m=v$ has probability $\frac1n\prod_{t<m}\frac1{h(u_t)-1}$.

2. Put $x_j=h(r,j)-1$ for $j<c$ and $y_i=h(i,c)-1$ for $i<r$. By @prp-hook-rectangle applied to the corners $(i,j),(i,c),(r,j),(r,c)$ and $h(r,c)=1$ we get $h(i,j)-1=x_j+y_i$ for $i<r,\ j<c$. The boxes $(r,j)$ and $(i,c)$ have $h-1$ equal to $x_j$ and $y_i$. So the factors $\frac1{h-1}$ are exactly the weights of @lem-weighted-paths, except that $v$ itself contributes no factor, matching its weight $1$.

3. Sum over all walks and all starting boxes. By @lem-hook-walk-sum the total is $\dfrac1n\prod_{j<c}\dfrac{h(r,j)}{h(r,j)-1}\prod_{i<r}\dfrac{h(i,c)}{h(i,c)-1}$.

4. Removing $v$ lowers by one the hook length of every other box in row $r$ and column $c$ and changes no other hook length, and $h(v)=1$. Hence $H(\lambda)/H(\lambda-v)=\prod_{j<c}\frac{h(r,j)}{h(r,j)-1}\prod_{i<r}\frac{h(i,c)}{h(i,c)-1}$, which gives $p(v)$.

5. By @lem-hook-reduction and induction (the cases $n\le1$ are clear), $f^\lambda=n!/H(\lambda)$. $\blacksquare$

:::

::: {#exm-hook-walk-21 .example name="Shape (2,1)"}

$n=3$, $H=3\cdot1\cdot1=3$. The corners are $(1,2)$ and $(2,1)$, with $H(\lambda-v)=2$ for both, so $p(v)=\frac13\cdot\frac32=\frac12$ each. Indeed the walk starting at $(1,1)$ goes to either corner with probability $\frac12$.

:::
