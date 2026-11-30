---
title: "Jacobi's Triple Product Identity"
sources: [mit18212-21, mit18212-22]
requires: [math/combinatorics/partitions/pentagonal-number-theorem]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.212 (Spring 2019), Lectures 21-22, in our own wording. The lecture proves the identity by a bijection on shifted diagrams; the proof is not yet written here. -->

::: {#thm-jacobi-triple .theorem name="Jacobi's triple product identity (1829)"}

$$
\prod_{n\ge1}(1-q^{2n})(1+q^{2n-1}z)(1+q^{2n-1}z^{-1})=\sum_{r=-\infty}^{\infty}q^{r^2}z^r .
$$

:::

<!-- TODO: proof. Lecture 21 reduces it (q -> q^{1/2}, z -> qz) to
  prod (1+z q^n)(1+z^{-1} q^{n-1}) = (sum_r z^r q^{r(r+1)/2}) * prod 1/(1-q^n),
Lecture 22 proves this by a bijection (a, b, mu, nu) -> (r, lambda): mu, nu are partitions into a and b distinct parts drawn as shifted diagrams; transpose nu and remove its diagonal, glue it to mu along the diagonal and chop off |a-b| columns (or a triangle of size r(r+1)/2). -->

::: {#cor-pentagonal-from-jacobi .corollary name="The pentagonal number theorem"}

Substituting $z=-x^{1/2}$ and $q=x^{3/2}$ in @thm-jacobi-triple gives $\prod_{n\ge1}(1-x^n)=\sum_r(-1)^rx^{r(3r+1)/2}$, i.e. @thm-pentagonal.

:::

::: {.proof}

1. On the left, $q^{2n}=x^{3n}$, $q^{2n-1}z=-x^{(3(2n-1)+1)/2}=-x^{3n-1}$ and $q^{2n-1}z^{-1}=-x^{(3(2n-1)-1)/2}=-x^{3n-2}$.

2. So the left side is $\prod_n(1-x^{3n})(1-x^{3n-1})(1-x^{3n-2})=\prod_{m\ge1}(1-x^m)$.

3. On the right, $q^{r^2}z^r=(-1)^rx^{(3r^2+r)/2}$. Replacing $r$ by $-r$ gives the form $\sum_r(-1)^rx^{r(3r-1)/2}$. $\blacksquare$

:::

::: {#rmk-jacobi-gauss .remark name="Gauss's cube formula"}

Other specializations give Gauss's identity $\prod(1-q^n)^3=\sum_{m\ge0}(-1)^m(2m+1)q^{m(m+1)/2}$ (the lecture states it as $\sum_{m\in\mathbb Z}(-1)^m m\,q^{m(m+1)/2}$ up to the indexing of the sum). We do not use it.

:::
