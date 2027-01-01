---
title: "Vision Transformers"
sources: [cs231na-3]
requires: [ai/sequence-models/attention-and-transformers, ai/convolutional-networks/convolutional-layers]
aliases: [ai/deep-learning/vision-transformers]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS231n Assignment 3 (vision transformer on CIFAR-10: patch embedding, encoder layers, average pooling, positional encoding), in our own wording; the cost proposition, its proof and the numbers are our own. -->

A transformer (@def-transformer-block) works on a sequence of vectors. A *vision transformer* (ViT) turns an image into such a sequence by cutting it into square patches, and then uses an unmasked transformer encoder exactly as for text. @exm-vision-transformers-forward runs a $4\times4$ image through one with all numbers.

::: {#def-patch-embedding .definition name="Patch embedding"}

Let an image have shape $C\times H\times W$ and let $P$ divide $H$ and $W$. The *patch embedding* cuts the image into $N=HW/P^2$ non-overlapping patches of $P\times P$ pixels, flattens each to a vector of length $CP^2$, and maps it to $\mathbb{R}^d$ by one shared linear layer $E\in\mathbb{R}^{d\times CP^2}$ with a bias. It equals a convolutional layer (@def-convolutional-layer) with $d$ filters of size $P$ and stride $S=P$.

:::

::: {#fig-vision-transformers-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\foreach \c in {0,...,11} {
  \foreach \r in {0,...,7} {
    \draw[cell frame] ({0.32*\c},{-0.32*\r}) rectangle ({0.32*\c+0.32},{0.32-0.32*\r});
  }
}
\draw[emph] (0.00,0.32) rectangle (1.28,-0.96);
\node[lab] at (0.64,-0.32) {$0$};
\draw[emph] (1.28,0.32) rectangle (2.56,-0.96);
\node[lab] at (1.92,-0.32) {$1$};
\draw[emph] (2.56,0.32) rectangle (3.84,-0.96);
\node[lab] at (3.20,-0.32) {$2$};
\draw[emph] (0.00,-0.96) rectangle (1.28,-2.24);
\node[lab] at (0.64,-1.60) {$3$};
\draw[hl] (1.28,-0.96) rectangle (2.56,-2.24);
\node[lab] at (1.92,-1.60) {$4$};
\draw[emph] (2.56,-0.96) rectangle (3.84,-2.24);
\node[lab] at (3.20,-1.60) {$5$};
\draw[cell frame] (4.80,-0.9) rectangle (5.25,-0.45);
\node[lab,tick] at (5.025,-0.675) {$0$};
\draw[cell frame] (5.25,-0.9) rectangle (5.70,-0.45);
\node[lab,tick] at (5.475,-0.675) {$1$};
\draw[cell frame] (5.70,-0.9) rectangle (6.15,-0.45);
\node[lab,tick] at (5.925,-0.675) {$2$};
\draw[cell frame] (6.15,-0.9) rectangle (6.60,-0.45);
\node[lab,tick] at (6.375,-0.675) {$3$};
\draw[hl cell] (6.60,-0.9) rectangle (7.05,-0.45);
\node[lab,tick] at (6.825,-0.675) {$4$};
\draw[cell frame] (7.05,-0.9) rectangle (7.50,-0.45);
\node[lab,tick] at (7.275,-0.675) {$5$};
\draw[->] (3.95,-0.65) -- (4.7,-0.65);
\node[lab] at (6.15,-0.2) {$N=6$ tokens};
\end{tikzpicture}
\end{center}
```

Patch embedding of an $8\times12$ image with $P=4$: six patches, numbered row by row, become a sequence of six tokens, each the flattened patch ($CP^2$ numbers) mapped linearly to $\mathbb{R}^d$.

:::

::: {#def-vision-transformer .definition name="Vision transformer"}

A *vision transformer* for $K$ classes embeds the $N$ patches (@def-patch-embedding), adds positional encodings (learnt, or sinusoidal as in @def-sinusoidal-positional-encoding), applies $L$ transformer blocks without a mask, pools the $N$ output vectors into one, and maps it to $K$ scores by a linear layer. The pooling is either the average of the $N$ vectors or the output at an extra learnt *class token* prepended to the sequence (it then gets a positional encoding of its own, the usual setting).

:::

::: {#fig-vision-transformers-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0.00,0.00) rectangle (0.60,-0.60);
\node[tick] at (0.30,-0.30) {$1$};
\draw[cell frame] (0.60,0.00) rectangle (1.20,-0.60);
\node[tick] at (0.90,-0.30) {$2$};
\draw[cell frame] (1.20,0.00) rectangle (1.80,-0.60);
\node[tick] at (1.50,-0.30) {$3$};
\draw[cell frame] (0.00,-0.60) rectangle (0.60,-1.20);
\node[tick] at (0.30,-0.90) {$4$};
\draw[cell frame] (0.60,-0.60) rectangle (1.20,-1.20);
\node[tick] at (0.90,-0.90) {$5$};
\draw[cell frame] (1.20,-0.60) rectangle (1.80,-1.20);
\node[tick] at (1.50,-0.90) {$6$};
\draw[map] (2.0,-0.6) -- (2.7,-0.6);
\node[hl box] at (3.0,-0.6) {cls};
\node[small vertex] at (3.75,-0.6) {$1$};
\node[small vertex] at (4.35,-0.6) {$2$};
\node[small vertex] at (4.95,-0.6) {$3$};
\node[small vertex] at (5.55,-0.6) {$4$};
\node[small vertex] at (6.15,-0.6) {$5$};
\node[small vertex] at (6.75,-0.6) {$6$};
\node[box, text width=3.6cm] (enc) at (5.0,0.8) {transformer encoder};
\draw[map] (3.1,-0.25) -- (3.1,0.45);
\node[hl box] (hd) at (8.4,0.8) {class head};
\draw[map] (enc) -- (hd);
\end{tikzpicture}
\end{center}
```

A vision transformer: the image is cut into patches, each patch becomes a token, a class token is prepended, and the class token's final state feeds the classifier

:::

::: {#prp-vit-attention-cost .proposition name="Cost of attention in a vision transformer"}

With $N=HW/P^2$ tokens of width $d$, the attention scores and the weighted sums of one layer (ignoring the query, key, value and output projections) cost $\Theta(N^2d)$ operations, and a model with $L$ layers $\Theta(LN^2d)$.

:::

::: {.proof}

1. Each of the $h$ heads has a score matrix $QK^{\mathsf T}$ with $N^2$ entries, each an inner product of length $d/h$: $N^2d$ multiplications in all. The products of the $N\times N$ weight matrices with the values cost the same.
2. Layers are independent, so the total is $L$ times one layer.

:::

For a $224\times224$ image and $P=16$, $N=196$; for a $32\times32$ CIFAR-10 image and $P=4$, $N=64$. The projections cost $\Theta(Nd^2)$ per layer, so when $N$ is smaller than $d$ they, not the attention, dominate.
