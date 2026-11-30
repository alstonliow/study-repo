---
title: "The Polynomial Method for Cap Sets"
sources: [mit18225-6.5]
requires: [math/combinatorics/fourier-and-roth/roth-in-the-finite-field-model]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Section 6.5, in our own wording; proofs written out in steps (presentation after Tao). Exercises (tricolour sum-free sets, sunflowers) are not included. -->

::: {#thm-cap-set-polynomial .theorem name="Cap set bound (Croot–Lev–Pach, Ellenberg–Gijswijt)"}

Every $3$-AP-free subset of $\mathbb F_3^n$ has size $O(2.76^n)$. For every odd prime $p$ there is $c_p<p$ with $|A|\le3c_p^n$ for $3$-AP-free $A\subseteq\mathbb F_p^n$.

:::

::: {#def-slice-rank .definition name="Slice rank"}

A function $F:A\times A\times A\to\mathbb F$ has *slice rank $1$* if it is nonzero and of the form $f(x)g(y,z)$, $f(y)g(x,z)$ or $f(z)g(x,y)$. The *slice rank* of $F$ is the least $k$ such that $F$ is a sum of $k$ functions of slice rank $1$ (the usual rank for a matrix $A\times A\to\mathbb F$ uses $f(x)g(y)$).

:::

::: {#lem-slice-rank-trivial .lemma name="Trivial upper bound"}

Every $F:A\times A\times A\to\mathbb F$ has slice rank at most $|A|$.

:::

::: {.proof}

$F=\sum_{a\in A}\delta_a(x)F(a,y,z)$, a sum of $|A|$ functions of the form $f(x)g(y,z)$. $\blacksquare$

:::

::: {#lem-large-support-vector .lemma name="Vector with large support"}

Every $k$-dimensional subspace of $\mathbb F^n$ contains a vector with at least $k$ nonzero coordinates.

:::

::: {.proof}

Take a $k\times n$ matrix $M$ whose rows span the subspace; it has an invertible $k\times k$ submatrix on columns $S$. So for any $z\in\mathbb F^S$ some combination of rows has $S$-coordinates $z$; choose all coordinates of $z$ nonzero. $\blacksquare$

:::

::: {#lem-slice-rank-diagonal .lemma name="Slice rank of a diagonal"}

If $F(x,y,z)\ne0$ exactly when $x=y=z$, then $F$ has slice rank exactly $|A|$.

:::

::: {.proof}

1. By @lem-slice-rank-trivial the slice rank is at most $|A|$. Suppose $F$ is a sum of $m_1$ terms $f(x)g(y,z)$, $m_2$ terms $f(y)g(x,z)$ and $m_3$ terms $f(z)g(x,y)$.

2. By @lem-large-support-vector there is $h:A\to\mathbb F$ with $\sum_zf(z)h(z)=0$ for the $f$ of all $m_3$ terms of the third type (a subspace of codimension $\le m_3$), and $|\operatorname{supp}h|\ge|A|-m_3$.

3. Put $G(x,y)=\sum_zF(x,y,z)h(z)$. The third type terms vanish; each remaining term is a matrix of rank $\le1$ (e.g. $f(x)\sum_zg(y,z)h(z)$), so $\operatorname{rank}G\le m_1+m_2$.

4. But $G$ is diagonal with entries $F(x,x,x)h(x)$, so $\operatorname{rank}G=|\operatorname{supp}h|\ge|A|-m_3$. Hence $m_1+m_2+m_3\ge|A|$. $\blacksquare$

:::

::: {#lem-slice-rank-sum-zero .lemma name="Slice rank of $1_{x+y+z=0}$"}

Let $F:A\times A\times A\to\mathbb F_3$, $F=1_{x+y+z=0}$, with $A\subseteq\mathbb F_3^n$. Then the slice rank of $F$ is at most $3\sum_{a+b+c=n,\ b+2c\le2n/3}\frac{n!}{a!\,b!\,c!}$.

:::

::: {.proof}

1. In $\mathbb F_3$, $1-t^2$ is $1$ if $t=0$ and $0$ otherwise, so $F(x,y,z)=\prod_{i=1}^n\bigl(1-(x_i+y_i+z_i)^2\bigr)$, a polynomial of degree $2n$ in $3n$ variables.

2. Expand it into monomials $x^{i}y^{j}z^{k}=\prod x_l^{i_l}y_l^{j_l}z_l^{k_l}$ with all exponents in $\{0,1,2\}$ (each variable has degree at most $2$ in each factor $(x_l+y_l+z_l)^2$). Total degree $\le2n$ means that at least one of $\sum i_l,\sum j_l,\sum k_l$ is at most $\frac{2n}3$.

3. Group monomials by which of the three sums is small. A monomial with $\sum i_l\le\frac{2n}3$ equals $x^i\cdot(y^jz^k)$, of slice rank at most $1$ after collecting terms with the same $x^i$; so the first group has slice rank at most the number of monomials $x^i$ with $\sum i_l\le2n/3$. Counting by the numbers $a,b,c$ of exponents equal to $0,1,2$ gives $\binom{n}{a,b,c}$ monomials with $b+2c\le2n/3$. The same for $y$ and $z$. $\blacksquare$

:::

::: {#lem-trinomial-estimate .lemma name="Trinomial estimate"}

$\sum_{a+b+c=n,\ b+2c\le2n/3}\frac{n!}{a!b!c!}\le2.76^n$.

:::

::: {.proof}

The sum is the total coefficient of $x^k$, $k\le2n/3$, in $(1+x+x^2)^n$. For $x\in(0,1]$ each such term satisfies $x^k\ge x^{2n/3}$, so the sum is at most $(1+x+x^2)^n/x^{2n/3}$. At $x=0.6$ this is $\le2.76^n$. (The optimum $x=(\sqrt{33}-1)/8$ gives $2.7551^n$.) $\blacksquare$

:::

::: {.proof name="Proof of @thm-cap-set-polynomial"}

1. For $3$-AP-free $A$ define $F:A^3\to\mathbb F_3$, $F=1_{x+y+z=0}$. Since $x+y+z=0$ iff $x,y,z$ is a $3$-AP (possibly trivial), $F(x,y,z)\ne0$ iff $x=y=z$.

2. By @lem-slice-rank-diagonal $F$ has slice rank $|A|$; by @lem-slice-rank-sum-zero and @lem-trinomial-estimate its slice rank is at most $3\cdot2.76^n$. Hence $|A|\le3\cdot2.76^n$. $\blacksquare$

:::

::: {#rmk-polynomial-method-open .remark name="Scope and open problems"}

The bound $2.755^n$ is the true asymptotics of this sum and is tight for *tricoloured sum-free sets* (Blasiak et al.; Kleinberg et al.), though not known to be tight for cap sets. The method is specific to finite fields: it is open whether there is $c<5$ with $O(c^n)$ for $4$-AP-free subsets of $\mathbb F_5^n$, and whether corner-free sets in $\mathbb F_2^n\times\mathbb F_2^n$ have size $O(c^{2n})$, $c<2$. Behrend's construction rules out power-saving bounds in $\mathbb Z$.

:::

::: {#fig-polynomial-method-cap-sets-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a) at (0,0) {$f(x)\,g(y,z)$};
\node[box] (b) at (3.2,0) {$f(y)\,g(x,z)$};
\node[box] (c) at (6.4,0) {$f(z)\,g(x,y)$};
\node[tick] at (3.2,-0.9) {the three kinds of slice rank $1$ functions};
\node[tick] at (3.2,-1.5) {the diagonal $x=y=z$ on $A$ needs $|A|$ of them};
\end{tikzpicture}
\end{center}
```

Slice rank: a diagonal tensor on $A^3$ cannot be written with fewer than $|A|$ slices.

:::
