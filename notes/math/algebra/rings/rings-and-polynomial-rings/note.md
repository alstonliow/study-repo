---
title: "Rings and Polynomial Rings"
sources: [camib-grm-2]
requires: []
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.1, in our own wording. As in the course, all rings are commutative with $1$ unless stated. -->

Rings behave like $\mathbb Z$: we can add, subtract and multiply, but not necessarily divide. The course sorts rings by how much of $\mathbb Z$'s arithmetic they keep.

::: {#def-ring .definition name="Ring"}

A *ring* is a set $R$ with $+,\cdot$ and elements $0_R,1_R$ such that $(R,+,0)$ is an abelian group, $\cdot$ is associative with identity $1$, and the distributive laws $a(b+c)=ab+ac$, $(a+b)c=ac+bc$ hold. It is *commutative* if $ab=ba$ always. A *subring* is a subset closed under $+,-,\cdot$ containing $1$.

:::

::: {#def-unit-field .definition name="Unit, field"}

$u\in R$ is a *unit* if $uv=1$ for some $v\in R$. The units form a group $R^\times$. A *field* is a non-zero commutative ring in which every non-zero element is a unit.

:::

::: {#exm-rings-examples .example name="Examples of rings"}

$\mathbb Z,\mathbb Q,\mathbb R,\mathbb C$; $\mathbb Z/n\mathbb Z$; $\mathbb Z[i]=\{a+bi:a,b\in\mathbb Z\}$; matrix rings $M_n(F)$ (not commutative); the product $R\times S$ with componentwise operations, and the ring of functions $X\to R$ with pointwise operations. In $\mathbb Z/6\mathbb Z$ the units are $\{1,5\}$.

:::

::: {#def-polynomial-ring .definition name="Polynomial ring"}

For a ring $R$, a *polynomial* is a formal sum $f=\sum_{i\ge0}a_iX^i$ with $a_i\in R$ and finitely many non-zero. If $f\ne0$, its *degree* is the largest $n$ with $a_n\ne0$, and $f$ is *monic* if $a_n=1$. The ring $R[X]$ has the operations
$$f+g=\sum(a_i+b_i)X^i,\qquad fg=\sum_k\Bigl(\sum_{i+j=k}a_ib_j\Bigr)X^k.$$
Allowing infinitely many non-zero $a_i$ gives the power series ring $R[[X]]$; allowing negative exponents also gives the Laurent polynomials $R[X,X^{-1}]$. Iterating, $R[X_1,\dots,X_n]=R[X_1,\dots,X_{n-1}][X_n]$.

:::

::: {#prp-polynomial-units .proposition name="Units and degree"}

If $R$ has no zero divisors ($ab=0\Rightarrow a=0$ or $b=0$), then $\deg(fg)=\deg f+\deg g$ and the units of $R[X]$ are the units of $R$. Without that hypothesis, $1+rX\in R[X]$ is a unit exactly when $r$ is nilpotent.

:::

::: {.proof}

1. The top coefficient of $fg$ is $a_nb_m\ne0$ when $a_n,b_m\ne0$, which gives the degree formula.

2. If $fg=1$ then $\deg f+\deg g=0$, so both are constants, and units of $R$.

3. In $\mathbb Z/4\mathbb Z[X]$, $(1+2X)^2=1+4X+4X^2=1$, so a unit of degree $1$ exists once $R$ has nilpotents. In general, if $r^n=0$ then $(1+rX)\sum_{i<n}(-rX)^i=1-(-rX)^n=1$.

:::
