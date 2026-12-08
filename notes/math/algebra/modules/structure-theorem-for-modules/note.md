---
title: "The Structure Theorem for Modules over a Euclidean Domain"
sources: [camib-grm-3, camib-grm-1, camib-grms-4, camib-grms-3]
requires: [math/algebra/modules/smith-normal-form]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Sections 1.6 and 3.3, in our own wording; proofs written out in steps. -->

A finitely generated module is a free module modulo relations; Smith normal form puts the relations in the simplest possible shape. The result classifies finitely generated abelian groups and, in the next note, matrices up to similarity.

::: {#thm-submodule-free-basis .theorem name="Submodules of free modules"}

Let $R$ be a Euclidean domain and $N\le R^m$. Then there is a basis $x_1,\dots,x_m$ of $R^m$ and elements $d_1\mid d_2\mid\cdots\mid d_t$ of $R$ with $d_1x_1,\dots,d_tx_t$ a basis of $N$. In particular $N$ is free of rank $\le m$.

:::

::: {.proof}

1. $R$ is Noetherian (a PID), so $N$ is finitely generated (@prp-fg-submodule-noetherian): let $N=\langle v_1,\dots,v_n\rangle$ and let $A$ be the $m\times n$ matrix with columns $v_i$.

2. By @thm-smith-normal-form there are invertible $Q,P$ with $QAP^{-1}=\operatorname{diag}(d_1,\dots,d_t,0,\dots)$.

3. The columns of $QA$ are $Qv_i$, and applying $P^{-1}$ takes combinations of columns, so $N':=QN$ is spanned by the columns of $\operatorname{diag}(d_1,\dots,d_t,0,\dots)$, i.e. by $d_1e_1,\dots,d_te_t$, which are independent. Set $x_i=Q^{-1}e_i$: this is a basis of $R^m$ with $N$ spanned by the independent elements $d_ix_i$.

:::

::: {#thm-structure-theorem .theorem name="Structure theorem for finitely generated modules"}

Let $R$ be a Euclidean domain and $M$ a finitely generated $R$-module. Then
$$M\cong R/(d_1)\oplus\cdots\oplus R/(d_t)\oplus R^{r},\qquad d_1\mid d_2\mid\cdots\mid d_t,\ d_i\text{ non-units, non-zero}.$$
The $d_i$ (up to units) and the rank $r$ are determined by $M$.

:::

::: {.proof}

1. $M$ is a quotient of $R^n$ by a submodule $N$ (@prp-fg-quotient); apply @thm-submodule-free-basis to get a basis $x_i$ of $R^n$ with $N$ spanned by $d_ix_i$ ($i\le t$).

2. Then $R^n/N\cong\bigoplus_{i\le t}R/(d_i)\oplus R^{n-t}$. Units among the $d_i$ give zero summands and are dropped; this gives the existence in the stated form (with divisibility preserved, as $d_1\mid\cdots\mid d_t$).

3. Uniqueness follows from uniqueness of the invariant factors of the presentation matrix (@thm-smith-normal-form).

:::

::: {#cor-fg-abelian-groups .corollary name="Finitely generated abelian groups"}

Every finitely generated abelian group is isomorphic to $\mathbb Z^r\oplus\mathbb Z/d_1\oplus\cdots\oplus\mathbb Z/d_t$ with $d_1\mid\cdots\mid d_t$, uniquely. A finite abelian group has $r=0$.

:::

::: {#lem-crt-modules .lemma name="Chinese remainder theorem"}

Let $R$ be Euclidean, $a=\prod p_i^{k_i}$ with $p_i$ pairwise non-associate primes. Then $R/(a)\cong\prod R/(p_i^{k_i})$.

:::

::: {.proof}

For coprime $b,c$ we have $(b)+(c)=R$ (a PID: $(b,c)=(\gcd)=R$) and $(b)\cap(c)=(bc)$, so @thm-ring-crt gives $R/(bc)\cong R/(b)\times R/(c)$. Induct on the number of prime factors.

:::

::: {#cor-primary-decomposition .corollary name="Primary decomposition"}

A finitely generated module over a Euclidean domain $R$ is $R^r\oplus\bigoplus_{i}R/(p_i^{k_i})$ with $p_i$ primes of $R$ (not necessarily distinct), unique up to order and associates.

:::

::: {#exm-abelian-groups-count .example name="Counting abelian groups"}

The number of abelian groups of order $n=\prod p^{e_p}$ is $\prod_p\pi(e_p)$, where $\pi$ is the partition function (a group of order $p^e$ is $\bigoplus\mathbb Z/p^{\lambda_i}$ with $\lambda$ a partition of $e$). For $n=12=2^2\cdot3$ there are $2\cdot1=2$: $C_{12}\cong C_4\oplus C_3$ and $C_2\oplus C_6\cong C_2\oplus C_2\oplus C_3$.

:::
