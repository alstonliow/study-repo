---
title: "The Second and Third Isomorphism Theorems"
sources: [camib-grm-1]
requires: [math/algebra/cosets-and-quotients/isomorphism-theorems]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 1.2, in our own wording; proofs written out in steps. -->

The notes prove two more isomorphism theorems for groups, mainly so that the same statements can later be formulated for rings and modules.

::: {#thm-second-isomorphism-group .theorem name="Second isomorphism theorem"}

Let $H\le G$ and $K\trianglelefteq G$. Then $HK\le G$, $H\cap K\trianglelefteq H$, $K\trianglelefteq HK$, and
$$\frac{HK}{K}\cong\frac{H}{H\cap K}.$$

:::

::: {.proof}

1. $HK$ is a subgroup: for $h_1k_1,h_2k_2\in HK$ we have $(h_1k_1)(h_2k_2)^{-1}=h_1(k_1k_2^{-1})h_2^{-1}=h_1h_2^{-1}\cdot h_2(k_1k_2^{-1})h_2^{-1}\in HK$, because $K$ is normal.

2. $K\trianglelefteq HK$ since $K\trianglelefteq G$ and $K\le HK$.

3. Define $\varphi:H\to HK/K$ by $\varphi(h)=hK$. It is a homomorphism, being the restriction of the quotient map $G\to G/K$ to $H$.

4. It is surjective: $hkK=hK$ for every $hk\in HK$.

5. Its kernel is $\{h\in H:hK=K\}=H\cap K$, so $H\cap K\trianglelefteq H$, and the first isomorphism theorem (@thm-first-isomorphism) gives $H/(H\cap K)\cong HK/K$.

:::

::: {#thm-third-isomorphism-group .theorem name="Third isomorphism theorem"}

Let $K\le L\le G$ with $K,L\trianglelefteq G$. Then $L/K\trianglelefteq G/K$ and
$$\frac{G/K}{L/K}\cong\frac{G}{L}.$$

:::

::: {.proof}

1. Define $\varphi:G/K\to G/L$ by $\varphi(gK)=gL$. It is well defined: if $gK=g'K$ then $g^{-1}g'\in K\le L$, so $gL=g'L$.

2. $\varphi$ is a surjective homomorphism, and $\ker\varphi=\{gK:g\in L\}=L/K$.

3. By the first isomorphism theorem, $L/K\trianglelefteq G/K$ and $(G/K)/(L/K)\cong G/L$.

:::

The theorems together describe the subgroups of a quotient.

::: {#thm-correspondence-group .theorem name="Correspondence theorem"}

Let $K\trianglelefteq G$. Then $L\mapsto L/K$ is a bijection from subgroups of $G$ containing $K$ to subgroups of $G/K$; it restricts to a bijection between normal subgroups.

:::

::: {.proof}

1. The inverse sends $\bar L\le G/K$ to its preimage $\pi^{-1}(\bar L)$ under the quotient map $\pi:G\to G/K$, which is a subgroup containing $\ker\pi=K$.

2. $\pi(\pi^{-1}(\bar L))=\bar L$ because $\pi$ is surjective, and $\pi^{-1}(\pi(L))=LK=L$ when $K\le L$. So the two maps are inverse.

3. Normality is preserved in both directions: $\pi^{-1}$ of a normal subgroup is normal (a preimage under a homomorphism), and $\pi(L)$ is normal for $L\trianglelefteq G$ because $\pi$ is surjective.

:::

For example, $G/K$ is simple exactly when $K$ is a maximal proper normal subgroup of $G$ (Jordan–Hölder is the iterated version of this).
