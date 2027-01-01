---
title: "Generative Models and Autoregressive Image Models"
sources: [cs231n-15]
requires: [ai/deep-unsupervised-learning/autoregressive-models, ai/deep-unsupervised-learning/variational-autoencoders, ai/convolutional-networks/convolutional-layers, ai/sequence-models/recurrent-neural-networks]
aliases: [ai/unsupervised-learning/autoregressive-image-models]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS231n course notes (Generative modeling: supervised versus unsupervised learning, explicit and implicit density models, PixelRNN, PixelCNN and masked convolutions), in our own wording; the masking proposition and its proof are our own. Repaired 2027-01-01: the reach of the recurrent layers, remark written as prose, mask run added. TODO: Diagonal BiLSTM and the blind spot of masked stacks are from van den Oord et al. 2016, which is not in raw/. -->

Which network computes the conditionals of an image, and how can all of them be trained at once? The idea is the chain rule of @def-autoregressive-generative-model, applied to the pixels one after another.

Models differ in what they give for $p_\theta(\mathbf{x})$: its exact value (here), a bound (@def-vae), or only samples (GAN, @def-gan).

::: {#def-autoregressive-image-model .definition name="Autoregressive image model"}

Order the $n$ pixel values of an image $\mathbf{x}=(x_1,\dots,x_n)$ (row by row, and within a pixel the colour channels R, G, B). An *autoregressive image model* writes the density by the chain rule,

$$
p_\theta(\mathbf{x})=\prod_{i=1}^{n}p_\theta(x_i\mid x_1,\dots,x_{i-1}),
$$

each factor a softmax over the $256$ possible values of $x_i$ computed by a network from the earlier pixels. It is trained by maximizing the log-likelihood $\sum_i\log p_\theta(x_i\mid x_{<i})$ of the training images, a sum of cross entropy losses.

:::

Every distribution can be written this way, so nothing is assumed except the network's ability to represent the conditionals. The models differ in how they compute them. *PixelRNN* runs recurrent layers (LSTMs, @def-lstm) along the rows and columns, so that each pixel's state depends on the pixel to its left and the one above, and through them on all pixels above and to the left of it. Pixels above and to the right also come earlier; the variant called Diagonal BiLSTM scans from both upper corners and reaches every earlier pixel. PixelRNN is expressive but strictly sequential, in training as well as in sampling.

::: {#def-masked-convolution .definition name="Masked convolution"}

A *masked convolution* multiplies each $F\times F$ filter (@def-convolutional-layer, stride $1$, same padding, $F$ odd) by a fixed mask that zeroes the taps at the positions after the centre in raster order: all rows below the centre, and in the centre row all columns to its right. A mask of *type A* also zeroes the centre tap; a mask of *type B* keeps it. *PixelCNN* stacks one type-A layer followed by type-B layers, and outputs at each position the logits of that pixel's conditional.

:::

::: {#fig-autoregressive-image-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[hl cell] (0.00,0.00) rectangle (0.55,0.55);
\node[lab,tick] at (0.275,0.275) {$1$};
\draw[hl cell] (0.55,0.00) rectangle (1.10,0.55);
\node[lab,tick] at (0.825,0.275) {$1$};
\draw[hl cell] (1.10,0.00) rectangle (1.65,0.55);
\node[lab,tick] at (1.375,0.275) {$1$};
\draw[hl cell] (0.00,-0.55) rectangle (0.55,0.00);
\node[lab,tick] at (0.275,-0.275) {$1$};
\draw[cell frame] (0.55,-0.55) rectangle (1.10,0.00);
\node[lab,tick] at (0.825,-0.275) {$0$};
\draw[cell frame] (1.10,-0.55) rectangle (1.65,0.00);
\node[lab,tick] at (1.375,-0.275) {$0$};
\draw[cell frame] (0.00,-1.10) rectangle (0.55,-0.55);
\node[lab,tick] at (0.275,-0.825) {$0$};
\draw[cell frame] (0.55,-1.10) rectangle (1.10,-0.55);
\node[lab,tick] at (0.825,-0.825) {$0$};
\draw[cell frame] (1.10,-1.10) rectangle (1.65,-0.55);
\node[lab,tick] at (1.375,-0.825) {$0$};
\node[lab] at (0.825,0.85) {type A};
\draw[hl cell] (2.60,0.00) rectangle (3.15,0.55);
\node[lab,tick] at (2.875,0.275) {$1$};
\draw[hl cell] (3.15,0.00) rectangle (3.70,0.55);
\node[lab,tick] at (3.425,0.275) {$1$};
\draw[hl cell] (3.70,0.00) rectangle (4.25,0.55);
\node[lab,tick] at (3.975,0.275) {$1$};
\draw[hl cell] (2.60,-0.55) rectangle (3.15,0.00);
\node[lab,tick] at (2.875,-0.275) {$1$};
\draw[hl cell] (3.15,-0.55) rectangle (3.70,0.00);
\node[lab,tick] at (3.425,-0.275) {$1$};
\draw[cell frame] (3.70,-0.55) rectangle (4.25,0.00);
\node[lab,tick] at (3.975,-0.275) {$0$};
\draw[cell frame] (2.60,-1.10) rectangle (3.15,-0.55);
\node[lab,tick] at (2.875,-0.825) {$0$};
\draw[cell frame] (3.15,-1.10) rectangle (3.70,-0.55);
\node[lab,tick] at (3.425,-0.825) {$0$};
\draw[cell frame] (3.70,-1.10) rectangle (4.25,-0.55);
\node[lab,tick] at (3.975,-0.825) {$0$};
\node[lab] at (3.425,0.85) {type B};
\end{tikzpicture}
\end{center}
```

The $3\times3$ masks of PixelCNN (@def-masked-convolution): kept taps (1) lie in the row above or to the left in the centre row; type A also drops the centre, so the first layer never sees the pixel it predicts.

:::

::: {#prp-masked-convolution-causal .proposition name="Masked convolutions see only earlier pixels"}

In PixelCNN (one channel per pixel for simplicity), the output at position $i$ depends only on the input pixels $x_j$ with $j<i$ in raster order.

:::

::: {.proof}

1. Say a feature map is *causal* if its value at position $i$ depends only on inputs $x_j$ with $j<i$ (*strictly*), or with $j\le i$ (*weakly*).
2. The input itself is weakly causal. A type-A layer combines input values at positions strictly before $i$ in raster order (the kept taps lie in earlier rows, or in the same row to the left), so its output is strictly causal.
3. A type-B layer applied to a strictly causal map combines its values at positions $j\le i$, each depending on inputs before $j$, hence before $i$; so its output is again strictly causal, and element-wise activations preserve this.
4. By induction over the layers, the final output is strictly causal.

:::

So during training all $n$ conditionals are computed in one parallel forward pass over the real image, unlike PixelRNN. Sampling is still sequential: the model must be run once per pixel, feeding each sampled value back before computing the next.

```{=latex}
\begin{algorithm}
\caption{Sampling from an autoregressive image model}
\begin{algorithmic}
\INPUT trained conditionals $p_\theta(x_i\mid x_{<i})$, number $n$ of pixel values
\OUTPUT a sampled image $\mathbf{x}$
\STATE $\mathbf{x}\gets$ all zeros
\FOR{$i=1$ \TO $n$}
    \STATE compute the logits of $x_i$ by a forward pass on the current $\mathbf{x}$
    \STATE draw $x_i$ from their softmax
\ENDFOR
\RETURN $\mathbf{x}$
\end{algorithmic}
\end{algorithm}
```

@exm-autoregressive-image-models-mask applies a type-A mask to a small image.

The exact likelihood makes these models easy to train and to compare, in bits per dimension (@def-bits-per-dimension), and their samples are diverse. The price is that one image needs $n$ network evaluations.

A plain masked stack also has a *blind spot*: with $3\times3$ masks, some pixels above and to the right of $i$ never enter its receptive field: a layer reaches one column to the right only by going one row up, so a pixel $r$ rows up and more than $r$ columns to the right is never read. Gated PixelCNN removes it by splitting the computation into a vertical and a horizontal stack. The same factorization over tokens is the basis of language models (@def-autoregressive-model).
