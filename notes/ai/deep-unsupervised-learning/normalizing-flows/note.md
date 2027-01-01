---
title: "Normalizing Flow Models"
sources: [cs236-4]
requires: [ai/deep-unsupervised-learning/generative-modeling-problem, math/probability/joint-distributions/joint-distributions]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS236 (notes: Normalizing Flow Models), in our own wording; the coupling-layer determinant is proved in steps. Planar flows are only named. Added 2027-01-01: the n-dimensional case, how layers are stacked and trained, algorithms and a run, our own. -->

Autoregressive models give exact likelihoods but no features, and VAEs give features but only a bound on the likelihood. A normalizing flow keeps both: it pushes a simple latent density through an invertible map, and the change-of-variables formula gives the exact density.

::: {#def-normalizing-flow .definition name="Normalizing flow"}

A *flow model* is an invertible, differentiable map $f_\theta:\mathbb R^n\to\mathbb R^n$ with $\mathbf{x}=f_\theta(\mathbf{z})$, $\mathbf{z}\sim p_Z$ simple (for example $\mathcal N(\mathbf 0,I)$). By @thm-change-of-variables-density,

$$
p_X(\mathbf{x};\theta)=p_Z\bigl(f_\theta^{-1}(\mathbf{x})\bigr)\,\Bigl|\det\frac{\partial f_\theta^{-1}(\mathbf{x})}{\partial\mathbf{x}}\Bigr|
=p_Z(\mathbf{z})\,\Bigl|\det\frac{\partial f_\theta(\mathbf{z})}{\partial\mathbf{z}}\Bigr|^{-1},\quad\mathbf{z}=f_\theta^{-1}(\mathbf{x}).
$$

The map needs equal input and output dimension, invertibility, and a Jacobian determinant that is cheap to compute.

:::

@thm-change-of-variables-density is stated for two variables. The same formula holds in $\mathbb R^n$, by the substitution rule for $n$-fold integrals, which is not proved here.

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

One coupling layer leaves $\mathbf z_1$ unchanged. So layers are stacked, and every other layer swaps the roles of the two halves.

The factor $e^{s}$ can blow up in training. A usual remedy is to let the network output $s=\tanh(\cdot)$, which keeps $e^{s}$ between $e^{-1}$ and $e$. A last network layer that starts at zero makes every coupling layer start as the identity.

Training runs from data to noise. Starting at $\mathbf x$, apply the inverses of the layers, last layer first, and add up the entries of each $s$. By @prp-flow-composition the loss $-\log p_X(\mathbf x)$, in nats, for $\mathbf x\in\mathbb R^D$ is

$$
\tfrac12\lVert\mathbf z\rVert^2+\tfrac D2\log2\pi+\sum_{\text{layers}}\sum_js_j .
$$

```{=latex}
\begin{algorithm}
\caption{Training a coupling flow}
\begin{algorithmic}
\INPUT data in $\mathbb R^D$; networks $(s_k,m_k)$ for layers $k=1..K$
\OUTPUT trained networks
\STATE set the last layer of every network to zero
\REPEAT
    \STATE take a batch of examples $\mathbf x$
    \STATE $\ell\gets0$ for each example
    \FOR{$k=K$ \textbf{down to} $1$}
        \STATE $(\mathbf a,\mathbf b)\gets$ the two halves of $\mathbf x$ for layer $k$
        \STATE $(\mathbf s,\mathbf m)\gets$ networks $(s_k,m_k)$ at $\mathbf a$
        \STATE $\mathbf b\gets(\mathbf b-\mathbf m)\odot e^{-\mathbf s}$
        \STATE $\ell\gets\ell+\sum_js_j$
        \STATE put $\mathbf a$ and $\mathbf b$ back into $\mathbf x$
    \ENDFOR
    \STATE $L\gets$ mean of $\frac12\|\mathbf x\|^2+\frac D2\log2\pi+\ell$
    \STATE one optimiser step on $L$
\UNTIL{the loss on held-out data stops falling}
\end{algorithmic}
\end{algorithm}
```

```{=latex}
\begin{algorithm}
\caption{Sampling from a coupling flow}
\begin{algorithmic}
\INPUT trained networks $(s_k,m_k)$
\OUTPUT a sample $\mathbf x$
\STATE draw $\mathbf x\sim\mathcal N(\mathbf 0,I)$
\FOR{$k=1$ \TO $K$}
    \STATE $(\mathbf a,\mathbf b)\gets$ the two halves of $\mathbf x$ for layer $k$
    \STATE $\mathbf b\gets e^{s_k(\mathbf a)}\odot\mathbf b+m_k(\mathbf a)$
    \STATE put $\mathbf a$ and $\mathbf b$ back into $\mathbf x$
\ENDFOR
\RETURN $\mathbf x$
\end{algorithmic}
\end{algorithm}
```

Settings that work for two interleaved half circles in the plane (radius $1$, noise of standard deviation $0.05$): $K=8$ layers that change the two coordinates in turn, one network per layer with two hidden layers of $64$ ReLU units and $s=\tanh(\cdot)$, Adam with rate $10^{-3}$, batch $256$, $3000$ steps. The held-out loss then falls from about $2.5$ to about $0.4$.

@exm-normalizing-flows-coupling computes the loss and one training step of a single layer with numbers.

::: {#def-maf-iaf .definition name="Masked and inverse autoregressive flows"}

A Gaussian autoregressive model $x_i=\mu_i(\mathbf{x}_{<i})+\sigma_i(\mathbf{x}_{<i})z_i$ is a flow from the noise $\mathbf{z}$ to $\mathbf{x}$; this is the *masked autoregressive flow* (MAF). Its inverse $z_i=(x_i-\mu_i(\mathbf{x}_{<i}))/\sigma_i(\mathbf{x}_{<i})$ needs all $x_i$ at once, so the density is computed in parallel, and the Jacobian is triangular, giving $\log p_X(\mathbf{x})=\log p_Z(\mathbf{z})-\sum_i\log\sigma_i(\mathbf{x}_{<i})$. Sampling is sequential. The *inverse autoregressive flow* (IAF) uses $x_i=\mu_i(\mathbf{z}_{<i})+\sigma_i(\mathbf{z}_{<i})z_i$: sampling is parallel, but the density of a new point $\mathbf{x}$ needs a sequential inversion; for its own samples the noise is known and the density is cheap.

:::

Flows give exact likelihoods, and coupling layers and the IAF sample in one pass, but invertibility constrains the architecture. A continuous-time version appears in @thm-probability-flow-ode.
