---
title: "Variational Characterisation of Divergence"
sources: [mit6441-3]
requires: [math/probability/information-measures/conditional-divergence-and-chain-rules]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 3 (Section 3.3, Donsker–Varadhan), in our own wording, for finite alphabets; proofs written out in steps. -->

A divergence is defined by a sum over outcomes, but it can also be written as a supremum over functions. This dual form turns a divergence into a quantity one can bound from below by exhibiting a single function, and it shows at once that divergence is convex and lower semicontinuous.

::: {#thm-donsker-varadhan .theorem name="Donsker–Varadhan"}

For distributions $P,Q$ on a finite set with $D(P\,\|\,Q)<\infty$, in nats,
$$D(P\,\|\,Q)=\sup_{f:\mathcal X\to\mathbb R}\Bigl\{E_P[f(X)]-\ln E_Q\bigl[e^{f(X)}\bigr]\Bigr\}.$$
The supremum is attained at $f=\ln\frac{dP}{dQ}$, up to an additive constant.

:::

::: {.proof}

1. ($\le$) Take $f=\ln\frac PQ$ on the support of $P$. Then $E_P[f]=D(P\,\|\,Q)$ and $E_Q[e^f]=\sum_{x:P>0}P(x)=1$, so the objective equals $D(P\,\|\,Q)$.

2. ($\ge$) Fix $f$ and define the tilted distribution $Q_f(x)=Q(x)e^{f(x)}/E_Q[e^f]$. Then
$$\ln\frac{Q_f(x)}{Q(x)}=f(x)-\ln E_Q[e^f].$$

3. Hence $E_P[f]-\ln E_Q[e^f]=E_P\bigl[\ln\frac{Q_f}{Q}\bigr]=D(P\,\|\,Q)-D(P\,\|\,Q_f)\le D(P\,\|\,Q)$, because $D(P\,\|\,Q_f)\ge0$ (@thm-gibbs-inequality). Equality iff $P=Q_f$.

:::

The proof also shows what the optimiser looks like: $Q_f=P$, so $P$ is an exponential tilt of $Q$. Reading the identity in step 3 the other way gives the *Gibbs variational principle*: for any $f$,
$$\ln E_Q[e^{f}]=\max_P\bigl\{E_P[f]-D(P\,\|\,Q)\bigr\},$$
with the maximum at $P=Q_f$. This is the same optimisation as in @thm-kl-regularised-optimum, where a reward $f$ is traded against closeness to a reference policy $Q$.

::: {#cor-change-of-measure .corollary name="Change of measure"}

For all $f$ and all $P\ll Q$,
$$E_P[f]\ \le\ D(P\,\|\,Q)+\ln E_Q\bigl[e^{f}\bigr].$$
If $f(X)-E_Q f(X)$ is sub-Gaussian under $Q$ with parameter $\sigma^2$, that is $\ln E_Q e^{t(f-E_Qf)}\le t^2\sigma^2/2$, then
$$E_P[f]-E_Q[f]\ \le\ \sqrt{2\sigma^2D(P\,\|\,Q)} .$$

:::

::: {.proof}

1. The first inequality is step 3 above rewritten.

2. Apply it to $tf$ with $t>0$: $tE_P[f]\le D(P\,\|\,Q)+\ln E_Qe^{tf}\le D(P\,\|\,Q)+tE_Q[f]+t^2\sigma^2/2$.

3. Divide by $t$: $E_P[f]-E_Q[f]\le\frac{D(P\,\|\,Q)}t+\frac{t\sigma^2}2$. Minimising over $t$ at $t=\sqrt{2D/\sigma^2}$ gives $\sqrt{2\sigma^2D}$.

:::

The corollary is the standard way to turn a divergence bound into a concentration or generalisation bound: it controls how much the mean of any sub-Gaussian statistic can move when the underlying distribution changes from $Q$ to $P$. With $f=\mathbf 1_A\cdot t$ it gives, in particular, $\operatorname{TV}$ and Pinsker-type comparisons without going through the binary divergence.

Because a supremum of functions that are linear in $P$ is convex, and a supremum of functions that are continuous in $(P,Q)$ is lower semicontinuous, @thm-donsker-varadhan gives at once that $(P,Q)\mapsto D(P\,\|\,Q)$ is jointly convex and lower semicontinuous, the two properties on which the optimisation arguments of this part rest. The mutual information inherits the dual form
$$I(X;Y)=\sup_f\Bigl\{E\bigl[f(X,Y)\bigr]-\ln E\bigl[e^{f(\bar X,Y)}\bigr]\Bigr\},$$
where $\bar X$ is an independent copy of $X$, by applying it to $P_{XY}$ and $P_XP_Y$.
