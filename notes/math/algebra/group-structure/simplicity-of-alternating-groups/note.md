---
title: "Simplicity of the Alternating Groups"
sources: [camib-grm-1]
requires: [math/algebra/group-actions/conjugacy-in-symmetric-groups]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 1.4, in our own wording; the proof follows the notes' strategy (3-cycles generate, all 3-cycles conjugate, a nontrivial normal subgroup contains one). -->

$A_5$ is simple (@thm-a5-simple); the same holds for every $A_n$, $n\ge5$, and $A_n$ gives the first infinite family of non-abelian simple groups.

::: {#lem-three-cycles-conjugate .lemma name="3-cycles in $A_n$"}

For $n\ge5$ the $3$-cycles generate $A_n$, and any two $3$-cycles are conjugate in $A_n$.

:::

::: {.proof}

1. Generation: a product of two transpositions is a product of $3$-cycles, since $(a\,b)(a\,c)=(a\,c\,b)$ and $(a\,b)(c\,d)=(a\,c\,b)(a\,c\,d)$. Elements of $A_n$ are products of an even number of transpositions (@prp-alternating-generators).

2. Conjugacy: let $\sigma,\tau$ be $3$-cycles. They are conjugate in $S_n$ (@thm-conjugacy-sn), say $\tau=g\sigma g^{-1}$. If $g$ is odd, replace it by $g(d\,e)$ where $d,e\notin\operatorname{supp}\sigma$ (possible because $n\ge5$); then $g(d\,e)$ is even and still conjugates $\sigma$ to $\tau$, since $(d\,e)$ commutes with $\sigma$.

:::

::: {#thm-an-simple .theorem name="Simplicity of $A_n$"}

$A_n$ is simple for $n\ge5$.

:::

::: {.proof}

1. Let $1\ne N\trianglelefteq A_n$. By @lem-three-cycles-conjugate it suffices to show that $N$ contains a $3$-cycle: then $N$ contains all $3$-cycles, hence $N=A_n$.

2. Pick $1\ne\sigma\in N$ and write it in disjoint cycles. We treat the cases below; in each, we build a nontrivial element of $N$ as a commutator $\sigma^{-1}\tau^{-1}\sigma\tau\in N$ with $\tau\in A_n$ (normality), or a product of such, with fewer moved points.

3. *Case 1: $\sigma$ has a cycle of length $r\ge4$*, $\sigma=(1\,2\,\dots\,r)\rho$. Take $\tau=(1\,2\,3)$. Then $\sigma^{-1}\tau\sigma\tau^{-1}\in N$ is a $3$-cycle (a direct computation; for $r=4$ it is $(1\,3\,4)$).

4. *Case 2: $\sigma$ has two disjoint $3$-cycles*, $\sigma=(1\,2\,3)(4\,5\,6)\rho$. With $\tau=(1\,2\,4)$, the element $\sigma^{-1}\tau\sigma\tau^{-1}\in N$ is a $5$-cycle, and Case 1 applies to it.

5. *Case 3: $\sigma=(1\,2\,3)\rho$ with $\rho$ a product of disjoint transpositions.* Then $\sigma^2=(1\,3\,2)\rho^2=(1\,3\,2)\in N$ is a $3$-cycle.

6. *Case 4: $\sigma$ is a product of disjoint transpositions*, $\sigma=(1\,2)(3\,4)\rho$. Take $\tau=(1\,2\,3)$; then $\pi=\sigma^{-1}\tau\sigma\tau^{-1}=(1\,4)(2\,3)\in N$. Take $\upsilon=(1\,4\,5)$ (using $n\ge5$). Then $\upsilon\pi\upsilon^{-1}=(4\,5)(2\,3)$, so $\pi\cdot\upsilon\pi\upsilon^{-1}\in N$ is a $3$-cycle on $\{1,4,5\}$.

7. These cases exhaust the cycle types of a non-identity element of $A_n$ (a lone $3$-cycle is Case 3 with $\rho=1$), so $N$ contains a $3$-cycle.

:::

For $n=4$ the argument fails: $V_4\trianglelefteq A_4$ is a proper normal subgroup (@exm-normal-subgroups-s4).
