---
title: "Masked Language Models and BERT"
sources: [slp3-9.1, slp3-9.2, slp3-9.3, slp3-9.4, slp3-10.1]
requires: [ai/language-models/language-models]
status: draft
---

<!-- Repaired 2026-12-25 (learning path, AI stage 5): the remark on next sentence prediction written as prose. -->

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), sections 9.1 to 9.4 and 10.1 (three architectures, bidirectional encoders, masked language modelling, next sentence prediction, classification with a [CLS] head, contextual embeddings), in our own wording; the pretraining-versus-use mismatch argument and the example are our own. Sequence labelling with encoders (SLP3 9.5) belongs to ai/natural-language-processing and is not here. -->

A task such as classification or tagging gets the whole text at once, yet the transformer language model of @def-autoregressive-model reads only from left to right. There is no reason to hide the right context, but how can a model that sees both sides be pretrained without labels? A second family keeps the transformer blocks of @def-transformer-block but lets every position attend to every other.

::: {#def-three-architectures .definition name="Decoder, encoder and encoder–decoder language models"}

A *decoder* (decoder-only) model uses causal self-attention, predicts the next token and generates text; GPT, Llama and Claude are decoders. An *encoder* (encoder-only) model uses unmasked self-attention and maps $n$ input tokens to $n$ output vectors $h_1,\dots,h_n$, each depending on the whole input; BERT and RoBERTa are encoders, and they are not used to generate text. An *encoder–decoder* model (@def-encoder-decoder-transformer) combines the two, for translation and similar tasks.

:::

::: {#def-bidirectional-attention .definition name="Bidirectional self-attention"}

*Bidirectional self-attention* is self-attention (@def-self-attention) without the causal mask: for $Q,K,V\in\mathbb R^{n\times d_k}$,
$$
\operatorname{head}=\operatorname{softmax}\!\Bigl(\frac{QK^{\mathsf T}}{\sqrt{d_k}}\Bigr)V,
$$
whereas a causal head adds $-\infty$ to the entries of $QK^{\mathsf T}$ above the diagonal before the softmax. Everything else in the block is unchanged.

:::

With the mask removed, next-token prediction becomes trivial: the answer sits in the input. The training task has to change.

::: {#def-masked-language-modeling .definition name="Masked language modelling (the cloze task)"}

In *masked language modelling* (MLM) a set $M$ of positions is chosen at random in each training sequence $x$, 15% of the tokens in BERT. Each chosen token is replaced by

- the special token `[MASK]` with probability $0.8$,
- a random token from the vocabulary with probability $0.1$,
- itself, unchanged, with probability $0.1$.

Let $x^{\text{mask}}$ be the corrupted sequence and $h_i^L$ the output of the last layer at position $i$. The model predicts the original token at each chosen position with the language-model head, $P(\cdot\mid x^{\text{mask}})=\operatorname{softmax}(h_i^LE^{\mathsf T})$, where the rows of $E\in\mathbb R^{|V|\times d}$ are the token embeddings and $h_i^L$ is a row vector, and minimises
$$
\mathcal L_{\text{MLM}}=-\frac1{|M|}\sum_{i\in M}\log P\bigl(x_i\mid h_i^L\bigr).
$$
Only the positions in $M$ contribute to the loss.

:::

::: {#fig-masked-language-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (a1) at (0,0) {So};
\node[hl box] (a2) at (1.6,0) {[MASK]};
\node[box] (a3) at (3.2,0) {and};
\node[hl box] (a4) at (4.8,0) {[MASK]};
\node[box] (a5) at (6.4,0) {for};
\node[hl box] (a6) at (8.0,0) {apricot};
\node[box] (a7) at (9.6,0) {fish};
\node[lab] (t2) at (1.6,1.6) {long};
\node[lab] (t4) at (4.8,1.6) {thanks};
\node[lab] (t6) at (8.0,1.6) {the};
\draw[map] (a2.north) -- (t2.south);
\draw[map] (a4.north) -- (t4.south);
\draw[map] (a6.north) -- (t6.south);
\node[lab] at (4.8,-0.9) {bidirectional encoder, loss only at the three marked positions};
\end{tikzpicture}
\end{center}
```

One MLM training example: two positions replaced by `[MASK]`, one by a random token (*apricot*); the model must recover *long*, *thanks* and *the* from the whole corrupted sentence, and the other four positions give no loss

:::

The two other cases exist because of a mismatch: `[MASK]` never appears when the model is used afterwards. If every chosen token were masked, the model could learn to predict only at `[MASK]`; leaving some tokens unchanged or random forces it to build a good representation of every input token, since any token might have been corrupted and have to be predicted. A second, weaker consequence of the design is that only 15% of the positions teach the model anything per pass, so masked models need many passes over the data (about 40 epochs for BERT), where a causal model gets a loss at every position.

The original BERT added a second loss, *next sentence prediction*. Two segments are packed into one input as `[CLS] A [SEP] B [SEP]`; in half the examples $B$ follows $A$ in the corpus and in the other half it is a random segment. A classifier on the output at `[CLS]` predicts which case holds, and each token embedding is the sum of a word, a position and a segment embedding. Later models such as RoBERTa drop this loss and pack contiguous text.

::: {#def-cls-classifier-head .definition name="Fine-tuning a pretrained encoder for classification"}

To classify a whole sequence into $K$ classes, prepend `[CLS]` to the input, run the pretrained encoder, and apply a *classifier head* to the final-layer vector $h^L_{\text{CLS}}$:
$$
\hat y=\operatorname{softmax}\bigl(h^L_{\text{CLS}}W_C\bigr),\qquad W_C\in\mathbb R^{d\times K}.
$$
$W_C$ is trained on labelled data with cross-entropy loss (@def-cross-entropy-loss); the encoder weights are frozen or changed only slightly, often only in the last layers. Pairs of sentences (entailment, paraphrase) are fed as one input with `[SEP]` and classified in the same way.

:::

::: {#def-contextual-embedding .definition name="Contextual embedding"}

A *contextual embedding* of a token $x_i$ in the sequence $x_1,\dots,x_n$ is the output vector of a layer of a pretrained language model at position $i$. Unlike a static embedding (@def-word-embedding), where each word type has one vector, the same word gets a different vector in each context. A common choice for BERT is the mean or maximum of $h_i^{L},h_i^{L-1},h_i^{L-2},h_i^{L-3}$, the last four layers.

:::

::: {#exm-masked-language-models-1 .example name="Parameter count of BERT-base"}

BERT-base has $L=12$ layers, $A=12$ heads per layer, model dimension $d=768$, a vocabulary of $30{,}000$ WordPiece tokens (words and pieces of words) and context length $512$. The input is a matrix of shape $512\times768$. Its parameters total about $110$ million; the multilingual XLM-RoBERTa has $L=24$, $d=1024$ and a $250{,}000$-token vocabulary, about $550$ million. Masked models are small: a causal model such as Llama 3 has $405$ billion parameters, three orders of magnitude more.

:::
