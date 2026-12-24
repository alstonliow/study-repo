---
title: "Foundation Models and Their Adaptation"
sources: [res-stanford-cs229-notes-foundation-models-overview, res-bommasani-2021-foundation-models-emergence-and-homogenization]
requires: [ai/language-models/language-models, ai/convolutional-networks/transfer-learning]
status: draft
---

<!-- Added 2026-12-25 (learning path, AI stage 5): initialisation and gradients of a LoRA layer, training steps, merging and choice of layers, after Hu et al., "LoRA" (2021), in our own wording, no course source; the two remarks written as prose. -->

<!-- Added 2026-12-02 from Stanford CS229 lecture notes (2026), chapter 15 (foundation models overview: pretraining and adaptation, linear probe, finetuning, LP-FT, LoRA; left out on 2026-11-21 and now added by owner decision) and Bommasani et al., "On the Opportunities and Risks of Foundation Models" (2021), section 1.1 (emergence and homogenization), in our own wording. The parameter-count proposition and its proof are our own. Chapter 16 of CS229 (supervised pretraining, contrastive learning, semantic retrieval) is not treated here. -->

How can a model trained once, on huge unlabelled data, do a particular task for which there are few labelled examples? Language models (@def-pretraining-finetuning) and image models share one pattern: a single model is trained once and then adapted to many tasks. Since about 2018 this has become the usual way to build AI systems, and it has its own name.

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

where $\alpha$ is a constant and $\alpha/r$ the *scaling factor*. At the start $A$ is filled with small random numbers and $B$ with zeros.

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

To train $A$ and $B$ one needs their gradients. Backpropagation through the rest of the network delivers $g=\partial L/\partial\mathbf{h}$, the gradient of the loss at the output of the layer.

::: {#prp-lora-gradients .proposition name="Gradients of a LoRA layer"}

Let $s=\alpha/r$ and $g=\partial L/\partial\mathbf{h}$. Then
$$
\begin{aligned}
\frac{\partial L}{\partial B}&=s\,g\,(A\mathbf{x})^{\mathsf T},\qquad
\frac{\partial L}{\partial A}=s\,B^{\mathsf T}g\,\mathbf{x}^{\mathsf T},\\
\frac{\partial L}{\partial\mathbf{x}}&=(W_0+sBA)^{\mathsf T}g.
\end{aligned}
$$

:::

::: {.proof}

1. Put $\mathbf{u}=A\mathbf{x}\in\mathbb{R}^r$, so $\mathbf{h}=W_0\mathbf{x}+sB\mathbf{u}$.
2. Changing $B$ by $dB$ changes $\mathbf{h}$ by $s\,dB\,\mathbf{u}$, so $dL=g^{\mathsf T}(s\,dB\,\mathbf{u})=\sum_{ik}s\,g_iu_k\,dB_{ik}$: this is the first formula.
3. In the same way $\partial L/\partial\mathbf{u}=sB^{\mathsf T}g$. Since $u_k=\sum_jA_{kj}x_j$, $\partial L/\partial A_{kj}=(\partial L/\partial u_k)\,x_j$.
4. $\mathbf{h}=(W_0+sBA)\,\mathbf{x}$ is linear in $\mathbf{x}$, which gives the third formula; the layers below need it.

:::

This explains the start. With $B=\mathbf{0}$ the model computes the pretrained function; at the first step $\partial L/\partial A=0$ but $\partial L/\partial B\neq0$ in general, and once $B\ne0$, $A$ moves too. With both factors zero, $\mathbf{u}=\mathbf{0}$ and $B^{\mathsf T}g=\mathbf{0}$ for ever: neither gradient ever leaves zero.

For a mini-batch, put the inputs in the rows of $X\in\mathbb{R}^{n\times d_{\text{in}}}$; then $H$ and $G=\partial L/\partial H$ have shape $n\times d_{\text{out}}$.

```{=latex}
\begin{algorithm}
\caption{Training one linear layer with LoRA}
\begin{algorithmic}
\INPUT frozen $W_0$, rank $r$, $\alpha$, rate $\eta$, batches $X$
\OUTPUT the merged weight matrix
\STATE $A \gets$ small random $r\times d_{\text{in}}$ matrix
\STATE $B \gets 0$, of shape $d_{\text{out}}\times r$; $s \gets \alpha/r$
\FOR{each batch $X$}
  \STATE $U \gets XA^{\mathsf T}$
  \STATE $H \gets XW_0^{\mathsf T}+s\,UB^{\mathsf T}$
  \STATE obtain $G=\partial L/\partial H$ from the layers above
  \STATE $G_B \gets s\,G^{\mathsf T}U$; $G_A \gets s\,(GB)^{\mathsf T}X$
  \STATE send $G\,(W_0+sBA)$ to the layer below
  \STATE $B \gets B-\eta G_B$; $A \gets A-\eta G_A$
\ENDFOR
\RETURN $W_0+sBA$
\end{algorithmic}
\end{algorithm}
```

The plain gradient step can be replaced by Adam (@def-adam). Two steps in numbers: @exm-foundation-models-lora-step.

After training, the product is added into the weights once: $W_0+sBA$ gives the same outputs as the adapted layer and costs nothing extra at use (*merging*). In a transformer, LoRA is usually put on the query, key, value and output matrices of attention, sometimes also on the MLP; all other pretrained parameters stay frozen (Hu et al., 2021, "LoRA"). The rank and $\alpha$ are chosen on validation data.

What it saves is the memory for gradients and optimiser state. The frozen weights and the activations kept for backpropagation are still needed, so if those dominate, training saves little. Its main use is serving many tasks: the small pairs $(A,B)$ can be swapped on one shared base model. A low-rank change is also a restriction, and for a large shift of distribution full finetuning may be better.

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

This way of building systems has a risk (Bommasani et al., 2021). Many systems are adapted from a few foundation models (*homogenization*), so all of them inherit the flaws and biases of those models. And abilities that appear with scale without being trained for (*emergence*), such as solving a new task from a prompt alone, make the flaws hard to foresee.
