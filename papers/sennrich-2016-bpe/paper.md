---
id: pap-sennrich-2016-bpe
title: Neural Machine Translation of Rare Words with Subword Units
about: res-sennrich-2016-bpe
status: draft
---

## Problem

Neural translation models of 2015 had a fixed vocabulary of 30 000 to 50 000 words, while translation is an open-vocabulary problem: names, numbers, compounds and inflected forms keep producing words never seen in training.
The usual fix replaced each rare word by an unknown token and copied or looked up a translation afterwards, using a back-off dictionary built from word alignments.
That fails whenever the translation is not a one-to-one copy, for example for compounds, cognates and transliterated names.

## Key idea

Many rare words can be translated piece by piece: a compound by its parts, a name by its syllables, a cognate by its shared stem.
So represent every word as a sequence of subword units drawn from a fixed, moderate vocabulary, and let the translation model learn to translate the units.
The units are found by byte pair encoding, adapted from data compression: start from characters and repeatedly merge the most frequent adjacent pair (@def-bpe-training).

## Method

1. Learn merge operations on the training corpus, as in @def-bpe-training; the number of merges sets the vocabulary size.
   A marker at the end of each word keeps word boundaries recoverable.
2. Segment new text by applying the learned merges in order (@def-bpe-encoding).
   Every word then has a segmentation, so no token is unknown at test time.
3. Two variants: separate merges for source and target, or one joint set learned on both sides (joint BPE), which keeps the segmentation of a name the same in both languages.
4. The translation model itself is the attention encoder-decoder of @pap-bahdanau-2015-attention, unchanged; only its input and output units change.

## Results

- On WMT'15 English to German and English to Russian, subword models beat the back-off dictionary baseline by up to 1.1 and 1.3 BLEU respectively (abstract).
- The gains are largest on rare words: beyond the 50 000 most frequent words, subword models reach a much higher unigram F1 than models that use a word shortlist, measured by frequency band (§5.1, Figures 2 and 3).
- A simple segmentation into character bigrams also beats the baseline; on English to German it gives the best BLEU (25.3) and joint BPE the best chrF3 (Table 2).
- The subword ensembles beat the back-off dictionary baseline by 0.3 to 1.3 BLEU, although rare words are only about a tenth of the test sets (§4.2).

## Limitations

- Segmentation is greedy and frequency-based, not linguistic: units do not always match morphemes, and the result depends on the corpus.
- One segmentation per word is fixed in advance; later work sampled several segmentations during training to make models more robust.
- Characters never seen in training are still unknown, a gap closed by byte-level BPE (@prp-byte-level-bpe).

## Impact

Subword tokenization (@sec-ai-sequence-models-machine-translation, @sec-ai-language-models-subword-tokenization) became the default input format of neural language models.
The Transformer (@pap-vaswani-2017-attention) used byte-pair encodings for its English–German experiments, and BPE in its byte-level form is the tokenizer of the GPT model family.
