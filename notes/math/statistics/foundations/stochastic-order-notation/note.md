---
title: "Stochastic Order Notation and the Lyapunov CLT"
sources: [cmu36705-6]
requires: [math/probability/limit-theorems/limit-rules]
status: draft
---

<!-- Added 2026-12-08 from CMU 36-705 Lecture 6, in our own wording. The Lyapunov CLT is quoted without proof, as in the lecture. -->

Asymptotic statements such as "the error is of order $1/\sqrt n$" are written with the order symbols $o$ and $O$. For random sequences the same symbols are used with convergence in probability in place of convergence of numbers.

::: {#def-stochastic-order .definition name="$o_P$ and $O_P$"}

For random variables $X_n$:

- $X_n=o_P(1)$ if $\Pr(|X_n|\ge\varepsilon)\to0$ for every $\varepsilon>0$, that is, $X_n\to0$ in probability;
- $X_n=O_P(1)$ if for every $\varepsilon>0$ there is a constant $C(\varepsilon)<\infty$ with $\Pr(|X_n|\ge C(\varepsilon))\le\varepsilon$ for all large $n$ ($X_n$ is *bounded in probability*).

Also $X_n=o_P(a_n)$ means $X_n/a_n=o_P(1)$, and $X_n=O_P(a_n)$ means $X_n/a_n=O_P(1)$.

:::

For deterministic sequences these reduce to the usual $o(1)$ (the sequence tends to $0$) and $O(1)$ (it is eventually bounded). The two typical uses are, for i.i.d. $X_i$ with mean $\mu$ and finite variance, $\hat\mu_n=\frac1n\sum_iX_i$:

$$\hat\mu_n-\mu=o_P(1)\ \text{(weak law)},\qquad\hat\mu_n-\mu=O_P(1/\sqrt n)\ \text{(CLT)}.$$

::: {#prp-stochastic-order-calculus .proposition name="Calculus of $o_P$ and $O_P$"}

$o_P(1)+O_P(1)=O_P(1)$, $\;o_P(1)\,O_P(1)=o_P(1)$, $\;o_P(1)+o_P(1)=o_P(1)$ and $O_P(1)\,O_P(1)=O_P(1)$.

:::

::: {.proof}

1. A sum or product of sequences that tend to $0$ in probability tends to $0$ in probability (@prp-limits-of-sums-products), which gives the first and third rules in the case of two $o_P(1)$ terms.

2. If $X_n=O_P(1)$ and $Y_n=O_P(1)$ then, given $\varepsilon$, choose $C_X,C_Y$ with $\Pr(|X_n|\ge C_X)\le\varepsilon/2$ and $\Pr(|Y_n|\ge C_Y)\le\varepsilon/2$. The event $|X_nY_n|\ge C_XC_Y$ is contained in the union of these two events, so $X_nY_n=O_P(1)$, and likewise for sums with $C_X+C_Y$.

3. If $X_n=o_P(1)$ and $Y_n=O_P(1)$, fix $\eta>0$ and $\varepsilon>0$. Choose $C$ for $Y_n$ at level $\varepsilon$. Then $\Pr(|X_nY_n|\ge\eta)\le\Pr(|X_n|\ge\eta/C)+\varepsilon$, and the first term tends to $0$. So $\limsup_n\Pr(|X_nY_n|\ge\eta)\le\varepsilon$ for every $\varepsilon$, which means $X_nY_n=o_P(1)$.

4. A sequence that is $o_P(1)$ is also $O_P(1)$, which gives $o_P(1)+O_P(1)=O_P(1)$.

:::

Convergence in distribution implies $O_P(1)$: if $X_n\Rightarrow X$, the tails of $X_n$ are controlled by those of $X$ for large $n$. This is why $\sqrt n(\hat\mu_n-\mu)\Rightarrow N(0,\sigma^2)$ gives $\hat\mu_n-\mu=O_P(1/\sqrt n)$.

## Independent but not identically distributed

The CLT survives without identical distributions, provided no single term dominates the sum.

::: {#thm-lyapunov-clt .theorem name="Lyapunov CLT, quoted"}

Let $X_1,X_2,\dots$ be independent with means $\mu_i$ and variances $\sigma_i^2$, and $s_n^2=\sum_{i\le n}\sigma_i^2$. If
$$\lim_{n\to\infty}\frac1{s_n^3}\sum_{i=1}^nE|X_i-\mu_i|^3=0,$$
then $\frac1{s_n}\sum_{i=1}^n(X_i-\mu_i)\Rightarrow N(0,1)$.

:::

In the i.i.d. case $s_n=\sqrt n\,\sigma$ and the sum is $nE|X-\mu|^3$, so the ratio is of order $1/\sqrt n$ and the condition holds. If the third absolute moments are at most $C$ and every variance is at least $\sigma_{\min}^2$, the ratio is at most $C/(\sqrt n\,\sigma_{\min}^3)\to0$. It fails when one variable carries all the variance, say $X_1$ random and every other $X_i$ constant: then $s_n^3=\sigma_1^3$ and the sum is $E|X_1-\mu_1|^3>0$, and the sum is just $X_1$ with no averaging.

Replacing $\sigma$ by the sample standard deviation $\hat\sigma_n$ in the CLT leaves the limit $N(0,1)$ unchanged (@thm-slutsky).
