---
id: pap-bahdanau-2015-attention
title: Neural Machine Translation by Jointly Learning to Align and Translate
about: res-bahdanau-2015-attention
status: draft
---

## Problem

An encoder-decoder (@pap-sutskever-2014-seq2seq) must compress the whole source sentence into one fixed-length vector before it writes the first target word.
The authors conjectured that this vector is the bottleneck (@rmk-fixed-vector-bottleneck), and their own baseline confirmed it: its quality falls sharply as sentences get longer.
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
