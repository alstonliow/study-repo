---
title: "Simple Groups and Groups of Small Order"
sources: [camib-grm-1, camib-grms-1]
requires: [math/algebra/group-structure/sylow-theorems, math/algebra/group-structure/simplicity-of-alternating-groups]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 1.7, and example sheet 1, in our own wording. -->

Sylow's theorems turn a group order into a short list of possible values of $n_p$; if none is compatible with simplicity, no simple group has that order.

::: {#lem-simple-sylow-embedding .lemma name="Embedding into $A_n$"}

Let $G$ be a non-abelian simple group and $H<G$ a proper subgroup of index $n$. Then $G$ embeds in $A_n$; in particular $|G|$ divides $n!/2$.

:::

::: {.proof}

1. $G$ acts on the $n$ cosets $G/H$; the kernel of the action is a normal subgroup contained in $H\ne G$, so it is trivial by simplicity, and $G\hookrightarrow S_n$.

2. The composite with the sign map $S_n\to\{\pm1\}$ has kernel $G\cap A_n$ of index $\le2$. As $G$ is simple and non-abelian, it has no normal subgroup of index $2$ (the quotient would be abelian), so the image lies in $A_n$. (This is @prp-simple-index-bound in sharper form.)

:::

::: {#prp-sylow-counting-simple .proposition name="Counting criterion"}

If $G$ is simple non-abelian, then for each prime $p$ dividing $|G|$ we have $n_p>1$, $n_p\equiv1\pmod p$, $n_p\mid|G|/p^a$, and $|G|$ divides $n_p!/2$.

:::

::: {.proof}

1. If $n_p=1$, the Sylow $p$-subgroup is normal (@cor-sylow-normal), proper and non-trivial, contradicting simplicity.

2. $n_p=|G:N_G(P)|$ and $N_G(P)\ne G$ (else $P\trianglelefteq G$), so @lem-simple-sylow-embedding applies with $n=n_p$.

:::

::: {#exm-no-simple-small .example name="Orders with no simple group"}

1. *Order $pq$, $p<q$ primes:* $n_q\mid p$ and $n_q\equiv1\pmod q$ with $p<q$ forces $n_q=1$.

2. *Order $56=2^3\cdot7$:* $n_7\in\{1,8\}$. If $n_7=8$, the Sylow $7$-subgroups have prime order so meet pairwise trivially, giving $8\cdot6=48$ elements of order $7$. The remaining $8$ elements must form the unique Sylow $2$-subgroup, which is then normal. So in every case $G$ has a proper normal subgroup.

3. *Order $60$ with $n_5=6$:* here $|G|=60$ divides $6!/2=360$, so $G$ embeds in $A_6$ with index $6$; this is the start of showing that a simple group of order $60$ is $A_5$ (sheet 1).

:::

The count in the order-$56$ case is the typical element count: when $n_p$ is forced to be large and $p$ is the biggest prime, distinct Sylow $p$-subgroups meet trivially (if $|P|=p$), so they contribute $n_p(p-1)$ elements of order $p$.
