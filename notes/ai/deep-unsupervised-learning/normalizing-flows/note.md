---
title: "Normalizing Flow Models"
sources: [cs236-4]
requires: [ai/deep-unsupervised-learning/generative-modeling-problem, math/probability/joint-distributions/joint-distributions]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS236 (notes: Normalizing Flow Models), in our own wording; the coupling-layer determinant is proved in steps. Planar flows and Parallel WaveNet are only named. -->

Autoregressive models give exact likelihoods but no features, and VAEs give features but only a bound on the likelihood. A normalizing flow keeps both: it pushes a simple latent density through an invertible map, and the change-of-variables formula gives the exact density.

::: {#def-normalizing-flow .definition name="Normalizing flow"}

A *flow model* is an invertible, differentiable map $f_\theta:\mathbb R^n\to\mathbb R^n$ with $\mathbf{x}=f_\theta(\mathbf{z})$, $\mathbf{z}\sim p_Z$ simple (for example $\mathcal N(\mathbf 0,I)$). By @thm-change-of-variables-density,

$$
p_X(\mathbf{x};\theta)=p_Z\bigl(f_\theta^{-1}(\mathbf{x})\bigr)\,\Bigl|\det\frac{\partial f_\theta^{-1}(\mathbf{x})}{\partial\mathbf{x}}\Bigr|
=p_Z(\mathbf{z})\,\Bigl|\det\frac{\partial f_\theta(\mathbf{z})}{\partial\mathbf{z}}\Bigr|^{-1},\quad\mathbf{z}=f_\theta^{-1}(\mathbf{x}).
$$

The layers need equal input and output dimension, invertibility, and a Jacobian determinant that is cheap to compute.

:::

::: {#prp-flow-composition .proposition name="Composing layers"}

If $f=f_K\circ\dots\circ f_1$ with $\mathbf{z}_0=\mathbf{z}$, $\mathbf{z}_k=f_k(\mathbf{z}_{k-1})$, then $\log p_X(\mathbf{x})=\log p_Z(\mathbf{z}_0)-\sum_{k=1}^{K}\log\bigl|\det\partial f_k/\partial\mathbf{z}_{k-1}\bigr|$.

:::

::: {.proof}

1. The Jacobian of a composition is the product of the layer Jacobians (chain rule), $\partial f/\partial\mathbf{z}=\prod_k\partial f_k/\partial\mathbf{z}_{k-1}$.
2. The determinant of a product is the product of determinants, and the logarithm turns it into a sum; insert this in the second form of @def-normalizing-flow.

:::

::: {#def-coupling-layer .definition name="Coupling layer (NICE, RealNVP)"}

Split $\mathbf{z}=(\mathbf{z}_1,\mathbf{z}_2)$. An *affine coupling layer* with networks $s_\theta,m_\theta$ maps

$$
\mathbf{x}_1=\mathbf{z}_1,\qquad \mathbf{x}_2=\exp\bigl(s_\theta(\mathbf{z}_1)\bigr)\odot\mathbf{z}_2+m_\theta(\mathbf{z}_1).
$$

NICE is the additive case $s_\theta=0$.

:::

::: {#prp-coupling-invertible .proposition name="A coupling layer is invertible with a triangular Jacobian"}

The inverse is $\mathbf{z}_1=\mathbf{x}_1$, $\mathbf{z}_2=\bigl(\mathbf{x}_2-m_\theta(\mathbf{x}_1)\bigr)\odot\exp(-s_\theta(\mathbf{x}_1))$, and $\det\partial\mathbf{x}/\partial\mathbf{z}=\exp\bigl(\sum_j s_\theta(\mathbf{z}_1)_j\bigr)$.

:::

::: {.proof}

1. Given $\mathbf{x}$, the first block gives $\mathbf{z}_1=\mathbf{x}_1$; then $s_\theta(\mathbf{z}_1)$ and $m_\theta(\mathbf{z}_1)$ are known, and the second equation is solved for $\mathbf{z}_2$ as stated. No inverse of $s_\theta$ or $m_\theta$ is needed, so they may be arbitrary networks.
2. The Jacobian has blocks $\partial\mathbf{x}_1/\partial\mathbf{z}_1=I$, $\partial\mathbf{x}_1/\partial\mathbf{z}_2=0$, and $\partial\mathbf{x}_2/\partial\mathbf{z}_2=\operatorname{diag}\bigl(\exp s_\theta(\mathbf{z}_1)\bigr)$. It is block lower triangular.
3. Its determinant is the product of the determinants of the diagonal blocks, $1\cdot\prod_j e^{s_\theta(\mathbf{z}_1)_j}$. For NICE it equals $1$, so the map preserves volume.

:::

::: {#fig-normalizing-flows-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (z1) at (0,1) {$\mathbf{z}_1$}; \node[box] (z2) at (0,-1) {$\mathbf{z}_2$};
\node[hl box] (n) at (3,0) {$s_\theta,\,m_\theta$};
\node[box] (x1) at (6.5,1) {$\mathbf{x}_1=\mathbf{z}_1$}; \node[box] (x2) at (6.5,-1) {$\mathbf{x}_2=e^{s}\odot\mathbf{z}_2+m$};
\draw[->] (z1) -- (x1);
\draw[->] (z1) -- (n);
\draw[->] (z2) -- (x2);
\draw[->,emph] (n) -- (x2);
\end{tikzpicture}
\end{center}
```

An affine coupling layer: the first half passes through unchanged and decides how the second half is scaled and shifted.

:::

::: {#def-maf-iaf .definition name="Masked and inverse autoregressive flows"}

A Gaussian autoregressive model $x_i=\mu_i(\mathbf{x}_{<i})+\sigma_i(\mathbf{x}_{<i})z_i$ is a flow from the noise $\mathbf{z}$ to $\mathbf{x}$; this is the *masked autoregressive flow* (MAF). Its inverse $z_i=(x_i-\mu_i(\mathbf{x}_{<i}))/\sigma_i(\mathbf{x}_{<i})$ needs all $x_i$ at once, so the density is computed in parallel, and the Jacobian is triangular, giving $\log p_X(\mathbf{x})=\log p_Z(\mathbf{z})-\sum_i\log\sigma_i(\mathbf{x}_{<i})$. Sampling is sequential. The *inverse autoregressive flow* (IAF) uses $x_i=\mu_i(\mathbf{z}_{<i})+\sigma_i(\mathbf{z}_{<i})z_i$: sampling is parallel, but the density of a new point $\mathbf{x}$ needs a sequential inversion; for its own samples the noise is known and the density is cheap.

:::

Parallel WaveNet combines the two: an IAF student produces samples quickly and is trained to match a MAF teacher fitted by maximum likelihood, by minimising the KL divergence between them. Flows give exact likelihoods and one-pass sampling, but the architecture is constrained by invertibility; a continuous-time version appears in @thm-probability-flow-ode.
