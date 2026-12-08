---
title: "Learning Markov Random Fields"
sources: [cs228-9]
requires: [ai/graphical-models/markov-random-fields, ai/graphical-models/metropolis-hastings, math/statistics/glm/exponential-family-inference]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS228 (Ermon's notes), "Learning in undirected models", in our own wording. -->

In a Bayesian network, maximum likelihood is count and normalise (@thm-count-normalize-mle), because each table is normalised separately. An MRF has one global constant $Z$, and that single term is what makes learning hard.

::: {#def-log-linear-mrf .definition name="Log-linear form of an MRF"}

Writing $\theta$ for the vector of all $\log\phi_c(x'_c)$ and $f(x)$ for the vector of indicators $\mathbf 1[x_c=x'_c]$, an MRF is the exponential family
$$
p(x;\theta)=\frac{\exp(\theta^\top f(x))}{Z(\theta)},\qquad Z(\theta)=\sum_x\exp(\theta^\top f(x)).
$$

:::

For a dataset $D$ the average log-likelihood is $\frac1{|D|}\sum_{x\in D}\theta^\top f(x)-\log Z(\theta)$. Its first term is linear in $\theta$; the second does not split over data and is hard even to evaluate.

::: {#prp-mrf-gradient .proposition name="Gradient of the log-likelihood"}

$\nabla_\theta\log Z(\theta)=\mathbb E_{p(\cdot;\theta)}[f(x)]$ and $\nabla^2_\theta\log Z(\theta)=\operatorname{Cov}_{p}[f(x)]$. Hence the log-likelihood is concave, with gradient
$$
\frac1{|D|}\sum_{x\in D}f(x)-\mathbb E_{p(\cdot;\theta)}[f(x)].
$$

:::

::: {.proof}

1. $\partial_{\theta_k}\log Z=\frac1Z\sum_xf_k(x)\exp(\theta^\top f(x))=\mathbb E_p[f_k]$.
2. Differentiating again, $\partial_{\theta_l}\mathbb E_p[f_k]=\mathbb E_p[f_kf_l]-\mathbb E_p[f_k]\mathbb E_p[f_l]$, using step 1 for $\partial_{\theta_l}p(x)=p(x)(f_l(x)-\mathbb E_p[f_l])$.
3. A covariance matrix is positive semidefinite, so $\log Z$ is convex and the log-likelihood (linear minus convex) is concave.

:::

The objective is concave but each gradient step needs the model expectation $\mathbb E_p[f]$, i.e. inference in $p$: exact (junction tree), or approximate (Gibbs sampling @def-gibbs-sampling inside every step, or loopy belief propagation). The gradient vanishes when the model's clique marginals equal the empirical ones: maximum likelihood is *moment matching*. The same holds for any distribution in an exponential family that minimises $\mathrm{KL}(p\Vert q)$: the minimiser matches the expected sufficient statistics of $p$.

::: {#def-pseudo-likelihood .definition name="Pseudo-likelihood"}

The *pseudo-likelihood* replaces $\log p(x)$ by $\sum_i\log p(x_i\mid x_{N(i)};\theta)$, where $N(i)$ are the neighbours (Markov blanket) of $i$. Each term sums only over one variable's values, so no global $Z$ is needed.

:::

It is not the likelihood (the chain rule would condition on earlier variables, not on all neighbours), but it is concave and, if the data come from an MRF with parameters $\theta^\ast$, its maximiser converges to $\theta^\ast$ as the data grow. It works well in practice, with exceptions.

## Conditional random fields

For $p(y\mid x)=\exp(\theta^\top f(x,y))/Z(x,\theta)$ the same computation gives the concave objective with gradient $\frac1{|D|}\sum_{(x,y)\in D}\bigl(f(x,y)-\mathbb E_{y'\sim p(\cdot\mid x)}f(x,y')\bigr)$, but now needs one inference per training point. This is why CRFs use small or tree-structured graphs (see @sec-ai-sequence-labeling-crf-inference-and-training); a max-margin loss (structured SVM) needs only MAP inference per point.
