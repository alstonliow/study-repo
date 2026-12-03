---
id: pap-vaswani-2017-attention
title: Attention Is All You Need
about: res-vaswani-2017-attention
status: draft
---

## Problem

The best translation models of 2017 were encoder-decoders built from recurrent or convolutional layers, connected by attention (@pap-bahdanau-2015-attention).
Recurrence is sequential: position $t$ cannot be computed before position $t-1$, so training cannot be parallelised along the sequence, and a signal between two distant positions passes through many steps (@prp-rnn-serial-operations).
Convolutional models are parallel but need many stacked layers to connect distant positions.

## Key idea

Drop recurrence and convolution entirely and build both encoder and decoder from attention alone.
Self-attention (@def-self-attention) connects every pair of positions in one step, and all positions of a layer are computed at once.
Order, which attention by itself ignores (@prp-attention-permutation), is added back through positional encodings.

## Method

1. Scaled dot-product attention: compare queries with keys by dot product, divide by $\sqrt{d_k}$ to keep the softmax out of saturation (@prp-attention-score-variance), and average the values with the softmax weights.
2. Multi-head attention (@def-multi-head-attention) runs several attentions in parallel on lower-dimensional projections, so that different heads can track different relations at about the cost of one full-width head.
3. Each layer is a Transformer block (@def-transformer-block): multi-head self-attention then a position-wise feed-forward network, each wrapped in a residual connection and layer normalisation (@rmk-attention-and-transformers-norm-placement).
4. The encoder-decoder (@def-encoder-decoder-transformer) stacks six blocks on each side.
   The decoder's self-attention is masked so that a position sees only earlier positions, and its cross-attention (@def-cross-attention) reads the encoder output.
5. Positions are added to the token embeddings as fixed sinusoids of geometrically spaced frequencies (@def-sinusoidal-positional-encoding).
   The authors chose them hoping that relative offsets would be easy to express, which @thm-sinusoidal-shift makes precise.
6. Training uses the Adam optimizer with a warm-up learning-rate schedule, dropout and label smoothing.

## Results

- On WMT 2014 English to German the large model reaches 28.4 BLEU, over 2 BLEU above the best earlier results, ensembles included (Table 2).
- On WMT 2014 English to French the large model reaches 41.8 BLEU as a single model (Table 2), at a fraction of the training cost of the previous best systems; it trained in 3.5 days on eight GPUs (§6.1).
- Ablations (Table 3): a single head is 0.9 BLEU worse than the best setting, too many heads also hurt, a smaller key size hurts, and learned position embeddings (@def-learned-position-embedding) perform almost the same as sinusoids.
- A four-layer Transformer reaches 91.3 F1 on English constituency parsing with WSJ data only, and 92.7 with additional data (Table 4).

## Limitations

- Self-attention costs time and memory quadratic in the sequence length, which limits long inputs; the authors themselves suggest restricted, local attention as future work (§4).
- Decoding is still autoregressive, one token at a time.
- Absolute positional encodings do not extrapolate well beyond trained lengths, which later led to relative schemes such as @def-alibi.
- The evidence is two translation tasks and one parsing task; the paper does not yet test pretraining or scale.

## Impact

The Transformer replaced recurrent networks as the default sequence model within about two years.
Its encoder became the basis of pretrained encoders such as BERT, its decoder the basis of the GPT models, and the same block, applied to image patches, became the vision transformer (@sec-ai-sequence-models-vision-transformers).
Because it trains in parallel and scales smoothly, it is the architecture behind today's foundation models (@pap-bommasani-2021-foundation-models).

## Reading guide

### @res-vaswani-2017-attention-introduction

The case against recurrence in two paragraphs: one step per position means no parallelism inside a training example.
Read it with @prp-rnn-serial-operations in mind.

### @res-vaswani-2017-attention-background

Places the Transformer among convolutional models that also compute positions in parallel.
The point to take away is the path length between two distant positions, which grows with distance there and is constant with self-attention.

### @res-vaswani-2017-attention-model-architecture

Keep Figure 1 open for the rest of section 3: every subsection explains one box of it.

### @res-vaswani-2017-attention-encoder-and-decoder-stacks

Six identical layers on each side, each sub-layer wrapped as residual plus layer normalisation (@def-residual-connection, @def-layer-normalization).
The paper normalises after the residual sum; most later models moved it before (@rmk-attention-and-transformers-norm-placement).
Note the decoder's third sub-layer and its mask.

### @res-vaswani-2017-attention-attention

One sentence defines attention for the whole paper: a weighted average of values, weighted by how well the query matches each key.

### @res-vaswani-2017-attention-scaled-dot-product-attention

Equation 1 is the formula to remember.
The footnote on why to divide by the square root of the key dimension is proved in @prp-attention-score-variance.

### @res-vaswani-2017-attention-multi-head-attention

Check that $h$ heads of width $d_k = d_{\text{model}}/h$ cost about as much as one full-width head; Figure 2 (right) shows the data flow.

### @res-vaswani-2017-attention-uses-of-attention

The three bullets are worth memorising: encoder self-attention, masked decoder self-attention, and encoder-decoder attention (@def-cross-attention), the last being the descendant of @pap-bahdanau-2015-attention.

### @res-vaswani-2017-attention-feed-forward

A two-layer network applied to each position separately; its inner width, four times the model width, is where most parameters sit.

### @res-vaswani-2017-attention-embeddings-and-softmax

Short but easy to miss: input embeddings and output projection share one matrix, and the embeddings are scaled by $\sqrt{d_{\text{model}}}$.

### @res-vaswani-2017-attention-positional-encoding

Read the formula, then ask why sinusoids let the model use relative offsets; @thm-sinusoidal-shift answers it.
The last sentences compare with learned embeddings (@def-learned-position-embedding).

### @res-vaswani-2017-attention-why-self-attention

The argument of the paper in one table: Table 1 compares cost per layer, sequential steps and path length for self-attention, recurrence and convolution.
Notice when self-attention is cheaper: only when the sequence is shorter than the model width.

### @res-vaswani-2017-attention-training

Skim for the setting; the details matter when reproducing results.

### @res-vaswani-2017-attention-data-and-batching

The vocabularies are subword units (@def-subword-tokenizer, @pap-sennrich-2016-bpe), and batches are formed by length.

### @res-vaswani-2017-attention-hardware-and-schedule

Gives the training cost behind the efficiency claim: hours for the base model, days for the big one, on eight GPUs.

### @res-vaswani-2017-attention-optimizer

Equation 3 is the warm-up schedule: a linear rise, then decay as one over the square root of the step.
Plot it once; the same shape is still in common use.

### @res-vaswani-2017-attention-regularization

Two tools: dropout (@def-dropout) on each sub-layer output and on the embedding sums, and label smoothing, which the authors note hurts perplexity yet improves BLEU.

### @res-vaswani-2017-attention-results

Results on translation, then ablations, then a test outside translation.

### @res-vaswani-2017-attention-machine-translation

Table 2 compares BLEU (@def-bleu) and training cost; read the cost column as carefully as the scores.
Decoding uses beam search (@def-beam-search).

### @res-vaswani-2017-attention-model-variations

Table 3 is the ablation study; rows (A) on the number of heads and (E) on learned against sinusoidal positions connect directly to sections 3.2.2 and 3.5.

### @res-vaswani-2017-attention-constituency-parsing

Evidence that the architecture is not specific to translation, with little tuning.

### @res-vaswani-2017-attention-conclusion

Lists the authors' own next steps, among them restricted attention for long inputs, which later work took up.
