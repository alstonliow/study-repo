---
title: "Direct Products of Groups"
sources: [camia-groups-1]
requires: [math/algebra/group-basics/dihedral-groups]
status: draft
---

<!-- Added 2026-12-07 from Cambridge Part IA Groups (Chua's notes), Section 1.5, in our own wording; the $C_m\times C_n$ criterion proof is ours; proofs written out in steps. -->

Two groups can be run side by side; conversely a group is often recognised as such a product of two of its subgroups.

::: {#def-direct-product .definition name="Direct product"}

For groups $G,H$ the *direct product* $G\times H$ is the set of pairs $(g,h)$ with
$$(g_1,h_1)(g_2,h_2)=(g_1g_2,\,h_1h_2).$$
It is a group with identity $(e_G,e_H)$ and inverse $(g,h)^{-1}=(g^{-1},h^{-1})$; $|G\times H|=|G||H|$.

:::

::: {#thm-direct-product-theorem .theorem name="Direct product theorem"}

Let $H,K\le G$ with $H\cap K=\{e\}$ and $hk=kh$ for all $h\in H$, $k\in K$. Then $\phi\colon H\times K\to G$, $(h,k)\mapsto hk$, is an injective homomorphism. If moreover $|H||K|=|G|$ (for finite $G$), then $G\cong H\times K$.

:::

::: {.proof}

1. Homomorphism: $\phi((h_1,k_1)(h_2,k_2))=h_1h_2k_1k_2=h_1k_1h_2k_2=\phi(h_1,k_1)\phi(h_2,k_2)$, moving $k_1$ past $h_2$ since they commute.

2. Injective: if $hk=e$ then $h=k^{-1}\in H\cap K=\{e\}$, so $\ker\phi$ is trivial (@prp-injective-iff-trivial-kernel).

3. If $|H\times K|=|G|$, the injective map $\phi$ is a bijection of finite sets, hence an isomorphism.

:::

::: {#prp-cyclic-product .proposition name="When $C_m\times C_n$ is cyclic"}

$C_m\times C_n\cong C_{mn}$ if and only if $\gcd(m,n)=1$.

:::

::: {.proof}

1. Let $a,b$ generate $C_m,C_n$. The order of $(a,b)$ is $\operatorname{lcm}(m,n)$, since $(a,b)^k=e$ iff $m\mid k$ and $n\mid k$.

2. If $\gcd(m,n)=1$, then $\operatorname{lcm}(m,n)=mn=|C_m\times C_n|$, so $(a,b)$ generates the whole group.

3. If $\gcd(m,n)=d>1$, every element has order dividing $\operatorname{lcm}(m,n)=mn/d<mn$, so no element generates.

:::

::: {#fig-direct-products-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \i in {0,1,2}{\foreach \j in {0,1}{\node[small vertex, minimum size=8mm] (n\i\j) at (1.8*\i,1.4*\j) {\scriptsize $\i,\j$};}}
\draw[->, hl] (n00)--(n11); \draw[->, hl] (n11)--(n20); \draw[->, hl] (n20)--(n01); \draw[->, hl] (n01)--(n10); \draw[->, hl] (n10)--(n21); \draw[->, hl] (n21)--(n00);
\node[lab] at (1.8,-0.8) {$C_3\times C_2$: adding $(1,1)$ visits all $6$ elements};
\end{tikzpicture}
\end{center}
```

Since $\gcd(3,2)=1$, the element $(1,1)$ generates $C_3\times C_2\cong C_6$.

:::

::: {#exm-direct-product-klein .example name="The Klein four-group"}

$C_2\times C_2=\{e,a,b,ab\}$ has all non-identity elements of order $2$ and is not cyclic; it is often written $V_4$ or $K_4$.

:::
