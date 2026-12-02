---
title: "Sequence-to-Sequence Models and Attention in RNNs"
sources: [res-sutskever-2014-seq2seq-model, res-sutskever-2014-seq2seq-reversing-the-source, res-bahdanau-2015-attention-decoder-with-attention, res-bahdanau-2015-attention-bidirectional-encoder, res-slp3-encoder-decoder-details]
requires: [ai/sequence-models/lstm, ai/sequence-models/attention-and-transformers]
status: draft
---

<!-- Added 2026-12-02 from Sutskever, Vinyals and Le, "Sequence to Sequence Learning with Neural Networks" (2014), sections 2 and 3.3; Bahdanau, Cho and Bengio, "Neural Machine Translation by Jointly Learning to Align and Translate" (ICLR 2015), sections 3.1 and 3.2; and Jurafsky and Martin, SLP3 (Aug 2026 draft), section 13.3 (teacher forcing), in our own wording. The factorisation proposition, its proof and the bottleneck remark are our own. -->

Many tasks map one sequence to another of a different length: translation, summarisation, question answering. A recurrent network (@def-vanilla-rnn) that emits one output per input cannot do this when the alignment between the two sequences is unknown. The *encoder–decoder* design splits the work in two.

::: {#def-seq2seq .definition name="Sequence-to-sequence model"}

A *sequence-to-sequence* model maps an input sequence $\mathbf{x}=(x_1,\dots,x_n)$ to an output sequence $y=(y_1,\dots,y_m)$, the lengths $n$ and $m$ being different and unknown in advance. An *encoder* RNN reads $\mathbf{x}$ and produces a summary $\mathbf{v}\in\mathbb{R}^d$, for example its last hidden state $\mathbf{h}_n$. A *decoder* RNN with state $\mathbf{s}_i$, started from $\mathbf{s}_0=\mathbf{v}$, defines the next-token distribution

$$
P(y_i\mid y_1,\dots,y_{i-1},\mathbf{x})=\operatorname{softmax}\bigl(W\mathbf{s}_i\bigr)_{y_i},\qquad \mathbf{s}_i=f(\mathbf{s}_{i-1},y_{i-1}),
$$

where $f$ is the update of an LSTM (@def-lstm) and $y_0$ is a start symbol. The decoder stops when it outputs a special end-of-sequence token.

:::

The decoder is a language model whose first state is set by the input, so it is *conditional*. It is trained by maximum likelihood.

::: {#prp-seq2seq-factorization .proposition name="Likelihood of an output sequence"}

For a model of @def-seq2seq, the probability of an output $y$ given $\mathbf{x}$ is

$$
P(y\mid\mathbf{x})=\prod_{i=1}^{m}P(y_i\mid y_{<i},\mathbf{x}),\qquad -\log P(y\mid\mathbf{x})=\sum_{i=1}^{m}\ell_i,\quad \ell_i=-\log P(y_i\mid y_{<i},\mathbf{x}),
$$

where $y_{<i}=(y_1,\dots,y_{i-1})$ and $y_m$ is the end-of-sequence token.

:::

::: {.proof}

1. By the chain rule of probability, $P(y_1,\dots,y_m\mid\mathbf{x})=\prod_{i=1}^{m}P(y_i\mid y_{<i},\mathbf{x})$ for any distribution over sequences.
2. The decoder defines each factor in this product, so the product is the probability the model assigns to $y$.
3. Taking $-\log$ turns the product into the sum of the per-token cross-entropy losses $\ell_i$ (@def-cross-entropy-loss).

:::

::: {#def-teacher-forcing .definition name="Teacher forcing"}

In *teacher forcing*, training feeds the decoder the gold previous token $y_{i-1}$ from the training pair, instead of the token it predicted itself, when computing $P(y_i\mid y_{<i},\mathbf{x})$. All $m$ losses $\ell_i$ of @prp-seq2seq-factorization can then be computed in one pass, and an early mistake does not corrupt the later inputs.

:::

At test time no gold output exists, so the decoder must be fed its own outputs one at a time, as in @sec-ai-sequence-models-beam-search.

::: {#fig-encoder-decoder-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (e1) at (0,0) {$x_1$};
\node[box] (e2) at (1.3,0) {$x_2$};
\node[box] (e3) at (2.6,0) {$x_3$};
\draw[map] (e1) -- (e2);
\draw[map] (e2) -- (e3);
\node[hl box] (v) at (4.2,0) {$\mathbf{v}$};
\draw[map] (e3) -- (v);
\node[box] (d1) at (5.8,0) {$y_1$};
\node[box] (d2) at (7.1,0) {$y_2$};
\node[box] (d3) at (8.4,0) {$y_3$};
\draw[map] (v) -- (d1);
\draw[map] (d1) -- (d2);
\draw[map] (d2) -- (d3);
\node[tick, below] at (1.3,-0.5) {encoder};
\node[tick, below] at (7.1,-0.5) {decoder};
\end{tikzpicture}
\end{center}
```

An encoder–decoder RNN: the whole input is squeezed into one vector $\mathbf{v}$, from which the decoder generates the output

:::

::: {#rmk-reverse-source .remark name="Reversing the source"}

Sutskever, Vinyals and Le trained deep LSTMs of this kind for English-to-French translation. They found that feeding the source sentence in reverse order, but not the target, improved results markedly. Reversing puts the first source words next to the first target words, which creates short dependencies between input and output and makes optimisation easier; the LSTM then handled long sentences as well.

:::

::: {#rmk-fixed-vector-bottleneck .remark name="The fixed-vector bottleneck"}

In @def-seq2seq every output token depends on the input only through $\mathbf{v}$, whose size $d$ is fixed. A sentence of any length has to fit into the same $d$ numbers, and the information has to survive many recurrent steps. Bahdanau, Cho and Bengio observed that this makes long sentences hard and removed the bottleneck with attention.

:::

::: {#def-bidirectional-rnn .definition name="Bidirectional encoder and annotations"}

A *bidirectional RNN* runs a forward RNN over $x_1,\dots,x_n$ and a backward RNN over $x_n,\dots,x_1$, giving forward states $\overrightarrow{\mathbf{h}}_j$ and backward states $\overleftarrow{\mathbf{h}}_j$. The *annotation* of position $j$ is their concatenation

$$
\mathbf{h}_j=\begin{pmatrix}\overrightarrow{\mathbf{h}}_j\\\overleftarrow{\mathbf{h}}_j\end{pmatrix},
$$

so $\mathbf{h}_j$ summarises the words before and after $x_j$, with the strongest focus near $x_j$.

:::

::: {#def-rnn-attention .definition name="Attention decoder" related="def-cross-attention"}

Let $\mathbf{h}_1,\dots,\mathbf{h}_n$ be the annotations of the input. An *attention decoder* uses a different *context vector* $\mathbf{c}_i$ for each output position $i$:

$$
e_{ij}=a(\mathbf{s}_{i-1},\mathbf{h}_j),\qquad \alpha_{ij}=\frac{\exp(e_{ij})}{\sum_{k=1}^{n}\exp(e_{ik})},\qquad \mathbf{c}_i=\sum_{j=1}^{n}\alpha_{ij}\,\mathbf{h}_j,
$$

$$
\mathbf{s}_i=f(\mathbf{s}_{i-1},y_{i-1},\mathbf{c}_i),\qquad P(y_i\mid y_{<i},\mathbf{x})=g(y_{i-1},\mathbf{s}_i,\mathbf{c}_i),
$$

where the *alignment model* $a$ is a small feed-forward network trained together with all other parts and $g$ outputs a distribution over the vocabulary. The weights $\alpha_{i1},\dots,\alpha_{in}$ are positive and sum to $1$ (@def-softmax).

:::

::: {#fig-encoder-decoder-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \j in {1,2,3,4} { \node[box] (h\j) at (1.4*\j,0) {$\mathbf{h}_\j$}; }
\node[hl box] (c) at (3.5,1.9) {$\mathbf{c}_i$};
\foreach \j in {1,2,3,4} { \draw[map] (h\j) -- (c); }
\node[box] (s) at (3.5,3.5) {$\mathbf{s}_i$};
\draw[map] (c) -- (s);
\node[tick, right] at (3.6,0.95) {weights $\alpha_{ij}$};
\node[box] (sp) at (0.6,3.5) {$\mathbf{s}_{i-1}$};
\draw[map] (sp) -- (s);
\draw[map, dashed] (sp) to[bend right=25] (h1);
\end{tikzpicture}
\end{center}
```

One decoding step with attention: the previous decoder state $\mathbf{s}_{i-1}$ scores all annotations (dashed), the softmax weights $\alpha_{ij}$ form the context $\mathbf{c}_i$ as a weighted sum, and $\mathbf{c}_i$ enters the new state $\mathbf{s}_i$

:::

Since $\mathbf{c}_i=\sum_j\alpha_{ij}\mathbf{h}_j$ is an expected annotation when $\alpha_{ij}$ is read as the probability that output $i$ is translated from input $j$, the model learns a *soft alignment*; it is differentiable, so it is trained by backpropagation with no separate alignment step. The encoder no longer has to carry everything in one vector: information is spread over the annotations, and each output step retrieves what it needs.

This is the same mechanism as cross-attention (@def-cross-attention): the decoder state plays the query, the annotations play keys and values, and the score $a$ is a feed-forward network instead of a scaled dot product. The transformer keeps this idea, drops the recurrence, and uses it inside the encoder–decoder transformer of @def-encoder-decoder-transformer.
