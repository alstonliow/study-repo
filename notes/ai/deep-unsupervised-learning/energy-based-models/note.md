---
title: "Energy-Based Models"
sources: [res-song-2019-score-matching-score-matching]
requires: [ai/deep-unsupervised-learning/generative-modeling-problem]
status: draft
---

<!-- Added 2026-12-08 for Stanford CS236, whose notes have no chapter on energy-based models; written in our own wording from the standard definition, motivated by the unnormalised-model setting of Song and Ermon 2019, Section 2.1. Contrastive divergence is only named. -->

A density must be non-negative and integrate to one, which restricts what a network can output. An energy-based model drops the second requirement: a network assigns every point a real number, and the density is the normalised exponential of its negative.

::: {#def-ebm .definition name="Energy-based model"}

An *energy-based model* with energy $E_\theta:\mathbb R^D\to\mathbb R$ defines

$$
p_\theta(\mathbf{x})=\frac{e^{-E_\theta(\mathbf{x})}}{Z_\theta},\qquad Z_\theta=\int e^{-E_\theta(\mathbf{x})}\,d\mathbf{x},
$$

where the *partition function* $Z_\theta$ is assumed finite. Low energy means high probability.

:::

The architecture of $E_\theta$ is free, but $Z_\theta$ is an integral over all of $\mathbb R^D$ that cannot be computed in closed form. This makes density evaluation, and the likelihood gradient, hard.

::: {#prp-ebm-gradient .proposition name="Log-likelihood gradient of an energy-based model"}

For every $\mathbf{x}$,

$$
\nabla_\theta\log p_\theta(\mathbf{x})=-\nabla_\theta E_\theta(\mathbf{x})+\mathbb E_{\mathbf{x}'\sim p_\theta}\bigl[\nabla_\theta E_\theta(\mathbf{x}')\bigr].
$$

:::

::: {.proof}

1. $\log p_\theta(\mathbf{x})=-E_\theta(\mathbf{x})-\log Z_\theta$.
2. Differentiate under the integral: $\nabla_\theta\log Z_\theta=\frac1{Z_\theta}\int\nabla_\theta e^{-E_\theta(\mathbf{x}')}d\mathbf{x}'=-\int\frac{e^{-E_\theta(\mathbf{x}')}}{Z_\theta}\nabla_\theta E_\theta(\mathbf{x}')\,d\mathbf{x}'=-\mathbb E_{p_\theta}[\nabla_\theta E_\theta]$.
3. Substitute into step 1.

:::

The first term lowers the energy of the data point and the second raises the energy of samples from the model, which pushes probability mass to where the data are. The expectation must be estimated from samples of the model, drawn by a Markov chain that is run again at every step: Metropolis–Hastings, or Langevin dynamics (@def-langevin-dynamics), which the note on noise conditional score networks defines. A Langevin step here is $\mathbf x'\gets\mathbf x'-\frac\varepsilon2\nabla_{\mathbf x}E_\theta(\mathbf x')+\sqrt\varepsilon\,\mathbf z$ with $\mathbf z\sim\mathcal N(\mathbf 0,I)$; the starting point and the number of steps are choices of the program. *Contrastive divergence* shortens the chain to save cost. This makes maximum likelihood training slow and sensitive to the chain.

::: {#prp-ebm-score .proposition name="The score does not see the partition function"}

For the score $\nabla_{\mathbf{x}}\log p_\theta(\mathbf{x})$ with respect to the data point, $\nabla_{\mathbf{x}}\log p_\theta(\mathbf{x})=-\nabla_{\mathbf{x}}E_\theta(\mathbf{x})$.

:::

::: {.proof}

1. $\log p_\theta(\mathbf{x})=-E_\theta(\mathbf{x})-\log Z_\theta$ and $Z_\theta$ does not depend on $\mathbf{x}$.
2. The gradient in $\mathbf{x}$ of the constant $\log Z_\theta$ is $0$.

:::

This is the opening for score matching (@def-score-matching): fit the gradient field of the log-density rather than the density, and $Z_\theta$ drops out. The paper of Song and Ermon on score-based generation, the source of the next two notes, does not use an energy model for the score, because differentiating $-\nabla_{\mathbf{x}}E_\theta$ in training costs higher-order derivatives; it lets a network output the vector field directly.

::: {#fig-energy-based-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[->] (0,0) -- (6.2,0) node[lab,anchor=west] {$\mathbf{x}$};
\draw[hl] (0.2,1.6) .. controls (1.2,-0.2) and (1.7,-0.2) .. (2.2,1.2) .. controls (2.6,2.0) and (3.0,2.0) .. (3.4,1.2) .. controls (4.0,-0.3) and (4.6,-0.3) .. (5.8,1.8);
\node[lab] at (1.6,-0.55) {$E_\theta$ low};
\node[lab] at (4.4,-0.55) {$E_\theta$ low};
\draw[faint] (0.2,3.1) .. controls (1.2,4.6) and (1.7,4.6) .. (2.2,3.4) .. controls (2.6,2.8) and (3.0,2.8) .. (3.4,3.4) .. controls (4.0,4.7) and (4.6,4.7) .. (5.8,3.0);
\node[lab,anchor=west] at (5.9,3.0) {$p_\theta\propto e^{-E_\theta}$};
\node[lab] at (3.0,3.3) {low density};
\end{tikzpicture}
\end{center}
```

An energy with two wells (solid) and the density it defines (grey, drawn with the same horizontal axis): low energy means high density.

:::
