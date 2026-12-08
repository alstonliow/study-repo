---
title: "Sums of Squares"
sources: []
requires: [math/discrete/number-theory/modular-arithmetic]
status: draft
---

<!-- Added 2026-12-08 in our own words for the CSES practice mapping. No single source; TODO: add a source if one is integrated later. -->

Which integers are sums of two, three or four squares has a complete answer.

::: {#thm-sum-two-squares .theorem name="Sums of two squares"}

A positive integer $n$ is a sum of two squares of integers if and only if every prime $p\equiv3\pmod 4$ divides $n$ to an even power.

:::

::: {#thm-sum-four-squares .theorem name="Lagrange's four-square theorem"}

Every non-negative integer is a sum of four squares of integers.

:::

The identity $(a^2+b^2+c^2+d^2)(w^2+x^2+y^2+z^2)=A^2+B^2+C^2+D^2$ with $A=aw+bx+cy+dz$, $B=ax-bw+cz-dy$, $C=ay-bz-cw+dx$, $D=az+by-cx-dw$ reduces the theorem to primes; a prime is handled by finding $x^2+y^2+1\equiv0\pmod p$ and descending.

::: {#prp-sum-three-squares .proposition name="Three squares"}

A non-negative integer is a sum of three squares if and only if it is not of the form $4^a(8b+7)$ (Legendre).

:::

::: {#exm-sum-squares-algorithm .example name="Finding a representation"}

For $n\le10^7$ or so, a search over $a\le b\le\sqrt n$ and a check that $n-a^2-b^2$ is a sum of two squares is fast enough: for each $(a,b)$ test the remainder $r=n-a^2-b^2$ with a precomputed table of values $c^2+d^2$. Since the three-square test is closed-form, reduce $n$ by $4$ while it is divisible by $4$, and note that numbers of the form $4^a(8b+7)$ need exactly four squares.

:::

A *triangular number* is $T_k=k(k+1)/2$. Writing $8n+3=(2a+1)^2+(2b+1)^2+(2c+1)^2$ shows that every $n$ is a sum of three triangular numbers (Gauss), by the three-square theorem, because $8n+3\equiv3\pmod 8$ is never of the excluded form.
