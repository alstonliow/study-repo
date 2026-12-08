---
title: "Sub-Gaussian Variables and Bernstein's Inequality"
sources: [cmu36705-2, cmu36705-3]
requires: [math/probability/limit-theorems/chernoff-bounds]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lectures 2 and 3, in our own wording. Hoeffding's lemma is in the Chernoff note; Bernstein's inequality is quoted without proof, as in the lecture. -->

A Gaussian tail is much thinner than the polynomial tail that Chebyshev's inequality gives. Many other variables, such as bounded ones, have an mgf that is dominated by a Gaussian mgf and so share the Gaussian tail; this is the class of sub-Gaussian variables.

::: {#def-sub-gaussian .definition name="Sub-Gaussian variable"}

A random variable $X$ with mean $\mu$ is *$\sigma$-sub-Gaussian* if
$$E\bigl[e^{t(X-\mu)}\bigr]\le e^{\sigma^2t^2/2}\qquad\text{for all }t\in\mathbb R.$$

:::

A $N(\mu,\sigma^2)$ variable satisfies this with equality, so the definition says that the mgf of $X-\mu$ lies below that of a Gaussian with variance $\sigma^2$.

::: {#thm-sub-gaussian-tail .theorem name="Sub-Gaussian tail"}

If $X$ is $\sigma$-sub-Gaussian with mean $\mu$, then for all $u>0$
$$\Pr(X-\mu\ge u)\le e^{-u^2/(2\sigma^2)},\qquad\Pr(|X-\mu|\ge u)\le2e^{-u^2/(2\sigma^2)}.$$

:::

::: {.proof}

1. For $t>0$, Markov's inequality applied to $e^{t(X-\mu)}$ gives $\Pr(X-\mu\ge u)\le e^{-tu}E[e^{t(X-\mu)}]\le e^{-tu+\sigma^2t^2/2}$.

2. The exponent $-tu+\sigma^2t^2/2$ is smallest at $t=u/\sigma^2$, where it equals $-u^2/(2\sigma^2)$.

3. $-X$ is also $\sigma$-sub-Gaussian, since the defining inequality holds for all real $t$. The same argument bounds the lower tail, and the union bound gives the two-sided statement.

:::

::: {#thm-sub-gaussian-sums .theorem name="Sums of sub-Gaussian variables"}

Let $X_1,\dots,X_n$ be independent, $X_i$ being $\sigma_i$-sub-Gaussian with mean $\mu_i$, and $\bar\sigma=\bigl(\tfrac1n\sum_i\sigma_i^2\bigr)^{1/2}$. Then $\frac1n\sum_i(X_i-\mu_i)$ is $\bar\sigma/\sqrt n$-sub-Gaussian, hence
$$\Pr\Bigl(\Bigl|\frac1n\sum_i(X_i-\mu_i)\Bigr|\ge t\Bigr)\le2\exp\Bigl(-\frac{nt^2}{2\bar\sigma^2}\Bigr).$$

:::

::: {.proof}

1. By independence, $E\bigl[e^{\frac tn\sum_i(X_i-\mu_i)}\bigr]=\prod_iE\bigl[e^{\frac tn(X_i-\mu_i)}\bigr]$.

2. Each factor is at most $e^{\sigma_i^2t^2/(2n^2)}$, so the product is at most $e^{t^2\sum_i\sigma_i^2/(2n^2)}=e^{t^2\bar\sigma^2/(2n)}$.

3. Apply @thm-sub-gaussian-tail with $\sigma=\bar\sigma/\sqrt n$.

:::

The variables need not be identically distributed. Compared with Chebyshev's bound, which gives a deviation of order $\sigma/\sqrt{n\delta}$ with probability $1-\delta$, the sub-Gaussian bound gives order $\sigma\sqrt{2\ln(2/\delta)/n}$: the dependence on the confidence level is logarithmic instead of polynomial.

::: {#prp-rademacher-sub-gaussian .proposition name="Rademacher variables are 1-sub-Gaussian"}

If $\varepsilon=\pm1$ with probability $\tfrac12$ each, then $E[e^{t\varepsilon}]\le e^{t^2/2}$.

:::

::: {.proof}

1. $E[e^{t\varepsilon}]=\cosh t=\sum_{k\ge0}\frac{t^{2k}}{(2k)!}$.

2. Since $(2k)!\ge2^kk!$, each term is at most $\frac{t^{2k}}{2^kk!}$, and $\sum_k\frac{(t^2/2)^k}{k!}=e^{t^2/2}$.

:::

::: {#prp-bounded-sub-gaussian .proposition name="Bounded variables are sub-Gaussian"}

If $a\le X\le b$, then $X$ is $(b-a)$-sub-Gaussian; by @lem-hoeffding it is even $(b-a)/2$-sub-Gaussian.

:::

::: {.proof}

1. Let $X'$ be an independent copy of $X$ and $\varepsilon$ a Rademacher variable independent of both. By Jensen's inequality for the convex map $x\mapsto e^{tx}$ applied to the conditional expectation over $X'$: $E[e^{t(X-E X)}]=E\bigl[e^{t(X-E[X'])}\bigr]\le E\bigl[e^{t(X-X')}\bigr]$.

2. $X-X'$ and $\varepsilon(X-X')$ have the same law, so the right side equals $E_{X,X'}\bigl[E_\varepsilon e^{t\varepsilon(X-X')}\bigr]$.

3. By @prp-rademacher-sub-gaussian applied conditionally on $(X,X')$ this is at most $E\bigl[e^{t^2(X-X')^2/2}\bigr]\le e^{t^2(b-a)^2/2}$, since $|X-X'|\le b-a$.

:::

Together with @thm-sub-gaussian-sums this gives Hoeffding's inequality for i.i.d. bounded variables with the weaker exponent $nt^2/(2(b-a)^2)$; @lem-hoeffding sharpens it to $2nt^2/(b-a)^2$.

::: {#prp-sub-gaussian-maximum .proposition name="Maximum of sub-Gaussian variables"}

If $Z_1,\dots,Z_N$ are $\sigma$-sub-Gaussian with mean zero (not necessarily independent), then
$$E\bigl[\max_{j\le N}Z_j\bigr]\le\sigma\sqrt{2\ln N}.$$

:::

::: {.proof}

1. For $t>0$, Jensen's inequality gives $\exp\bigl(tE\max_jZ_j\bigr)\le E\exp\bigl(t\max_jZ_j\bigr)$.

2. Bounding the maximum by the sum, $E\max_je^{tZ_j}\le\sum_jE[e^{tZ_j}]\le Ne^{\sigma^2t^2/2}$.

3. Taking logarithms, $E\max_jZ_j\le\frac{\ln N}{t}+\frac{\sigma^2t}{2}$; the choice $t=\sqrt{2\ln N}/\sigma$ gives the claim.

:::

The logarithmic dependence on $N$ is what makes uniform bounds over a finite class cheap (@sec-ai-learning-theory-rademacher-complexity).

::: {#thm-bernstein .theorem name="Bernstein's inequality, quoted"}

Let $X_1,\dots,X_n$ be i.i.d. with mean $\mu$, variance $\sigma^2$ and support in $[a,b]$. Then
$$\Pr\bigl(|\hat\mu-\mu|\ge t\bigr)\le2\exp\Bigl(-\frac{nt^2}{2(\sigma^2+(b-a)t)}\Bigr),$$
so with probability at least $1-\delta$, $|\hat\mu-\mu|\le4\sigma\sqrt{\ln(2/\delta)/n}+4(b-a)\ln(2/\delta)/n$.

:::

Hoeffding's bound uses only the range $b-a$, which can be a poor bound on the standard deviation. Bernstein's inequality brings in the variance as well, and up to constants is never worse. It is much sharper for a variable that is usually small and rarely large: for the fraction of observations in $(-a_n,a_n)$ with $a_n\to0$ the variance is about $a_n$, and the error is of order $\sqrt{a_n/n}$ instead of $1/\sqrt n$. A proof follows the same Chernoff method; see @sec-math-probability-limit-theorems-chernoff-bounds for the method and @sec-math-combinatorics-concentration-and-entropy-bounded-differences-inequality for functions other than averages.
