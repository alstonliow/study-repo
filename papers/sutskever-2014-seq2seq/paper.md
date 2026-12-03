---
id: pap-sutskever-2014-seq2seq
title: Sequence to Sequence Learning with Neural Networks
about: res-sutskever-2014-seq2seq
status: draft
---

## Problem

Deep networks in 2014 needed inputs and outputs of a fixed size.
Translation does not fit that shape: a source sentence and its translation have different lengths, and there is no fixed alignment between their words.
Neural networks were used in machine translation only as parts of phrase-based systems, for example to rescore their candidate translations.
The open question was whether one network, trained end to end, could map a whole input sequence to a whole output sequence.

## Key idea

Use two LSTMs.
The first reads the source sentence one token at a time and leaves its meaning in its final state, a single vector.
The second starts from that vector and writes the translation token by token, as a conditional language model.
This is the sequence-to-sequence model of @def-seq2seq.
Nothing in the model is specific to language, so the same recipe applies to any task that maps sequences to sequences.

## Method

1. The model factorises the probability of the output sequence into next-token probabilities, each conditioned on the source vector and the tokens already produced (@prp-seq2seq-factorization).
   Training maximises the log-likelihood of the reference translations, with the reference prefix fed to the decoder (@def-teacher-forcing).
2. Both LSTMs (@def-lstm) are deep: four layers of 1000 cells each, with separate weights for encoder and decoder.
3. The source sentence is fed in reverse order (@rmk-reverse-source).
   The first source words then sit close to the first target words, which shortens the paths that gradients travel at the start of the sentence.
4. Translations are decoded with a small left-to-right beam (@def-beam-decoding).
5. The same model can also rescore the 1000 best candidates of a phrase-based system.

## Results

- On WMT'14 English to French, an ensemble of five LSTMs reaches 34.8 BLEU (@def-bleu) by direct decoding, against 33.3 for the phrase-based baseline (§3.6).
  This was the first time a pure neural system beat a phrase-based one on a large translation task.
- Rescoring the baseline's 1000-best lists with the LSTM gives 36.5 BLEU, close to the best published result of the time (§3.6).
- Reversing the source lowers test perplexity from 5.8 to 4.7 and raises BLEU from 25.9 to 30.6 (§3.3).
- Quality holds up on long sentences, contrary to earlier reports for similar models (§3.7).

## Limitations

- The whole source is squeezed into one fixed-size vector (@rmk-fixed-vector-bottleneck).
  Attention removed this bottleneck a few months later (@pap-bahdanau-2015-attention).
- Reversing the source is a trick for a symptom: it helps the start of a sentence at the cost of the end.
- The vocabulary is fixed (80 000 target words), so rare and unseen words become an unknown token.
- Training took about ten days on eight GPUs, and decoding is strictly sequential.

## Impact

The paper, together with the concurrent RNN encoder-decoder of Cho et al., made the encoder-decoder (@sec-ai-sequence-models-encoder-decoder) the standard design for neural machine translation (@sec-ai-sequence-models-machine-translation).
Within two years neural systems had replaced phrase-based ones in production.
The same framing, a conditional language model over output sequences, carried over to summarisation, parsing, speech recognition and image captioning, and it is the framing that the Transformer later kept while replacing the LSTMs.
