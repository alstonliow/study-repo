---
title: "Transformers"
sources: [cs188-24, cs231n-13, cs231n-14, cs231na-3]
requires: [ai/sequence-models/position-representations, ai/dl-training/training-deep-networks]
aliases: [ai/deep-learning/attention-and-transformers]   # old ids (moved)
status: draft
---

<!-- Edited 2026-12-03 (owner decision, merge plan): one sentence and a related= link on the norm-placement remark pointing to def-rmsnorm (ai/language-models/transformer-lm-components, Stanford CS336 Assignment 1). Status draft for review. -->

<!-- Added 2026-11-19 from UC Berkeley CS188 (Fall 2025), Lecture 24 (tokenization, word embeddings, autoregressive models, self-attention, multi-headed attention, the transformer architecture), in our own wording; the attention numbers were computed with NumPy; the permutation property and its proof are our addition. -->

<!-- Added 2026-11-21 from Stanford CS231n course notes (Attention: general attention layers, masked and multi-head self-attention; Transformers: multi-headed attention step by step, encoder and decoder blocks, layer normalization and MLP) and Assignment 3 (transformer captioning), in our own wording; the variance proposition and its proof are our own. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 5): embeddings, self-attention, score variance and cross-attention moved to ai/sequence-models/self-attention, the sinusoidal encoding to ai/sequence-models/position-representations (block ids unchanged); head shapes, the decoder-only model, the parameter count and the layer norms of the encoder-decoder are our own wording, no course source; the norm-placement remark became prose. -->

Self-attention (@def-self-attention) lets every position read the others, but with a single set of weights, and its output rows are only weighted averages of linear maps of the inputs. What turns it into a model that can predict text? Several attention computations side by side, a small network applied to every position, two devices that keep a deep stack trainable, and many copies of this block.

::: {#def-multi-head-attention .definition name="Multi-head attention"}

*Multi-head attention* with $h$ heads computes $h$ self-attentions in parallel, each with its own $W_Q^{(i)},W_K^{(i)},W_V^{(i)}$ (usually with $d_k=d_v=d/h$), concatenates their outputs to an $n\times d$ matrix and multiplies by an output matrix $W_O\in\mathbb R^{d\times d}$.

:::

::: {#fig-attention-and-transformers-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (h0) at (0.0,0) {head 1};
\draw[map] (2.4,-1.3) -- (h0.south);
\draw[map] (h0.north) -- (2.4,1.1);
\node[box] (h1) at (1.6,0) {head 2};
\draw[map] (2.4,-1.3) -- (h1.south);
\draw[map] (h1.north) -- (2.4,1.1);
\node[box] (h2) at (3.2,0) {head 3};
\draw[map] (2.4,-1.3) -- (h2.south);
\draw[map] (h2.north) -- (2.4,1.1);
\node[box] (h3) at (4.80,0) {head 4};
\draw[map] (2.4,-1.3) -- (h3.south);
\draw[map] (h3.north) -- (2.4,1.1);
\node[lab] at (2.4,-1.5) {$X$};
\node[hl box] at (2.4,1.4) {concatenate, then $W_O$};
\end{tikzpicture}
\end{center}
```

Multi-head attention runs several attention heads with their own projections in parallel and mixes their concatenated outputs with $W_O$

:::

Different heads can attend to different things at once, say one to the previous token and another to the subject of the sentence. @exm-attention-and-transformers-heads computes two heads by hand. In code, with $d_k=d_v=d/h$, the matrix $W_Q^{(i)}$ is a block of $d/h$ columns of one matrix $W_Q\in\mathbb R^{d\times d}$, and all heads are computed together by rearranging axes (@exm-einsum-heads):

1. $XW_Q$, of shape $(n,d)$, is reshaped to $(n,h,d/h)$ and transposed to $(h,n,d/h)$; the same for keys and values.
2. Each head runs the attention of @def-self-attention, with scores divided by $\sqrt{d/h}$, giving $(h,n,d/h)$.
3. Transposing to $(n,h,d/h)$ and reshaping to $(n,d)$ gives the concatenation $C$, and the output is $CW_O$.

Backward, with the notation of @prp-attention-backward, is the same in reverse: $G_{W_O}=C^{\top}G_O$, and $G_C=G_OW_O^{\top}$ is split by columns among the heads.

::: {#def-transformer-block .definition name="Transformer block"}

A *transformer block* maps $X\in\mathbb R^{n\times d}$ to a matrix of the same shape by
$$
X'=X+\operatorname{MultiHead}\bigl(\operatorname{LN}(X)\bigr),\qquad X''=X'+\operatorname{MLP}\bigl(\operatorname{LN}(X')\bigr),
$$
where $\operatorname{LN}$ is layer normalisation (@def-layer-normalization), applied to each row by itself, and the MLP (@def-multi-layer-perceptron) is also applied to each row separately:
$$
\operatorname{MLP}(\mathbf x)=W_2\,\phi(W_1\mathbf x+\mathbf b_1)+\mathbf b_2,
$$
with a hidden layer of width $d_{\text{ff}}$, usually $4d$, and $\phi$ a ReLU or its smooth variant GELU. A *transformer* embeds the tokens, adds positional encodings, applies $L$ blocks, normalises each final row once more, and maps it to scores over the vocabulary with a linear layer.

:::

::: {#fig-attention-and-transformers-4}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (b0) at (0.0,0) {$X$};
\node[box] (b1) at (1.75,0) {LN};
\draw[map] (b0) -- (b1);
\node[hl box] (b2) at (3.5,0) {MultiHead};
\draw[map] (b1) -- (b2);
\node[box] (b3) at (5.25,0) {$+$};
\draw[map] (b2) -- (b3);
\node[box] (b4) at (7.0,0) {LN};
\draw[map] (b3) -- (b4);
\node[hl box] (b5) at (8.75,0) {MLP};
\draw[map] (b4) -- (b5);
\node[box] (b6) at (10.5,0) {$+$};
\draw[map] (b5) -- (b6);
\draw[map] (b0.north) to[out=50, in=130] (b3.north);
\draw[map] (b3.north) to[out=50, in=130] (b6.north);
\end{tikzpicture}
\end{center}
```

A pre-norm transformer block: layer norm, multi-head attention and a residual connection, then layer norm, a row-wise MLP and a second residual connection

:::

Attention mixes information between positions; the MLP processes each position on its own; the residual connections (@def-residual-connection) and layer normalisation keep gradients well-behaved through dozens of blocks. Every block keeps the shape $n\times d$, so blocks stack freely. The attention scores cost $O(n^{2}d)$ per layer, which is what limits the context length $n$.

The original transformer normalised after each residual addition (*post-norm*, $X\gets\operatorname{LN}(X+\text{sublayer}(X))$). The block above normalises the input of each sublayer instead (*pre-norm*). This leaves an unnormalised identity path through the whole stack, trains more stably in deep models and is the usual choice today; it is also why one more layer norm is needed at the top. Recent language models replace layer normalisation by RMSNorm (@def-rmsnorm). With dropout (@def-dropout), it acts on each sublayer's output before the residual sum, in post-norm form $X\gets\operatorname{LN}(X+\operatorname{drop}(\text{sublayer}(X)))$.

## The whole model

A *decoder-only* transformer, the usual language model, has a causal mask in every head, so that row $i$ of the output predicts token $i+1$ from tokens $1,\dots,i$. Its parameters are the embedding $E\in\mathbb R^{V\times d}$, position vectors $\mathbf p_i$ (@sec-ai-sequence-models-position-representations), the weights of $L$ blocks (each block has its own), one last layer norm, and the output layer $W_U\in\mathbb R^{d\times V}$, $\mathbf b\in\mathbb R^{V}$.

```{=latex}
\begin{algorithm}
\caption{Forward pass of a decoder-only transformer}
\begin{algorithmic}
\INPUT tokens $t_1,\dots,t_n$
\OUTPUT $P\in\mathbb R^{n\times V}$, row $i$ a distribution for token $i+1$
\STATE $X_i\gets E_{t_i}+\mathbf p_i$ for all $i$ \COMMENT{shape $(n,d)$}
\FOR{each block $\ell=1,\dots,L$}
    \STATE $Y\gets\operatorname{LN}(X)$ \COMMENT{$(n,d)$}
    \STATE $Q,K,V\gets YW_Q,\ YW_K,\ YW_V$
    \STATE split $Q,K,V$ into heads \COMMENT{$(h,n,d/h)$}
    \FOR{each head $j$}
        \STATE $O_j\gets$ causal attention of $Q_j,K_j,V_j$
    \ENDFOR
    \STATE $X\gets X+[O_1,\dots,O_h]\,W_O$ \COMMENT{$(n,d)$}
    \STATE $X\gets X+\operatorname{MLP}(\operatorname{LN}(X))$ \COMMENT{$(n,d)$}
\ENDFOR
\STATE $H\gets\operatorname{LN}(X)$
\STATE $z_i\gets H_iW_U+\mathbf b$ for all $i$ \COMMENT{shape $(n,V)$}
\STATE $P_i\gets\operatorname{softmax}(z_i)$ for all $i$
\RETURN $P$
\end{algorithmic}
\end{algorithm}
```

Training compares row $i$ with the true token $i+1$ (@sec-ai-language-models-language-models), and the backward pass goes through these lines in reverse order.

*How many parameters?* Without biases in attention, one block has $4d^2$ in $W_Q,W_K,W_V,W_O$, $2d\,d_{\text{ff}}+d_{\text{ff}}+d$ in its MLP and $4d$ in its two layer norms. For $d=768$ and $d_{\text{ff}}=3072$ that is $7\,084\,800$ per block, two thirds of it in the MLP. The number of heads does not change it.

## Encoder and decoder

Translation needs an input sequence as well as the output produced so far. The original transformer has a part for each.

::: {#def-encoder-decoder-transformer .definition name="Encoder–decoder transformer"}

An *encoder–decoder transformer* maps an input sequence to an output sequence. The *encoder* is a stack of transformer blocks (@def-transformer-block) without a mask applied to the embedded input, followed by a layer norm, giving $Z\in\mathbb{R}^{m\times d}$. Each *decoder block* applies, to the embedded output prefix $X$, three residual sublayers, each with layer normalization on its input:
$$
\begin{aligned}
X&\gets X+\operatorname{MaskedMultiHead}(\operatorname{LN}(X)),\\
X&\gets X+\operatorname{CrossAttention}(\operatorname{LN}(X),Z),\\
X&\gets X+\operatorname{MLP}(\operatorname{LN}(X)).
\end{aligned}
$$

The first has a causal mask; the second is cross-attention (@def-cross-attention) with $h$ heads, as in multi-head attention. After the last block, a layer norm, a linear layer and a softmax on each row predict the next output token.

:::

The decoder predicts one token at a time, and cross-attention lets every output position look at the whole input. In image captioning the input is a set of image features from a convolutional network or a vision transformer (@sec-ai-sequence-models-vision-transformers), and the decoder generates the caption. If the whole image is one vector ($m=1$), every cross-attention weight is $1$, and all positions receive the same value vector from the image.
