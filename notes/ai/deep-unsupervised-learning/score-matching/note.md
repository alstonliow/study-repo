---
title: "Score Matching"
sources: [res-song-2019-score-matching-score-matching]
requires: [ai/deep-unsupervised-learning/energy-based-models, ai/deep-learning/backpropagation]
status: draft
---

<!-- Added 2026-12-08 for Stanford CS236 from Song and Ermon 2019, Section 2.1 (score matching, denoising and sliced variants), in our own wording; the integration by parts and the denoising equivalence are proved in steps; sliced score matching is stated. The score here is the gradient in the data point, unlike the score in the parameter in fisher-information. Repaired 2027-01-01: sliced score matching computed by a backward pass, so that the forward-mode prerequisite is dropped. -->

Learning the density needs its normalising constant, but learning its gradient field does not (@prp-ebm-score). Score matching trains a network to output that field, using only data samples.

::: {#def-score-function .definition name="Score of a density"}

The *score* of a density $p$ on $\mathbb R^D$ is the vector field $\nabla_{\mathbf{x}}\log p(\mathbf{x})$, the gradient with respect to the data point (not the parameter). A *score network* is a network $s_\theta:\mathbb R^D\to\mathbb R^D$.

:::

::: {#def-score-matching .definition name="Score matching"}

*Explicit score matching* trains $s_\theta$ to minimise $J_{\mathrm{ESM}}(\theta)=\tfrac12\mathbb E_{p_{\mathrm{data}}}\bigl[\|s_\theta(\mathbf{x})-\nabla_{\mathbf{x}}\log p_{\mathrm{data}}(\mathbf{x})\|^2\bigr]$. It cannot be evaluated, because $\nabla\log p_{\mathrm{data}}$ is unknown.

:::

::: {#thm-score-matching-integration .theorem name="Score matching without the data score (Hyvärinen)"}

Assume $p_{\mathrm{data}}$ is differentiable and $p_{\mathrm{data}}(\mathbf{x})\,s_\theta(\mathbf{x})\to0$ as $\|\mathbf{x}\|\to\infty$. Then

$$
J_{\mathrm{ESM}}(\theta)=\mathbb E_{p_{\mathrm{data}}}\Bigl[\operatorname{tr}\bigl(\nabla_{\mathbf{x}}s_\theta(\mathbf{x})\bigr)+\tfrac12\|s_\theta(\mathbf{x})\|^2\Bigr]+\mathrm{const},
$$

where $\nabla_{\mathbf{x}}s_\theta$ is the Jacobian of the network and the constant does not depend on $\theta$.

:::

::: {.proof}

1. Expand the square: $J_{\mathrm{ESM}}=\tfrac12\mathbb E\|s_\theta\|^2-\mathbb E\bigl[s_\theta\cdot\nabla\log p_{\mathrm{data}}\bigr]+\tfrac12\mathbb E\|\nabla\log p_{\mathrm{data}}\|^2$; the last term is the constant.
2. Since $p\,\nabla\log p=\nabla p$, the middle expectation is $\int s_\theta(\mathbf{x})\cdot\nabla p_{\mathrm{data}}(\mathbf{x})\,d\mathbf{x}$.
3. Integrate by parts in each coordinate; the boundary terms vanish by assumption: $\int s_\theta\cdot\nabla p\,d\mathbf{x}=-\int p\,\sum_i\partial_{x_i}s_{\theta,i}\,d\mathbf{x}=-\mathbb E\bigl[\operatorname{tr}\nabla s_\theta\bigr]$.
4. Substitute into step 1.

:::

The trace of the Jacobian needs one backward pass per input dimension, which is too slow for images. Two remedies avoid it.

::: {#def-denoising-score-matching .definition name="Denoising score matching"}

Perturb data with a fixed kernel $q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})$, for instance $\mathcal N(\mathbf{x},\sigma^2I)$, giving the density $q_\sigma(\tilde{\mathbf{x}})=\int q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})p_{\mathrm{data}}(\mathbf{x})\,d\mathbf{x}$. The *denoising objective* is

$$
J_{\mathrm{DSM}}(\theta)=\tfrac12\,\mathbb E_{p_{\mathrm{data}}(\mathbf{x})\,q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})}\Bigl[\bigl\|s_\theta(\tilde{\mathbf{x}})-\nabla_{\tilde{\mathbf{x}}}\log q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})\bigr\|^2\Bigr].
$$

For Gaussian noise the target is $-(\tilde{\mathbf{x}}-\mathbf{x})/\sigma^2$: the network learns to point from the noisy point back towards the clean one.

:::

::: {#thm-dsm-equivalence .theorem name="Denoising matches the score of the noisy density (Vincent)"}

$J_{\mathrm{DSM}}(\theta)=\tfrac12\mathbb E_{q_\sigma(\tilde{\mathbf{x}})}\bigl\|s_\theta(\tilde{\mathbf{x}})-\nabla_{\tilde{\mathbf{x}}}\log q_\sigma(\tilde{\mathbf{x}})\bigr\|^2+\mathrm{const}$. So the minimiser is $s_\theta=\nabla\log q_\sigma$, and $q_\sigma\approx p_{\mathrm{data}}$ when $\sigma$ is small.

:::

::: {.proof}

1. Expand both squares. The terms $\tfrac12\mathbb E\|s_\theta(\tilde{\mathbf{x}})\|^2$ agree, because $\tilde{\mathbf{x}}\sim q_\sigma$ in both. The squared target terms do not depend on $\theta$. It remains to compare the cross terms.
2. Cross term of $J_{\mathrm{DSM}}$: $\iint p_{\mathrm{data}}(\mathbf{x})\,q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})\,s_\theta(\tilde{\mathbf{x}})\cdot\nabla_{\tilde{\mathbf{x}}}\log q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})\,d\mathbf{x}\,d\tilde{\mathbf{x}}=\iint p_{\mathrm{data}}(\mathbf{x})\,s_\theta\cdot\nabla_{\tilde{\mathbf{x}}}q_\sigma(\tilde{\mathbf{x}}\mid\mathbf{x})\,d\mathbf{x}\,d\tilde{\mathbf{x}}$.
3. Take the gradient out of the $\mathbf{x}$-integral: this is $\int s_\theta(\tilde{\mathbf{x}})\cdot\nabla q_\sigma(\tilde{\mathbf{x}})\,d\tilde{\mathbf{x}}=\mathbb E_{q_\sigma}\bigl[s_\theta\cdot\nabla\log q_\sigma\bigr]$, the cross term of the explicit objective for $q_\sigma$.
4. So the two objectives differ only by a constant.

:::

::: {#def-sliced-score-matching .definition name="Sliced score matching"}

Replace the trace in @thm-score-matching-integration by a random projection: $\mathbb E_{\mathbf{v}\sim p_{\mathbf{v}}}\mathbb E_{p_{\mathrm{data}}}\bigl[\mathbf{v}^\top\nabla_{\mathbf{x}}s_\theta(\mathbf{x})\,\mathbf{v}+\tfrac12\|s_\theta(\mathbf{x})\|^2\bigr]$ with $\mathbb E[\mathbf{v}\mathbf{v}^\top]=I$, for instance $\mathbf{v}\sim\mathcal N(\mathbf 0,I)$. Since $\mathbb E[\mathbf{v}^\top A\mathbf{v}]=\operatorname{tr}A$, it has the same minimiser. Because $\mathbf v$ does not depend on $\mathbf x$, $\mathbf v^\top(\nabla_{\mathbf x}s_\theta)\,\mathbf v=\mathbf v^\top\nabla_{\mathbf x}\bigl(\mathbf v^\top s_\theta(\mathbf x)\bigr)$. One backward pass on the number $\mathbf v^\top s_\theta(\mathbf x)$ gives the row $\mathbf v^\top\nabla_{\mathbf x}s_\theta$, and its dot product with $\mathbf v$ is the term.

:::

Denoising score matching estimates the score of the perturbed data only, while sliced score matching estimates the score of the data itself, at about four times the cost (Song and Ermon, 2019). One denoising training step with numbers is in @exm-annealed-langevin-ncsn-dsm.

::: {#fig-score-matching-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->] (0,0) -- (6.0,0) node[lab,anchor=west] {$x$};
\draw[faint] (0.00,0.00) -- (0.52,0.01) -- (0.70,0.04) -- (0.88,0.10) -- (1.05,0.19) -- (1.22,0.28) -- (1.40,0.32) -- (1.57,0.28) -- (1.75,0.19) -- (1.92,0.10) -- (2.10,0.04) -- (2.27,0.01) -- (2.80,0.00) -- (3.15,0.01) -- (3.32,0.06) -- (3.50,0.17) -- (3.67,0.41) -- (3.85,0.77) -- (4.02,1.13) -- (4.20,1.28) -- (4.38,1.13) -- (4.55,0.77) -- (4.72,0.41) -- (4.90,0.17) -- (5.07,0.06) -- (5.25,0.01) -- (5.60,0.00);
\draw[hl] (0.35,2.10) -- (0.52,1.75) -- (0.70,1.40) -- (0.88,1.05) -- (1.05,0.70) -- (1.22,0.35) -- (1.40,0.00) -- (1.57,-0.35) -- (1.75,-0.70) -- (1.92,-1.05) -- (2.10,-1.40) -- (2.27,-1.75) -- (2.45,-2.09);
\draw[hl] (2.97,2.20) -- (3.15,2.10) -- (3.32,1.75) -- (3.50,1.40) -- (3.67,1.05) -- (3.85,0.70) -- (4.02,0.35) -- (4.20,0.00) -- (4.38,-0.35) -- (4.55,-0.70) -- (4.72,-1.05) -- (4.90,-1.40) -- (5.07,-1.75) -- (5.25,-2.10);
\node[lab,anchor=west] at (5.0,1.5) {score $\nabla_x\log p$};
\end{tikzpicture}
\end{center}
```

A mixture of two Gaussians (grey, weights $0.2$ and $0.8$, standard deviation $0.5$, drawn with a small vertical scale) and its score (bold). The score points towards the nearest mode and is zero at the peaks, but it says nothing about the weights of the two modes in the empty region between them.

:::
