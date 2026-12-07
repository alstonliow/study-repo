---
title: "Conditional Divergence, Mutual Information and Chain Rules"
sources: [mit6441-2]
requires: [math/probability/information-measures/entropy]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 2 (Sections 2.1 to 2.4), in our own wording, for finite alphabets; proofs written out in steps. -->

Information measures are functionals of distributions, and most of their algebra comes from one operation: splitting a joint distribution into a marginal and a conditional. This note collects the chain rules that result. All alphabets are finite; the lectures prove the general case with Radon–Nikodym derivatives.

A *random transformation* (channel, Markov kernel) $P_{Y\mid X}$ from $\mathcal X$ to $\mathcal Y$ assigns to each $x$ a distribution $P_{Y\mid X=x}$ on $\mathcal Y$. It acts on a distribution $P_X$ to give the joint law $P_{XY}=P_XP_{Y\mid X}$ and the output $P_Y=P_{Y\mid X}\circ P_X$, that is $P_Y(y)=\sum_xP_{Y\mid X}(y\mid x)P_X(x)$. A deterministic map $Y=f(X)$ and an independent $Y$ are the two extremes.

::: {#def-conditional-divergence .definition name="Conditional divergence"}

For kernels $P_{Y\mid X},Q_{Y\mid X}$ and an input law $P_X$,
$$D\bigl(P_{Y\mid X}\,\|\,Q_{Y\mid X}\mid P_X\bigr)=\sum_xP_X(x)\,D\bigl(P_{Y\mid X=x}\,\|\,Q_{Y\mid X=x}\bigr)=D\bigl(P_XP_{Y\mid X}\,\|\,P_XQ_{Y\mid X}\bigr).$$

:::

::: {#thm-divergence-chain-rule .theorem name="Chain rule and monotonicity of divergence"}

For joint laws $P_{XY},Q_{XY}$:

1. $D(P_{XY}\,\|\,Q_{XY})=D(P_{Y\mid X}\,\|\,Q_{Y\mid X}\mid P_X)+D(P_X\,\|\,Q_X)$.
2. (Monotonicity) $D(P_{XY}\,\|\,Q_{XY})\ge D(P_Y\,\|\,Q_Y)$.
3. (Full chain rule) $D(P_{X^n}\,\|\,Q_{X^n})=\sum_{i=1}^nD\bigl(P_{X_i\mid X^{i-1}}\,\|\,Q_{X_i\mid X^{i-1}}\mid P_{X^{i-1}}\bigr)$.
4. (Tensorisation) For a product $Q_{X^n}=\prod_iQ_{X_i}$,
$$D\bigl(P_{X^n}\,\|\,\textstyle\prod_iQ_{X_i}\bigr)=D\bigl(P_{X^n}\,\|\,\textstyle\prod_iP_{X_i}\bigr)+\sum_iD(P_{X_i}\,\|\,Q_{X_i}),$$
so in particular $D(P_{X^n}\,\|\,\prod_iQ_{X_i})\ge\sum_iD(P_{X_i}\,\|\,Q_{X_i})$, with equality iff $P_{X^n}=\prod_iP_{X_i}$.

:::

::: {.proof}

1. $\log\frac{P_{XY}}{Q_{XY}}=\log\frac{P_{Y\mid X}}{Q_{Y\mid X}}+\log\frac{P_X}{Q_X}$; take the expectation under $P_{XY}$.

2. Apply part 1 with $X$ and $Y$ exchanged: $D(P_{XY}\,\|\,Q_{XY})=D(P_{X\mid Y}\,\|\,Q_{X\mid Y}\mid P_Y)+D(P_Y\,\|\,Q_Y)\ge D(P_Y\,\|\,Q_Y)$, since divergence is non-negative (@thm-gibbs-inequality).

3. Telescope $P_{X^n}=\prod_iP_{X_i\mid X^{i-1}}$ and the same for $Q$.

4. By part 3, the conditional term with $Q_{X_i\mid X^{i-1}}=Q_{X_i}$ is $E\bigl[\log\frac{P_{X_i\mid X^{i-1}}}{Q_{X_i}}\bigr]=E\bigl[\log\frac{P_{X_i\mid X^{i-1}}}{P_{X_i}}\bigr]+D(P_{X_i}\,\|\,Q_{X_i})$. Summing the first terms over $i$ gives $D(P_{X^n}\,\|\,\prod_iP_{X_i})$ by the same telescoping. This is $\ge0$ with equality iff $P_{X^n}$ is a product.

:::

::: {#thm-conditioning-increases-divergence .theorem name="Conditioning increases divergence"}

Let $P_Y=P_{Y\mid X}\circ P_X$ and $Q_Y=Q_{Y\mid X}\circ P_X$ (the same input law). Then
$$D(P_Y\,\|\,Q_Y)\le D\bigl(P_{Y\mid X}\,\|\,Q_{Y\mid X}\mid P_X\bigr),$$
with equality iff $D(P_{X\mid Y}\,\|\,Q_{X\mid Y}\mid P_Y)=0$.

:::

::: {.proof}

1. Let $P_{XY}=P_XP_{Y\mid X}$ and $Q_{XY}=P_XQ_{Y\mid X}$. The $X$-marginals agree, so by @thm-divergence-chain-rule part 1, $D(P_{XY}\,\|\,Q_{XY})=D(P_{Y\mid X}\,\|\,Q_{Y\mid X}\mid P_X)+0$.

2. Expanding the same quantity with $Y$ first gives $D(P_{XY}\,\|\,Q_{XY})=D(P_{X\mid Y}\,\|\,Q_{X\mid Y}\mid P_Y)+D(P_Y\,\|\,Q_Y)$. Comparing the two expansions, the claim and its equality case follow from non-negativity of the first term.

:::

Mutual information is a divergence, and the same rules apply to it.

::: {#def-conditional-mutual-information .definition name="Conditional mutual information, Markov chain"}

$$I(X;Y\mid Z)=D\bigl(P_{XY\mid Z}\,\|\,P_{X\mid Z}P_{Y\mid Z}\mid P_Z\bigr)=E_{z\sim P_Z}\bigl[I(X;Y\mid Z=z)\bigr].$$
The variables form a *Markov chain* $X\to Y\to Z$ if $P_{XYZ}=P_XP_{Y\mid X}P_{Z\mid Y}$, equivalently $X$ and $Z$ are independent given $Y$.

:::

::: {#thm-kolmogorov-identity .theorem name="Kolmogorov identity (chain rule for mutual information)"}

1. $I(X;Y\mid Z)\ge0$, with equality iff $X\to Z\to Y$.
2. $I(X,Y;Z)=I(X;Z)+I(Y;Z\mid X)=I(Y;Z)+I(X;Z\mid Y)$.
3. $I(X^n;Y)=\sum_{k=1}^nI(X_k;Y\mid X^{k-1})$.

:::

::: {.proof}

1. By definition it is an average of divergences, each $\ge0$ with equality iff $P_{XY\mid Z=z}=P_{X\mid Z=z}P_{Y\mid Z=z}$.

2. $\log\frac{P_{XYZ}}{P_{XY}P_Z}=\log\frac{P_{XZ}}{P_XP_Z}+\log\frac{P_{Y\mid XZ}}{P_{Y\mid X}}$. The expectation of the first term is $I(X;Z)$ and of the second is $I(Y;Z\mid X)$. Exchange $X,Y$ for the other form.

3. Apply part 2 repeatedly, adding one $X_k$ at a time.

:::

Taking $Y=X^n$ in part 3 and using $H(X_k\mid X^n,X^{k-1})=0$ recovers the chain rule $H(X^n)=\sum_kH(X_k\mid X^{k-1})$ for entropy. Conditioning can raise mutual information: for independent fair bits $X,Z$ and $Y=X\oplus Z$ we have $I(X;Y)=0$ but $I(X;Y\mid Z)=H(X)=\log2$; and it can lower it, since $I(X;Y\mid Y)=0$. Only on a Markov chain $X\to Y\to Z$ is the direction fixed, which is the subject of @sec-math-probability-information-measures-data-processing-inequality.
