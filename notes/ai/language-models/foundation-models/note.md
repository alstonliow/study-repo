---
title: "Foundation Models and Their Adaptation"
sources: [res-stanford-cs229-notes-foundation-models-overview, res-bommasani-2021-foundation-models-emergence-and-homogenization]
requires: [ai/language-models/language-models, ai/convolutional-networks/transfer-learning]
status: draft
---

<!-- Added 2026-12-02 from Stanford CS229 lecture notes (2026), chapter 15 (foundation models overview: pretraining and adaptation, linear probe, finetuning, LP-FT, LoRA; left out on 2026-11-21 and now added by owner decision) and Bommasani et al., "On the Opportunities and Risks of Foundation Models" (2021), section 1.1 (emergence and homogenization), in our own wording. The parameter-count proposition and its proof are our own. Chapter 16 of CS229 (supervised pretraining, contrastive learning, semantic retrieval) is not treated here. -->

Language models (@def-pretraining-finetuning) and image models trained on large unlabelled data share one pattern: a single model is trained once and then adapted to many tasks. Since about 2018 this has become the usual way to build AI systems, and it has its own name.

::: {#def-foundation-model .definition name="Foundation model"}

A *foundation model* is a model trained on broad data, generally by self-supervised learning at scale, that can be adapted to a wide range of downstream tasks. Building and using one has two phases.

1. *Pretraining* minimises a self-supervised loss over an unlabelled dataset $\{x^{(1)},\dots,x^{(n)}\}$,
$$
L_{\text{pre}}(\theta)=\frac1n\sum_{i=1}^{n}\ell_{\text{pre}}\bigl(x^{(i)},\theta\bigr),
$$
where $\ell_{\text{pre}}$ is built from the example itself, for instance next-token prediction (@prp-next-token-mle) or the prediction of masked patches. It gives parameters $\hat\theta$.
2. *Adaptation* uses the pretrained model for a downstream task, with a labelled dataset $\{(x^{(i)}_{\text{task}},y^{(i)}_{\text{task}})\}_{i\le n_{\text{task}}}$ that is usually much smaller than the pretraining data.

:::

If only a handful of labelled examples are available, say five to ten, the setting is called *few-shot* learning; if there are none and the model is given only a description of the task, *zero-shot*. In the common case of a language model, the examples or the description are written into the prompt and the model is not changed at all.

::: {#def-adaptation-methods .definition name="Probing, finetuning and LP-FT"}

Let $\boldsymbol\phi_\theta(x)\in\mathbb{R}^m$ be the representation of an input $x$ computed by the pretrained model, and $\ell_{\text{task}}$ a task loss.

1. *Linear probing* freezes $\hat\theta$ and trains only a linear head $\mathbf{w}$, by minimising $\frac1{n_{\text{task}}}\sum_i\ell_{\text{task}}\bigl(y^{(i)}_{\text{task}},\mathbf{w}^{\mathsf T}\boldsymbol\phi_{\hat\theta}(x^{(i)}_{\text{task}})\bigr)$ over $\mathbf{w}$.
2. *Finetuning* minimises the same objective over $\mathbf{w}$ and $\theta$ together, starting at $\theta=\hat\theta$ and a random $\mathbf{w}$.
3. *LP-FT* first runs linear probing, then finetunes starting at $\theta=\hat\theta$ and at the probed head $\mathbf{w}$.

:::

These are the feature extraction and fine-tuning of @def-transfer-learning, written for any pretrained representation. In LP-FT the first stage finds a readout of the pretrained features, and the second lets the features adapt to the task; it was proposed to avoid distorting good features by finetuning from a random head, and can improve performance on data from a different distribution in some settings. *Continued pretraining* keeps the pretraining loss but changes the data, which helps when the new data are closer to the target domain.

::: {#def-lora .definition name="Low-rank adaptation (LoRA)"}

Let a linear layer of the pretrained model have weight $W_0\in\mathbb{R}^{d_{\text{out}}\times d_{\text{in}}}$ and compute $\mathbf{h}=W_0\mathbf{x}$. *LoRA* freezes $W_0$ and trains only a low-rank update: for a rank $r\ll\min(d_{\text{out}},d_{\text{in}})$,

$$
\mathbf{h}=W_0\mathbf{x}+\frac{\alpha}{r}BA\mathbf{x},\qquad B\in\mathbb{R}^{d_{\text{out}}\times r},\quad A\in\mathbb{R}^{r\times d_{\text{in}}},
$$

where $\alpha$ is a constant and $\alpha/r$ the *scaling factor*. One of the two factors, say $B$, is initialised to $\mathbf{0}$.

:::

::: {#prp-lora-parameters .proposition name="Parameters of LoRA"}

The LoRA update has $r(d_{\text{out}}+d_{\text{in}})$ trainable parameters, fewer than the $d_{\text{out}}d_{\text{in}}$ of a full update exactly when $r<\dfrac{d_{\text{out}}d_{\text{in}}}{d_{\text{out}}+d_{\text{in}}}$. With $B=\mathbf{0}$ at the start, the adapted model computes the same function as the pretrained model.

:::

::: {.proof}

1. $B$ has $d_{\text{out}}r$ entries and $A$ has $rd_{\text{in}}$, which gives $r(d_{\text{out}}+d_{\text{in}})$ parameters.
2. This is less than $d_{\text{out}}d_{\text{in}}$ if and only if $r<d_{\text{out}}d_{\text{in}}/(d_{\text{out}}+d_{\text{in}})$; for a square layer, $d_{\text{out}}=d_{\text{in}}=d$, this is $r<d/2$.
3. If $B=\mathbf{0}$ then $BA=0$, so $\mathbf{h}=W_0\mathbf{x}$ and the first step starts from the pretrained function.

:::

For $d_{\text{out}}=d_{\text{in}}=4096$ and $r=8$ the update has $65{,}536$ parameters, against $16{,}777{,}216$ for a full update. Only the *change* of the weights is low rank; the adapted matrix $W_0+\frac\alpha rBA$ usually still has full rank.

::: {#fig-foundation-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (pre) at (0,0) {pretrained\\$\hat\theta$};
\node[box] (fp) at (5,1.5) {linear probing: train $\mathbf{w}$};
\node[hl box] (ft) at (5,0.5) {finetuning: train $\mathbf{w},\theta$};
\node[box] (lp) at (5,-0.5) {LP-FT: probe, then finetune};
\node[hl box] (lo) at (5,-1.5) {LoRA: train $A,B$, freeze $W_0$};
\foreach \n in {fp,ft,lp,lo} { \draw[map] (pre) -- (\n); }
\end{tikzpicture}
\end{center}
```

One pretrained model, several ways to adapt it; shaded: the methods that change the representation or add trainable weights inside it

:::

::: {#rmk-lora-practice .remark name="What LoRA does and does not save"}

LoRA reduces the memory for the gradients and optimiser state of the trained weights. It does not remove the frozen weights $W_0$ from memory or from the forward and backward passes, nor the activations kept for backpropagation, so when those dominate the saving in training memory and compute is small. Its main use is serving many users: each adapter is small, so many task-specific adapters can sit next to one base model and be swapped quickly, and several training jobs can share the base weights. A low-rank update is also a restriction, and for a large shift of distribution full finetuning may be better.

:::

::: {#rmk-emergence-homogenization .remark name="Emergence and homogenization"}

Bommasani et al. name two consequences of the paradigm. *Emergence*: the behaviour of the system is induced rather than designed, and at scale new abilities appear that were not trained for. GPT-3, with $175$ billion parameters against $1.5$ billion for GPT-2, can be adapted to a new task from a prompt alone (*in-context learning*), a property that was neither trained for nor anticipated. *Homogenization*: methods are consolidated, so that most advanced models for a language task are adapted from a few foundation models, and the same transformer-based approach is applied to text, images, speech and other data. Homogenization gives high leverage, since an improvement in the foundation model improves all adapted models; but flaws, biases and unexpected failure modes are inherited by all of them, and emergence makes them hard to foresee. Reducing this risk is, in their words, the central challenge of the paradigm.

:::
