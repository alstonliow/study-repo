---
title: "Semidirect Products"
sources: [camib-grm-1, camib-grms-1]
requires: [math/algebra/group-structure/second-and-third-isomorphism-theorems, math/algebra/group-basics/direct-products]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules example sheet 1 (Q5, Q11), in our own wording; the lecture notes only mention the construction. -->

A direct product $N\times H$ needs both factors normal. Letting $H$ act on $N$ by automorphisms gives a larger family of groups with the same pieces; it is how non-abelian groups of order $pq$ arise.

::: {#def-semidirect-product .definition name="Semidirect product"}

Let $N,H$ be groups and $\varphi:H\to\operatorname{Aut}(N)$ a homomorphism. On the set $N\times H$ define
$$(n_1,h_1)\bullet(n_2,h_2)=\bigl(n_1\cdot\varphi(h_1)(n_2),\;h_1h_2\bigr).$$
The result is the *semidirect product* $N\rtimes_\varphi H$.

:::

::: {#prp-semidirect-product-properties .proposition name="Properties"}

$N\rtimes_\varphi H$ is a group. Identifying $N$ with $\{(n,e)\}$ and $H$ with $\{(e,h)\}$: both are subgroups, $N\trianglelefteq N\rtimes_\varphi H$, $NH=G$, $N\cap H=\{e\}$, and conjugation by $h$ on $N$ is $\varphi(h)$. If $\varphi$ is trivial this is the direct product.

:::

::: {.proof}

1. Associativity: both $\bigl((n_1,h_1)\bullet(n_2,h_2)\bigr)\bullet(n_3,h_3)$ and $(n_1,h_1)\bullet\bigl((n_2,h_2)\bullet(n_3,h_3)\bigr)$ equal $\bigl(n_1\varphi(h_1)(n_2)\varphi(h_1h_2)(n_3),h_1h_2h_3\bigr)$, using that $\varphi$ is a homomorphism and each $\varphi(h)$ is an automorphism.

2. The identity is $(e,e)$ and the inverse of $(n,h)$ is $(\varphi(h^{-1})(n^{-1}),h^{-1})$.

3. $(n,e)\bullet(n',e)=(nn',e)$ and $(e,h)\bullet(e,h')=(e,hh')$, so both are subgroups. $(n,h)=(n,e)\bullet(e,h)$, so $NH=G$, and $N\cap H=\{(e,e)\}$ is clear.

4. $(e,h)\bullet(n,e)\bullet(e,h)^{-1}=(\varphi(h)(n),e)$, so $H$ acts on $N$ by $\varphi$. In particular conjugation preserves $N$. $N$ is the kernel of the projection $(n,h)\mapsto h$, a homomorphism onto $H$; hence $N\trianglelefteq G$.

:::

::: {#prp-internal-semidirect .proposition name="Recognising a semidirect product"}

If $N\trianglelefteq G$, $H\le G$, $NH=G$ and $N\cap H=\{e\}$, then $G\cong N\rtimes_\varphi H$ with $\varphi(h)(n)=hnh^{-1}$. If also $H\trianglelefteq G$, then $G\cong N\times H$.

:::

::: {.proof}

1. Every $g\in G$ is uniquely $nh$: existence from $NH=G$; if $nh=n'h'$ then $n'^{-1}n=h'h^{-1}\in N\cap H=\{e\}$.

2. The map $(n,h)\mapsto nh$ is a bijection, and $(n_1h_1)(n_2h_2)=n_1(h_1n_2h_1^{-1})h_1h_2$, which is the product in @def-semidirect-product.

3. If $H$ is also normal, $nhn^{-1}h^{-1}\in N\cap H=\{e\}$ (the first factor of $n\cdot hn^{-1}h^{-1}$ is in $N$ and the second in $N$ as $N$ is normal; in the other grouping both lie in $H$), so $\varphi$ is trivial.

:::

::: {#exm-nonabelian-pq .example name="A non-abelian group of order $pq$"}

Let $q\mid p-1$ for primes $p,q$. $\operatorname{Aut}(C_p)\cong C_{p-1}$ has an element $\alpha$ of order $q$, so $\varphi:C_q\to\operatorname{Aut}(C_p)$, $\varphi(h)=\alpha^{k}$ for $h=g^k$, is non-trivial. Then $C_p\rtimes_\varphi C_q$ has order $pq$ and is non-abelian. For $p=7,q=3$ this gives the non-abelian group of order $21$; for $q=2$ it is the dihedral group $D_{2p}$ (@def-dihedral-group).

:::
