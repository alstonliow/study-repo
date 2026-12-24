---
id: pap-bahdanau-2015-attention
title: Neural Machine Translation by Jointly Learning to Align and Translate
about: res-bahdanau-2015-attention
status: draft
---

## Problem

An encoder-decoder (@pap-sutskever-2014-seq2seq) must compress the whole source sentence into one fixed-length vector before it writes the first target word.
The authors conjectured that this vector is the bottleneck (@sec-ai-sequence-models-encoder-decoder), and their own baseline confirmed it: its quality falls sharply as sentences get longer.
Phrase-based systems do not have this problem, because they keep an explicit alignment between source and target words.

## Key idea

Do not compress the source at all.
Keep one vector per source position, and let the decoder choose, at every output step, which of these vectors to read.
The choice is a soft alignment: a probability distribution over source positions, computed from the decoder's state and learned together with the translation.
This is the attention decoder of @def-rnn-attention.

## Method

1. The encoder is a bidirectional RNN (@def-bidirectional-rnn).
   The annotation of each source word is the pair of forward and backward states, so it describes the word together with its context on both sides.
2. At output step $i$ a small feed-forward network scores each annotation against the previous decoder state.
   A softmax turns the scores into alignment weights, and the context vector for step $i$ is the weighted sum of the annotations.
3. The decoder RNN takes the context vector, its previous state and the previous output token, and predicts the next token as in @prp-seq2seq-factorization.
4. Everything, the alignment model included, is trained jointly by maximum likelihood.
   No alignment data is used.

## Results

- On WMT'14 English to French, the attention model trained on sentences of up to 50 words (RNNsearch-50) scores 26.75 BLEU against 17.82 for an encoder-decoder of the same size (Table 1).
- On sentences without unknown words it scores 34.16, against 35.63 for the phrase-based system Moses; trained longer it reaches 36.15 (Table 1).
- The gap to the baseline grows with sentence length: the attention model does not degrade on long sentences (§5.1, Figure 2).
- The learned alignments are mostly monotone but reorder words where the languages differ, for example adjective and noun order between English and French (§5.2.1).

## Limitations

- The decoder still runs one step at a time, and each step attends over the whole source, so cost grows with the product of the two lengths.
- The vocabulary is a fixed short list of 30 000 words; unknown words remain a large source of error.
  This is the problem that @pap-sennrich-2016-bpe took up.
- Attention connects decoder to encoder only; each sequence is still processed by a recurrent network inside.

## Impact

Attention became a standard part of neural sequence models within a year, and soft alignment weights became a common way to inspect what a model looks at.
The step from here to the Transformer (@pap-vaswani-2017-attention) was to keep attention and drop the recurrence: attention between the two sequences became cross-attention (@def-cross-attention), and the same mechanism applied within one sequence became self-attention.

## Reading guide

### @res-bahdanau-2015-attention-introduction

Names the bottleneck: an encoder-decoder must squeeze every source sentence into one fixed-length vector, and Cho et al. had measured quality falling as sentences grow.
The remedy, a soft search over source positions for each target word, is announced here.

### @res-bahdanau-2015-attention-background

Recasts translation as finding the target sentence of highest conditional probability given the source, the framing used throughout.

### @res-bahdanau-2015-attention-rnn-encoder-decoder

A compact restatement of the baseline (@def-seq2seq, @pap-sutskever-2014-seq2seq): one context vector, the encoder's summary, conditions every decoder step.
Keep its equations in view; section 3 changes exactly one symbol in them.

### @res-bahdanau-2015-attention-align-and-translate

A two-sentence map of the new architecture: a bidirectional encoder and a decoder that searches the source.

### @res-bahdanau-2015-attention-decoder-with-attention

The core of the paper (@def-rnn-attention): each target step gets its own context vector, a weighted sum of source annotations, with weights from a small network that scores the previous decoder state against each annotation (Eqs. 5–6, Figure 1).
The alignment is soft and differentiable, so it trains with the rest of the model instead of being a latent variable; the weights read as an expected annotation over alignments.

### @res-bahdanau-2015-attention-bidirectional-encoder

Each annotation concatenates a forward and a backward RNN state (@def-bidirectional-rnn), so it summarises the words on both sides while focusing on its own position.

### @res-bahdanau-2015-attention-experimental-setup

English to French on WMT'14, compared against the RNN encoder-decoder trained the same way.

### @res-bahdanau-2015-attention-data

The parallel corpora total 850M words, cut to 348M by data selection; each side keeps its 30,000 most frequent words.

### @res-bahdanau-2015-attention-models

Four models: the baseline (RNNencdec) and the new one (RNNsearch), each trained on sentences up to 30 and up to 50 words.
Training details are minibatches of 80, Adadelta, about five days per model, and beam search (@def-beam-search) at test time.

### @res-bahdanau-2015-attention-results

Two parts: BLEU numbers first, then a look inside the model.

### @res-bahdanau-2015-attention-quantitative-results

Table 1 is the headline: RNNsearch beats RNNencdec in every setting, and on sentences without unknown words the longest-trained RNNsearch reaches 36.15 BLEU (@def-bleu) against Moses's 35.63.
Figure 2 shows the reason claimed in the introduction: the baseline degrades with sentence length, RNNsearch-50 does not.

### @res-bahdanau-2015-attention-qualitative-analysis

Figure 3 plots the attention weights as alignment matrices; look for the mostly diagonal pattern and the places where it bends, such as French adjective–noun order.
The second part returns to long sentences with worked examples, continued in appendix C.

### @res-bahdanau-2015-attention-related-work

Two threads: earlier ways of learning alignments, and earlier uses of neural networks inside translation systems.

### @res-bahdanau-2015-attention-learning-to-align

Graves's handwriting synthesis also learned an alignment, but with a location window that only moves forward; translation needs reordering, so the paper scores every source position instead, at a cost linear in source length per target word.

### @res-bahdanau-2015-attention-neural-mt

Earlier work used neural networks as one feature or a rescorer inside phrase-based systems; this paper's model translates on its own.

### @res-bahdanau-2015-attention-conclusion

Restates the result and names the open problem of rare and unknown words, which @pap-sennrich-2016-bpe takes up.

### @res-bahdanau-2015-attention-appendix-architecture

The free choices of section 3, made concrete.

### @res-bahdanau-2015-attention-architectural-choices

The recurrent units are gated units of the Cho et al. kind, and the alignment model is a one-hidden-layer network, the form later called additive attention.

### @res-bahdanau-2015-attention-model-equations

The full equations of encoder and decoder, including the maxout output layer (@def-leaky-relu-maxout); read it only to implement the model.

### @res-bahdanau-2015-attention-appendix-training

Initialisation and optimisation, kept out of the main text.

### @res-bahdanau-2015-attention-initialisation

Recurrent weight matrices start as random orthogonal matrices; the rest start from small Gaussians or zeros.

### @res-bahdanau-2015-attention-optimisation

SGD with Adadelta step sizes and gradient-norm clipping (@def-gradient-clipping), with the training data shuffled into length-sorted groups of minibatches.

### @res-bahdanau-2015-attention-long-translations

Side-by-side translations of long sentences from both models and a reference: the baseline drifts away from the source after a few dozen words, RNNsearch stays on it.
