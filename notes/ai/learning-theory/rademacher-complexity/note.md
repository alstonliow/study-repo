---
title: "Rademacher Complexity"
sources: [cmu36705-8, cmu36705-9]
requires: [ai/learning-theory/glivenko-cantelli-classes, math/probability/limit-theorems/sub-gaussian-variables]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lectures 8 (section 5) and 9, in our own wording. The finite-class bound is proved here through the sub-Gaussian maximal inequality, which gives a slightly better constant than the lecture. -->

The VC dimension counts how many labelings a class can produce. Rademacher complexity measures instead how well the class can correlate with random signs, and it applies directly to real-valued function classes.

::: {#def-rademacher-complexity .definition name="Rademacher complexity"}

Let $\varepsilon_1,\dots,\varepsilon_n$ be i.i.d. Rademacher signs ($\pm1$ with probability $\tfrac12$), independent of the data. For a class $\mathcal F$ and points $x_1,\dots,x_n$ the *empirical Rademacher complexity* is
$$\hat R(\mathcal F;x_{1:n})=E_\varepsilon\Bigl[\sup_{f\in\mathcal F}\frac1n\sum_{i=1}^n\varepsilon_if(x_i)\Bigr],$$
and the *Rademacher complexity* is $R_n(\mathcal F)=E_X\,\hat R(\mathcal F;X_{1:n})$.

:::

The supremum measures how well some $f\in\mathcal F$ fits pure noise: a class that can fit any signs has complexity near $\sup|f|$, a single function has complexity $0$.

::: {#thm-symmetrization .theorem name="Symmetrization"}

$E\,\Delta_n(\mathcal F)\le2R_n(\mathcal F')$, where $\mathcal F'=\mathcal F\cup(-\mathcal F)$ (and $\mathcal F'=\mathcal F$ if $\mathcal F$ is closed under negation).

:::

::: {.proof}

1. Let $X'_1,\dots,X'_n$ be an independent copy (the ghost sample). Since $Ef=E[\frac1n\sum_if(X'_i)]$, Jensen's inequality for the convex function $\sup$ gives
   $$E\sup_{f}\Bigl|\frac1n\sum_i f(X_i)-Ef\Bigr|\le E\sup_f\Bigl|\frac1n\sum_i\bigl(f(X_i)-f(X'_i)\bigr)\Bigr|.$$

2. The vector $\bigl(f(X_i)-f(X'_i)\bigr)_i$ has the same law as $\bigl(\varepsilon_i(f(X_i)-f(X'_i))\bigr)_i$, since swapping $X_i$ and $X'_i$ changes the sign of the $i$-th entry and leaves the joint law unchanged. So the right side equals $E\sup_f\bigl|\frac1n\sum_i\varepsilon_i(f(X_i)-f(X'_i))\bigr|$.

3. By the triangle inequality, this is at most $E\sup_f\bigl|\frac1n\sum_i\varepsilon_if(X_i)\bigr|+E\sup_f\bigl|\frac1n\sum_i\varepsilon_if(X'_i)\bigr|$, and $\sup_f|\cdot|=\sup_{f\in\mathcal F'}(\cdot)$. Both terms equal $R_n(\mathcal F')$.

:::

::: {#thm-rademacher-finite .theorem name="Finite classes"}

If $\mathcal F=\{f_1,\dots,f_N\}$ with $\|f_j\|_\infty\le b$, then
$$\hat R(\mathcal F;x_{1:n})\le b\sqrt{\frac{2\ln N}{n}}.$$

:::

::: {.proof}

1. For fixed points, $Z_j=\frac1n\sum_i\varepsilon_if_j(x_i)$ has mean $0$. It is a sum of independent variables $\varepsilon_if_j(x_i)/n$, each $b/n$-sub-Gaussian by @prp-rademacher-sub-gaussian, so $Z_j$ is $b/\sqrt n$-sub-Gaussian by @thm-sub-gaussian-sums.

2. By @prp-sub-gaussian-maximum with $\sigma=b/\sqrt n$, $E\max_jZ_j\le\frac b{\sqrt n}\sqrt{2\ln N}$.

:::

With the negations added, $N$ becomes $2N$, so $E\Delta_n(\mathcal F)\le2b\sqrt{2\ln(2N)/n}$, in agreement with the union-bound result (@thm-uniform-finite-class) up to constants.

::: {#cor-rademacher-vc .corollary name="Rademacher bound through shatter coefficients"}

For a class $\mathcal A$ of sets, $E\,\Delta_n(\mathcal A)\le2\sqrt{\dfrac{2\ln\bigl(2s(\mathcal A,n)\bigr)}n}$. With probability at least $1-\delta$, $\Delta_n(\mathcal A)\le2\sqrt{\frac{2\ln(2s(\mathcal A,n))}n}+\sqrt{\frac{\ln(1/\delta)}{2n}}$.

:::

::: {.proof}

1. For fixed points $x_1,\dots,x_n$, the vectors $(\mathbf 1_A(x_i))_i$, $A\in\mathcal A$, take at most $s(\mathcal A,n)$ values; together with the negated class at most $2s(\mathcal A,n)$. The supremum over $\mathcal A'$ is therefore a maximum over at most $2s(\mathcal A,n)$ vectors, each with entries in $[-1,1]$.

2. @thm-rademacher-finite (whose proof only uses the number of distinct vectors) gives $\hat R\le\sqrt{2\ln(2s(\mathcal A,n))/n}$. @thm-symmetrization turns this into the bound on $E\Delta_n$.

3. Changing one $X_i$ changes $\Delta_n(\mathcal A)$ by at most $1/n$. By the bounded differences inequality (@thm-bounded-differences, upper tail with $c_i=1/n$), $\Pr(\Delta_n\ge E\Delta_n+t)\le e^{-2nt^2}$; setting this equal to $\delta$ gives the second statement.

:::

This recovers the VC theorem (@thm-vc-theorem) up to constants, with $\sqrt{\ln s(\mathcal A,n)/n}$ replacing the cruder $\sqrt{32\ln(8s/\delta)/n}$ form; with Sauer's lemma (@thm-sauer) it gives $\Delta_n=O\bigl(\sqrt{d\ln n/n}\bigr)$.

In maximum likelihood theory the Rademacher complexity of the class $\{\log p(\cdot;\tilde\theta)/p(\cdot;\theta)\}$ is what the uniform law condition for consistency asks to be small (@sec-math-statistics-point-estimation-mle-consistency).
