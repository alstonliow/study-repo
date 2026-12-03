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
