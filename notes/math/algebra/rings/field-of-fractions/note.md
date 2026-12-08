---
title: "The Field of Fractions"
sources: [camib-grm-2, camib-grms-2]
requires: [math/algebra/rings/prime-and-maximal-ideals]
status: draft
---

<!-- Added 2026-12-08 from Cambridge Part IB Groups, Rings and Modules (Chua's notes), Section 2.3, in our own wording. -->

Every integral domain sits inside a field in the way $\mathbb Z$ sits inside $\mathbb Q$, by formally allowing division by non-zero elements.

::: {#def-field-of-fractions .definition name="Field of fractions"}

Let $R$ be an integral domain. On pairs $(a,b)$ with $a,b\in R$, $b\ne0$, set $(a,b)\sim(c,d)$ iff $ad=bc$. The set of classes $\frac ab$ with
$$\frac ab+\frac cd=\frac{ad+bc}{bd},\qquad\frac ab\cdot\frac cd=\frac{ac}{bd}$$
is the *field of fractions* $\operatorname{Frac}R$; $R\to\operatorname{Frac}R$, $a\mapsto\frac a1$, is an injective homomorphism.

:::

::: {#thm-field-of-fractions .theorem name="Existence and universal property"}

$\operatorname{Frac}R$ is a field. If $\phi:R\to K$ is an injective homomorphism into a field, it extends uniquely to an injective homomorphism $\Phi:\operatorname{Frac}R\to K$, $\Phi(\frac ab)=\phi(a)\phi(b)^{-1}$.

:::

::: {.proof}

1. $\sim$ is an equivalence relation: transitivity, from $ad=bc$ and $cf=de$, gives $adf=bcf=bde$, so $d(af-be)=0$, and $d\ne0$ with no zero divisors gives $af=be$.

2. The operations are well defined (replace $(a,b)$ by $(a',b')$ with $ab'=a'b$ and check), and the field axioms are checked as for $\mathbb Q$. A non-zero element $\frac ab$ (so $a\ne0$) has inverse $\frac ba$.

3. For $\Phi$: $\phi(b)\ne0$ by injectivity, so $\phi(b)^{-1}$ exists. It is well defined: if $ad=bc$ then $\phi(a)\phi(d)=\phi(b)\phi(c)$, so $\phi(a)\phi(b)^{-1}=\phi(c)\phi(d)^{-1}$. It is a homomorphism, injective because $\operatorname{Frac}R$ is a field (@prp-kernel-ideal), and unique because $\Phi(\frac ab)\phi(b)=\phi(a)$ is forced.

:::

For $R=\mathbb Z$ we get $\mathbb Q$; for a field $F$, $\operatorname{Frac}F[X]=F(X)$, the field of rational functions. If $\phi$ is not injective, then $\ker\phi$ is a non-zero ideal and no extension need exist (for example $\mathbb Z\to\mathbb Z/p$ does not extend to $\mathbb Q$).
