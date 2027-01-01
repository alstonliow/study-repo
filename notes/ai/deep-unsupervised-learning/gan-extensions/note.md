---
title: "GAN Extensions: f-GAN, BiGAN and CycleGAN"
sources: [cs236-5]
requires: [ai/deep-unsupervised-learning/generative-adversarial-networks, math/probability/information-measures/f-divergences]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS236 (notes: Generative Adversarial Networks, sections f-GAN, BiGAN, CycleGAN), in our own wording; the f-GAN bound is proved in steps, BiGAN and CycleGAN are stated without proofs. Repaired 2027-01-01: the $f$ of the original GAN written out (checked by hand), the use of densities said. -->

The original GAN minimises one specific divergence. The f-GAN observes that the same adversarial recipe works for every $f$-divergence, because each has a variational lower bound that a discriminator can tighten; BiGAN and CycleGAN add an encoder and a second generator to the same recipe.

::: {#thm-f-gan-bound .theorem name="Variational lower bound on an $f$-divergence"}

Let $f$ be convex and lower semicontinuous with $f(1)=0$, with Fenchel conjugate $f^*(t)=\sup_u\,(tu-f(u))$, and $D_f(p\|q)=\mathbb E_{q}\bigl[f(p/q)\bigr]$ (@def-f-divergence). For every function $T$,

$$
D_f(p\,\|\,q)\ \ge\ \mathbb E_{\mathbf{x}\sim p}[T(\mathbf{x})]-\mathbb E_{\mathbf{x}\sim q}\bigl[f^*(T(\mathbf{x}))\bigr],
$$

with equality for $T(\mathbf{x})=f'\bigl(p(\mathbf{x})/q(\mathbf{x})\bigr)$ when $f$ is differentiable.

:::

@def-f-divergence is stated for finite sets. Here $p$ and $q$ are densities and the expectation is an integral.

::: {.proof}

1. A convex lower semicontinuous function equals its biconjugate, $f(u)=\sup_t\,(tu-f^*(t))$.
2. Hence for every $T$ and every $\mathbf{x}$, $f\bigl(p(\mathbf{x})/q(\mathbf{x})\bigr)\ge T(\mathbf{x})\,p(\mathbf{x})/q(\mathbf{x})-f^*(T(\mathbf{x}))$.
3. Multiply by $q(\mathbf{x})$ and integrate: $D_f(p\|q)\ge\int T\,p-\int q\,f^*(T)$, which is the claim.
4. The supremum in step 1 is attained where $t=f'(u)$, which gives the equality case.

:::

::: {#def-f-gan .definition name="f-GAN"}

Take $p=p_{\mathrm{data}}$, $q=p_{G_\theta}$ and parametrise $T$ by a network $T_\phi$. The *f-GAN* solves

$$
\min_\theta\max_\phi\ F(\theta,\phi)=\mathbb E_{\mathbf{x}\sim p_{\mathrm{data}}}[T_\phi(\mathbf{x})]-\mathbb E_{\mathbf{x}\sim p_{G_\theta}}\bigl[f^*(T_\phi(\mathbf{x}))\bigr].
$$

The discriminator tightens the lower bound of @thm-f-gan-bound and the generator lowers the resulting estimate of the divergence.

:::

For $f(u)=u\log u$ the maximiser of $tu-u\log u$ is $u=e^{t-1}$, so $f^*(t)=e^{t-1}$ and $D_f$ is the KL divergence $D_{\mathrm{KL}}(p\|q)$. The original GAN is a case too. Take $f(u)=u\log u-(u+1)\log\frac{u+1}2$. Then $D_f=2\operatorname{JS}$ and $f^*(t)=-\log(2-e^t)$ for $t<\log2$. With $T=\log(2D)$ the objective is $V+\log4$, with $V$ as in @def-gan.

::: {#def-bigan .definition name="BiGAN"}

A *bidirectional GAN* adds an encoder $E$ that maps data to latent codes. The discriminator sees pairs, $(\mathbf{x},E(\mathbf{x}))$ against $(G(\mathbf{z}),\mathbf{z})$, and the generator and encoder try to make the two pair distributions equal. A trained encoder gives latent representations within the GAN framework.

:::

::: {#def-cyclegan .definition name="CycleGAN"}

For two unpaired domains $\mathcal X,\mathcal Y$ learn $G:\mathcal X\to\mathcal Y$ and $F:\mathcal Y\to\mathcal X$ with discriminators $D_{\mathcal Y}$ (real $\mathbf{y}$ against $G(\mathbf{x})$) and $D_{\mathcal X}$ (real $\mathbf{x}$ against $F(\mathbf{y})$). The *cycle-consistency loss* asks that translating and translating back recovers the input, so the objective is

$$
\mathcal L_{\mathrm{GAN}}(G,D_{\mathcal Y})+\mathcal L_{\mathrm{GAN}}(F,D_{\mathcal X})+\lambda\Bigl(\mathbb E_{\mathbf{x}}\bigl\|F(G(\mathbf{x}))-\mathbf{x}\bigr\|_1+\mathbb E_{\mathbf{y}}\bigl\|G(F(\mathbf{y}))-\mathbf{y}\bigr\|_1\Bigr).
$$

:::

::: {#fig-gan-extensions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (X) at (0,0) {domain $\mathcal X$};
\node[box] (Y) at (6,0) {domain $\mathcal Y$};
\draw[->,emph] (X) to[bend left=25] node[lab,above] {$G$} (Y);
\draw[->,emph] (Y) to[bend left=25] node[lab,below] {$F$} (X);
\node[hl box] at (3,-1.9) {$F(G(\mathbf{x}))\approx\mathbf{x}$};
\node[lab] at (6,-1.2) {$D_{\mathcal Y}$}; \node[lab] at (0,-1.2) {$D_{\mathcal X}$};
\end{tikzpicture}
\end{center}
```

CycleGAN: two translators and two discriminators; the cycle loss ties the translators together.

:::
