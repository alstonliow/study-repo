---
title: "Convergence of the Stochastic Subgradient Method"
sources: [res-stanford-ee364b-lectures-stochastic-subgradient, res-bubeck-convex-opt-nonsmooth-stochastic]
requires: [math/optimization/first-order-methods/subgradient-method, math/optimization/foundations/gradient-descent, math/probability/joint-distributions/iterated-expectations]
status: draft
---

<!-- Added 2026-12-03 from Stanford EE364B, notes "Stochastic Subgradient Methods", and Bubeck, Convex Optimization: Algorithms and Complexity (2015), §6.1, in our own wording; proofs written out in steps. Fills the convergence gap left by the description of stochastic gradient descent in @sec-math-optimization-foundations-gradient-descent. -->

Stochastic gradient descent (@def-stochastic-gradient-descent) replaces the gradient by a cheap random estimate. For a convex but possibly nonsmooth objective the same idea works with a random estimate of a subgradient, and the convergence proof of the subgradient method carries over almost verbatim: the noise averages out in expectation, and the square of the noise enters only through its second moment.

::: {#def-stochastic-subgradient-method .definition name="Stochastic subgradient method"}

For convex $f:\mathbb{R}^n\to\mathbb{R}$, the *stochastic subgradient method* iterates

$$
x_{k+1}=x_k-\alpha_k\tilde g_k,\qquad\mathbb{E}\bigl[\tilde g_k\mid x_k\bigr]\in\partial f(x_k),
$$

where $\tilde g_k$ is a random vector (a *noisy subgradient*) and $\alpha_k>0$ are deterministic step sizes.

:::

::: {#exm-stochastic-subgradient-finite-sum .example name="Finite sums"}

Let $f=\frac1m\sum_{j=1}^mf_j$ with convex $f_j$. Choose $J$ uniformly from $\{1,\dots,m\}$ and take $\tilde g_k=g_J$ with $g_J\in\partial f_J(x_k)$. Then $\mathbb{E}[\tilde g_k\mid x_k]=\frac1m\sum_jg_j\in\partial f(x_k)$ by the sum rule (@prp-subgradient-calculus), and one step costs one term instead of $m$. With $f_j$ the loss on example $j$ this is stochastic gradient descent with a minibatch of size $1$.

:::

## Convergence

::: {#thm-stochastic-subgradient-convergence .theorem name="Convergence of the stochastic subgradient method"}

Let $f$ be convex with a minimizer $x^\star$. Suppose $\mathbb{E}\lVert\tilde g_k\rVert_2^2\le G^2$ for all $k$ and $\mathbb{E}\lVert x_1-x^\star\rVert_2^2\le R^2$. Then for all $k$ and every choice of step sizes

$$
\min_{i\le k}\mathbb{E}f(x_i)-f^\star\ \le\ \frac{R^2+G^2\sum_{i=1}^k\alpha_i^2}{2\sum_{i=1}^k\alpha_i}.
$$

Consequently, for step sizes that are square summable but not summable, $\mathbb{E}f^{k}_{\rm best}\to f^\star$ and $f^{k}_{\rm best}\to f^\star$ in probability, where $f^{k}_{\rm best}=\min_{i\le k}f(x_i)$.

:::

::: {.proof}

1. Condition on $x_i$ and expand the square, as in the proof of @thm-subgradient-method-convergence:
$$
\mathbb{E}\bigl[\lVert x_{i+1}-x^\star\rVert^2\mid x_i\bigr]=\lVert x_i-x^\star\rVert^2-2\alpha_i\,\mathbb{E}[\tilde g_i\mid x_i]^{\mathsf T}(x_i-x^\star)+\alpha_i^2\,\mathbb{E}\bigl[\lVert\tilde g_i\rVert^2\mid x_i\bigr].
$$

2. Since $\mathbb{E}[\tilde g_i\mid x_i]\in\partial f(x_i)$, the subgradient inequality gives $\mathbb{E}[\tilde g_i\mid x_i]^{\mathsf T}(x_i-x^\star)\ge f(x_i)-f^\star$.

3. Take the expectation of both sides (tower property, @sec-math-probability-joint-distributions-iterated-expectations) and use $\mathbb{E}\lVert\tilde g_i\rVert^2\le G^2$:
$$
\mathbb{E}\lVert x_{i+1}-x^\star\rVert^2\le\mathbb{E}\lVert x_i-x^\star\rVert^2-2\alpha_i\bigl(\mathbb{E}f(x_i)-f^\star\bigr)+\alpha_i^2G^2 .
$$

4. Sum over $i=1,\dots,k$, telescope, and use $\mathbb{E}\lVert x_{k+1}-x^\star\rVert^2\ge0$ and the bound $R^2$:
$$
2\sum_{i=1}^k\alpha_i\bigl(\mathbb{E}f(x_i)-f^\star\bigr)\le R^2+G^2\sum_{i=1}^k\alpha_i^2 .
$$
The left side is at least $2\bigl(\min_i\mathbb{E}f(x_i)-f^\star\bigr)\sum_i\alpha_i$, which gives the stated bound.

5. For square summable, non-summable steps the right side tends to $0$. The expectation of a minimum is at most the minimum of the expectations (a minimum of random variables is below each of them), so $\mathbb{E}f^{k}_{\rm best}=\mathbb{E}\min_if(x_i)\le\min_i\mathbb{E}f(x_i)$, so $\mathbb{E}\bigl(f^{k}_{\rm best}-f^\star\bigr)\to0$ (and $f^{k}_{\rm best}-f^\star\ge0$). Markov's inequality then gives $\mathbb{P}(f^{k}_{\rm best}-f^\star\ge\epsilon)\le\mathbb{E}(f^{k}_{\rm best}-f^\star)/\epsilon\to0$.

:::

::: {#cor-stochastic-subgradient-rate .corollary name="Rate of the averaged iterate"}

Under the assumptions of @thm-stochastic-subgradient-convergence, run $k$ steps with the constant step $\alpha=\frac{R}{G\sqrt k}$ and put $\bar x_k=\frac1k\sum_{i\le k}x_i$. Then

$$
\mathbb{E}f(\bar x_k)-f^\star\le\frac{RG}{\sqrt k}.
$$

:::

::: {.proof}

1. Step 4 of the previous proof with $\alpha_i=\alpha$ gives $\frac1k\sum_i\bigl(\mathbb{E}f(x_i)-f^\star\bigr)\le\frac{R^2}{2k\alpha}+\frac{\alpha G^2}{2}$.

2. By Jensen's inequality (@thm-jensen-inequality), $f(\bar x_k)\le\frac1k\sum_if(x_i)$; take expectations.

3. Substitute $\alpha=R/(G\sqrt k)$: both terms equal $\frac{RG}{2\sqrt k}$.

:::

The bound is the same as for the exact subgradient method (@cor-subgradient-step-rules); only the meaning of $G$ changes, from a bound on the subgradients to a bound on the second moment of the noisy ones. Noise therefore costs nothing in the rate, which is why an $O(1/\sqrt k)$ method that uses one example per step beats one that uses all $m$ examples when $m$ is large.

::: {#rmk-stochastic-subgradient-1 .remark name="What is not claimed"}

The bound controls the expected value of the averaged iterate or the best value over the run; a single run of the last iterate $x_k$ need not converge at this rate, and $f(x_i)$ for a single $i$ is random and not monotone. If $f$ is smooth or strongly convex, faster rates are available (Bubeck §6.2–6.3); those proofs are not given here.

:::
