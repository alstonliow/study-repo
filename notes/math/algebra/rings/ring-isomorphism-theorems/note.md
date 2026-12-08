---
title: "Ring Isomorphism Theorems and Characteristic"
sources: [camib-grm-2]
requires: [math/algebra/rings/ideals-and-quotient-rings]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.2, in our own wording; the proofs mirror the group case. -->

The three isomorphism theorems carry over from groups with ideals in place of normal subgroups.

::: {#thm-first-isomorphism-ring .theorem name="First isomorphism theorem for rings"}

For a ring homomorphism $\varphi:R\to S$, $\ker\varphi\trianglelefteq R$, $\operatorname{im}\varphi\le S$, and
$$R/\ker\varphi\cong\operatorname{im}\varphi.$$

:::

::: {.proof}

Define $\bar\varphi(r+\ker\varphi)=\varphi(r)$. It is well defined and injective because $\varphi(r)=\varphi(s)\iff r-s\in\ker\varphi$; it is a ring homomorphism because $\varphi$ is; its image is $\operatorname{im}\varphi$.

:::

::: {#thm-second-isomorphism-ring .theorem name="Second isomorphism theorem for rings"}

Let $R\le S$ be a subring and $J\trianglelefteq S$. Then $R+J=\{r+x\}$ is a subring of $S$, $R\cap J\trianglelefteq R$, $J\trianglelefteq R+J$, and
$$\frac{R+J}{J}\cong\frac{R}{R\cap J}.$$

:::

::: {.proof}

The map $R\to(R+J)/J$, $r\mapsto r+J$, is a surjective ring homomorphism with kernel $R\cap J$; apply @thm-first-isomorphism-ring.

:::

::: {#thm-third-isomorphism-ring .theorem name="Third isomorphism theorem for rings"}

Let $I\subseteq J$ be ideals of $R$. Then $J/I\trianglelefteq R/I$ and $(R/I)/(J/I)\cong R/J$. Moreover $J\mapsto J/I$ is a bijection between ideals of $R$ containing $I$ and ideals of $R/I$.

:::

::: {.proof}

The map $R/I\to R/J$, $r+I\mapsto r+J$, is well defined (as $I\subseteq J$), surjective, with kernel $J/I$; apply the first theorem. The bijection comes from preimage under $\pi:R\to R/I$ and image under $\pi$, which preserve ideals.

:::

::: {#thm-ring-crt .theorem name="Chinese remainder theorem for rings"}

If $I,J\trianglelefteq R$ and $I+J=R$ (equivalently $x+y=1$ for some $x\in I$, $y\in J$), then
$$R/(I\cap J)\cong R/I\times R/J.$$

:::

::: {.proof}

1. $\varphi:R\to R/I\times R/J$, $r\mapsto(r+I,r+J)$ is a homomorphism with kernel $I\cap J$, so $R/(I\cap J)$ embeds in the product by @thm-first-isomorphism-ring.

2. Surjective: given $(a+I,b+J)$, put $r=ay+bx$ with $x+y=1$. Modulo $I$, $x\equiv0$ and $y=1-x\equiv1$, so $r\equiv a$; symmetrically $r\equiv b$ modulo $J$.

:::

For $R=\mathbb Z$, $I=(m)$, $J=(n)$ with $\gcd(m,n)=1$ this is the Chinese remainder theorem (@thm-crt) in ring form, $\mathbb Z/mn\cong\mathbb Z/m\times\mathbb Z/n$.

::: {#def-characteristic .definition name="Characteristic"}

The unique ring homomorphism $\iota:\mathbb Z\to R$ has kernel $(n)$ for a unique $n\ge0$, the *characteristic* of $R$. If $R$ is an integral domain, its characteristic is $0$ or a prime.

:::

::: {.proof}

If $n=ab$ with $1<a,b<n$ then $\iota(a)\iota(b)=0$ with both non-zero, impossible in an integral domain (@def-integral-domain); and $n=1$ means $R=0$.

:::
