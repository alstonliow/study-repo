---
title: "Sequence-to-Sequence Models and Attention in RNNs"
sources: [res-sutskever-2014-seq2seq-model, res-sutskever-2014-seq2seq-reversing-the-source, res-bahdanau-2015-attention-decoder-with-attention, res-bahdanau-2015-attention-bidirectional-encoder, res-slp3-encoder-decoder-details]
requires: [ai/sequence-models/lstm]
status: draft
---

<!-- Added 2026-12-02 from Sutskever, Vinyals and Le, "Sequence to Sequence Learning with Neural Networks" (2014), sections 2 and 3.3; Bahdanau, Cho and Bengio, "Neural Machine Translation by Jointly Learning to Align and Translate" (ICLR 2015), sections 3.1 and 3.2; and Jurafsky and Martin, SLP3 (Aug 2026 draft), section 13.3 (teacher forcing), in our own wording. The factorisation proposition, its proof and the bottleneck paragraph are our own. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 5): one concrete choice of score, state update, start state and output (the pieces follow Bahdanau et al. in outline; the exact choice is ours); the remarks written as prose; the paragraph on cross-attention moved to the self-attention note. -->

Many tasks map one sequence to another of a different length: translation, summarisation, question answering. A recurrent network (@def-vanilla-rnn) that emits one output per input cannot do this when the alignment between the two sequences is unknown. The *encoder–decoder* design splits the work in two: one network reads the whole input and keeps what it read as numbers, a second writes the output token by token from those numbers. *Attention* lets the writer look back at every input position before each token.

::: {#def-seq2seq .definition name="Sequence-to-sequence model"}

A *sequence-to-sequence* model maps an input sequence $\mathbf{x}=(x_1,\dots,x_n)$ to an output sequence $y=(y_1,\dots,y_m)$, the lengths $n$ and $m$ being different and unknown in advance. An *encoder* RNN reads $\mathbf{x}$ and produces a summary $\mathbf{v}\in\mathbb{R}^d$, for example its last hidden state $\mathbf{h}_n$. A *decoder* RNN with state $\mathbf{s}_i$, started from $\mathbf{s}_0=\mathbf{v}$, reads at each step the *embedding* $\mathbf{e}(y_{i-1})$ of the previous token, a learned vector for each token, and defines the next-token distribution

$$
\begin{gathered}
P(y_i\mid y_{<i},\mathbf{x})=\operatorname{softmax}\bigl(W\mathbf{s}_i+\mathbf{b}\bigr)_{y_i},\\
\mathbf{s}_i=f\bigl(\mathbf{s}_{i-1},\mathbf{e}(y_{i-1})\bigr),
\end{gathered}
$$

where $y_{<i}=(y_1,\dots,y_{i-1})$, $f$ is the update of an LSTM (@def-lstm; with an LSTM the summary and the state are the pair of hidden state and cell) and $y_0$ is a start symbol. The decoder stops when it outputs a special end-of-sequence token.

:::

The decoder is a language model whose first state is set by the input, so it is *conditional*. It is trained by maximum likelihood.

::: {#prp-seq2seq-factorization .proposition name="Likelihood of an output sequence"}

For a model of @def-seq2seq, the probability of an output $y$ given $\mathbf{x}$ is

$$
\begin{gathered}
P(y\mid\mathbf{x})=\prod_{i=1}^{m}P(y_i\mid y_{<i},\mathbf{x}),\\
-\log P(y\mid\mathbf{x})=\sum_{i=1}^{m}\ell_i,\\
\ell_i=-\log P(y_i\mid y_{<i},\mathbf{x}),
\end{gathered}
$$

where $y_m$ is the end-of-sequence token.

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

Every output token depends on the input only through $\mathbf{v}$, whose size $d$ is fixed: a sentence of any length has to fit into the same $d$ numbers and survive many recurrent steps, which makes long sentences hard. Sutskever, Vinyals and Le, training deep LSTMs of this kind to translate English into French, found that feeding the source sentence in reverse order improved results markedly: the first source words come next to the first target words, and these short dependencies make optimisation easier. Bahdanau, Cho and Bengio removed the bottleneck itself with attention.

::: {#def-bidirectional-rnn .definition name="Bidirectional encoder and annotations"}

A *bidirectional RNN* runs a forward RNN over $x_1,\dots,x_n$ and a backward RNN over $x_n,\dots,x_1$, giving forward states $\overrightarrow{\mathbf{h}}_j$ and backward states $\overleftarrow{\mathbf{h}}_j$. The *annotation* of position $j$ is their concatenation

$$
\mathbf{h}_j=\begin{pmatrix}\overrightarrow{\mathbf{h}}_j\\\overleftarrow{\mathbf{h}}_j\end{pmatrix},
$$

so $\mathbf{h}_j$ summarises the words before and after $x_j$, with the strongest focus near $x_j$.

:::

::: {#def-rnn-attention .definition name="Attention decoder"}

Let $\mathbf{h}_1,\dots,\mathbf{h}_n$ be the annotations of the input. An *attention decoder* uses a different *context vector* $\mathbf{c}_i$ for each output position $i$:

$$
\begin{gathered}
e_{ij}=a(\mathbf{s}_{i-1},\mathbf{h}_j),\\
\alpha_{ij}=\frac{\exp(e_{ij})}{\sum_{k=1}^{n}\exp(e_{ik})},\\
\mathbf{c}_i=\sum_{j=1}^{n}\alpha_{ij}\,\mathbf{h}_j,\\
\mathbf{s}_i=f(\mathbf{s}_{i-1},y_{i-1},\mathbf{c}_i),\\
P(y_i\mid y_{<i},\mathbf{x})=g(y_{i-1},\mathbf{s}_i,\mathbf{c}_i),
\end{gathered}
$$

where the *alignment model* $a$ scores how well position $j$ fits the next output, $f$ updates the state and $g$ gives a distribution over the vocabulary; all are trained together. The weights $\alpha_{i1},\dots,\alpha_{in}$ are positive and sum to $1$ (@def-softmax).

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

One concrete choice of the parts is as follows. The encoder is a bidirectional LSTM with hidden size $m$ in each direction, so $\mathbf{h}_j\in\mathbb{R}^{2m}$. The decoder is an LSTM with hidden state $\mathbf{s}_i\in\mathbb{R}^m$ and cell $\mathbf{m}_i\in\mathbb{R}^m$ (written $\mathbf{c}_t$ in @def-lstm; here $\mathbf{c}$ is the context). It starts from the backward encoder state at the first word:

$$
\mathbf{s}_0=\tanh\bigl(W_0\overleftarrow{\mathbf{h}}_1\bigr),\qquad\mathbf{m}_0=\mathbf{0}.
$$

Step $i$ computes, in this order, the scores and context, the new state and the output:

$$
\begin{aligned}
e_{ij}&=\mathbf{v}_a^{\mathsf T}\tanh\bigl(W_a\mathbf{s}_{i-1}+U_a\mathbf{h}_j\bigr),\\
\alpha_i&=\operatorname{softmax}(e_{i1},\dots,e_{in}),\\
\mathbf{c}_i&=\sum_j\alpha_{ij}\mathbf{h}_j,\\
(\mathbf{s}_i,\mathbf{m}_i)&=\operatorname{LSTM}\bigl(\mathbf{s}_{i-1},\mathbf{m}_{i-1},[\mathbf{e}(y_{i-1});\mathbf{c}_i]\bigr),\\
P(\cdot\mid y_{<i},\mathbf{x})&=\operatorname{softmax}\bigl(W_o[\mathbf{s}_i;\mathbf{c}_i]+\mathbf{b}_o\bigr).
\end{aligned}
$$

Here $W_a\in\mathbb{R}^{p\times m}$, $U_a\in\mathbb{R}^{p\times 2m}$ and $\mathbf{v}_a\in\mathbb{R}^p$, and $W_o$ has one row per token of the vocabulary. Training sums $-\log P(y_i\mid y_{<i},\mathbf{x})$ with teacher forcing. The score is called *additive*; one step of it in numbers is in @exm-encoder-decoder-attention.
