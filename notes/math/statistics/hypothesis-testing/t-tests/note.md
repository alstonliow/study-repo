---
title: "Sample Variance and t-Tests"
sources: [mit1805-19, mit1805-22]
requires: [math/statistics/hypothesis-testing/significance-testing, math/statistics/foundations/sampling-distributions]
aliases: [math/statistics/frequentist/t-tests]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-20 from MIT 18.05 (Spring 2022), Classes 19 and 22, in our own wording; proofs written out in steps. -->

The z-test (@def-z-test) needs the true standard deviation $\sigma$. In practice $\sigma$ is unknown and is estimated from the same data; the extra randomness changes the null distribution from normal to Student's $t$.

::: {#def-one-sample-t-test .definition name="One-sample t-test"}

Let $x_1,\dots,x_n$ be independent $N(\mu,\sigma^2)$ data with $\mu$ and $\sigma$ unknown, and $H_0:\mu=\mu_0$. The *studentized mean*
$$t=\frac{\bar x-\mu_0}{s/\sqrt n}$$
has null distribution $t_{n-1}$ by @thm-normal-sample-theory. The two-sided test at level $\alpha$ rejects when $|t|\ge t_{n-1,\alpha/2}$.

:::

::: {#exm-one-sample-t-test .example name="A one-sample t-test"}

Five measurements $2.4,3.1,2.9,3.6,3.0$ have $\bar x=3.0$ and $s^2=0.185$. For $H_0:\mu=2.5$, $t=\frac{0.5}{\sqrt{0.185/5}}\approx2.60$. The critical value is $t_{4,0.025}\approx2.78$, so at level $0.05$ we do not reject $H_0$ (two-sided p-value $\approx0.060$). A z-test using $\sigma=\sqrt{0.185}$ as if it were known would have rejected: estimating $\sigma$ costs evidence.

:::

::: {#def-two-sample-t-test .definition name="Two-sample t-test, equal variances"}

Let $x_1,\dots,x_n$ be $N(\mu_x,\sigma^2)$ and $y_1,\dots,y_m$ be $N(\mu_y,\sigma^2)$, all independent, with the same unknown $\sigma$, and $H_0:\mu_x=\mu_y$. With the *pooled variance*
$$s_p^2=\frac{(n-1)s_x^2+(m-1)s_y^2}{n+m-2}\Bigl(\frac1n+\frac1m\Bigr),$$
the statistic $t=(\bar x-\bar y)/s_p$ has null distribution $t_{n+m-2}$.

:::

::: {#exm-two-sample-t-test .example name="Two groups"}

Groups $12,15,11,14,13$ and $10,12,9,11,13,11$ have means $13$ and $11$ and sample variances $2.5$ and $2$. Then $s_p^2=\frac{4\cdot2.5+5\cdot2}{9}\bigl(\frac15+\frac16\bigr)\approx0.815$ and $t=2/0.903\approx2.22$, just below $t_{9,0.025}\approx2.26$: not significant at level $0.05$ (p $\approx0.054$).

:::

::: {#rmk-t-test-variants .remark name="Other t-tests"}

If the two variances may differ, the statistic $(\bar x-\bar y)/\sqrt{s_x^2/n+s_y^2/m}$ is approximately $t$ with a data-dependent number of degrees of freedom (Welch's test). For *paired* data $(x_i,y_i)$, such as measurements on the same subject before and after a treatment, one applies the one-sample test to the differences $x_i-y_i$.

:::
