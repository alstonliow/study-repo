---
title: "The Generative Modeling Problem"
sources: [cs236-1]
requires: [math/statistics/point-estimation/kl-divergence-and-likelihood]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS236 (notes: Introduction), in our own wording; the image count was recomputed in Python (the lecture notes print a smaller power of ten). Repaired 2027-01-01: table row for score-based models and the dataset size. TODO: the ImageNet size is from general knowledge, no source in raw/. -->

A generative model treats a dataset as a finite sample from an unknown distribution $p_{\mathrm{data}}$ and tries to approximate that distribution, in the hope that the learned model can then answer questions about new data. Which model family to use, which distance to minimise and how to optimise it are the three questions that separate the model families in this branch.

::: {#def-generative-modeling-task .definition name="Parametric generative modeling"}

Given i.i.d. samples $\mathcal D=\{\mathbf{x}^{(1)},\dots,\mathbf{x}^{(n)}\}$ from $p_{\mathrm{data}}$ and a family $\mathcal M=\{p_\theta:\theta\in\Theta\}$ of distributions, *learning a generative model* means solving

$$
\min_{\theta\in\Theta}\; d\bigl(p_{\mathrm{data}},\,p_\theta\bigr),
$$

where $d$ is a notion of discrepancy between distributions; $p_{\mathrm{data}}$ is accessed only through $\mathcal D$. A *parametric* family summarises the dataset in finitely many parameters, so it scales to large datasets but can represent only some distributions.

:::

The choice $d=D_{\mathrm{KL}}(p_{\mathrm{data}}\,\|\,p_\theta)$ gives maximum likelihood (@prp-mle-minimises-estimated-kl): only $\mathbb E_{p_{\mathrm{data}}}[\log p_\theta(\mathbf{x})]$ depends on $\theta$, and the sample average of $\log p_\theta(\mathbf{x}^{(j)})$ estimates it without bias. KL is asymmetric, and it punishes a model that gives a data point probability close to $0$ very heavily. Adversarial models (@def-gan) and score-based models (@def-score-matching) minimise other discrepancies.

::: {#def-generative-inference-queries .definition name="The three inference queries"}

A trained model $p_\theta$ is judged by what it can do with $\mathbf{x}$:

1. *Density estimation*: evaluate $p_\theta(\mathbf{x})$ for a given $\mathbf{x}$.
2. *Sampling*: draw $\mathbf{x}_{\mathrm{new}}\sim p_\theta$.
3. *Representation learning*: compute a useful feature vector for $\mathbf{x}$.

:::

No family does all three cheaply, and this is why the families differ.

| Family | Density $p_\theta(\mathbf{x})$ | Sampling | Features |
|---|---|---|---|
| Autoregressive (@def-autoregressive-generative-model) | exact, one pass | one pass per variable | none |
| Flow (@def-normalizing-flow) | exact | one pass | latent $\mathbf{z}$ |
| VAE (@def-vae) | lower bound only | one pass | latent $\mathbf{z}$ |
| GAN (@def-gan) | none | one pass | none |
| Energy-based (@def-ebm) | up to a constant | many steps | none |
| Score-based (@def-sde-score-model) | not directly | many steps | none |

::: {#fig-generative-modeling-problem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (d) at (0,0) {data\\$p_{\mathrm{data}}$};
\node[box] (m) at (4.2,0) {model\\$p_\theta$};
\draw[<->,emph] (d) -- node[lab,above] {$d(p_{\mathrm{data}},p_\theta)$} (m);
\node[box] (q1) at (8.2,1.2) {density};
\node[box] (q2) at (8.2,0) {sampling};
\node[box] (q3) at (8.2,-1.2) {features};
\draw[->] (m) -- (q1); \draw[->] (m) -- (q2); \draw[->] (m) -- (q3);
\end{tikzpicture}
\end{center}
```

Learning shrinks a discrepancy between the data distribution and the model; the model is then used for three kinds of query.

:::

The number of possible images shows why learning from examples is underdetermined: a $700\times1400$ colour image with $256$ values per channel has $256^{700\cdot1400\cdot3}\approx10^{7.08\times10^{6}}$ possibilities, while the ImageNet dataset holds about $1.4\times10^{7}$ images. A generative model can only succeed because real data are highly structured.
