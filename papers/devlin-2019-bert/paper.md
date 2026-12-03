---
id: pap-devlin-2019-bert
title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"
about: res-devlin-2019-bert
status: draft
---

## Problem

By 2018 pretrained language representations helped most NLP tasks, used in one of two ways.
Feature-based methods such as ELMo trained a left-to-right and a right-to-left recurrent model separately and handed their concatenated states to a task-specific network.
Fine-tuning methods such as OpenAI's GPT pretrained a Transformer decoder as an autoregressive language model (@def-autoregressive-model) and then trained all of it on the task (@def-pretraining-finetuning).
Both were limited by the language-model objective: a left-to-right model lets each token see only its left context, at every layer.
That is a poor fit for tasks such as question answering, where the representation of a word should depend on the whole passage and the question.
Simply letting attention look both ways does not work for a language model, because each word could then see itself and the task would become trivial.

## Key idea

Replace next-token prediction by a fill-in-the-blank task.
Hide a random part of the input and train a Transformer encoder, whose self-attention is bidirectional (@def-bidirectional-attention), to recover the hidden tokens from both sides (@def-masked-language-modeling).
The pretrained encoder is then fine-tuned end to end on each task with only a small output layer added, so one model and one recipe serve classification, sentence-pair and span-extraction tasks alike.

## Method

1. Architecture: the encoder stack of the Transformer (@def-transformer-block, @pap-vaswani-2017-attention), in two sizes, BERT-base with 12 layers and BERT-large with 24 (@exm-masked-language-models-1).
   Inputs are WordPiece subword tokens (compare @def-subword-tokenizer) plus learned position and segment embeddings.
2. Masked language modelling: 15% of the positions are chosen; a chosen token is usually replaced by `[MASK]`, sometimes by a random token and sometimes left unchanged, so that the model cannot rely on `[MASK]` being present, since it never appears in downstream inputs.
   The loss is the cross entropy at the chosen positions only.
3. Next sentence prediction (@rmk-masked-language-models-1): a second, binary objective that asks whether the second of two packed segments really followed the first, meant to teach relations between sentences.
4. Pretraining data: BooksCorpus and English Wikipedia, used as whole documents so that long contiguous spans are available (§3.1).
5. Fine-tuning: a classification head on the final state of the `[CLS]` token for sequence and sentence-pair tasks (@def-cls-classifier-head); for span tasks such as SQuAD, two learned vectors that score each token as the start or end of the answer (§3.2).
   All parameters are updated, for a few epochs.
6. The same pretrained network also serves as a fixed feature extractor: its hidden states are contextual embeddings (@def-contextual-embedding) for a separate task model (§5.3).

## Results

- BERT-large reaches a GLUE score of 80.5, 7.7 points above the previous best, with gains on every task (Table 1).
- SQuAD v1.1: 93.2 test F1 for the best system, an ensemble also trained on TriviaQA (Table 2); SQuAD v2.0: 83.1 test F1 (Table 3).
- Ablations (Table 5): dropping next sentence prediction hurts QNLI, MNLI and SQuAD v1.1; a left-to-right model trained the same way is worse on every task, with the largest drops on MRPC and SQuAD, and adding a BiLSTM on top of it does not close the gap.
- Larger models are better on every GLUE task tried, even on MRPC with about 3,600 training examples (Table 6).
- On CoNLL-2003 named-entity recognition, concatenating the last four layers as fixed features is only 0.3 F1 behind fine-tuning the whole model (Table 7).

## Limitations

- Only 15% of the tokens of each sequence give a training signal, so masked-language-model pretraining makes less use of each sequence than a left-to-right model, which predicts every token.
- The masked tokens are predicted independently of each other given the visible ones, and the `[MASK]` token creates a mismatch between pretraining and use that the random-replacement trick only reduces.
- An encoder is not a generator: BERT has no natural way to write text left to right, so it does not support the prompting route later opened by @pap-brown-2020-few-shot.
- Later work found next sentence prediction unnecessary, and that longer training on more data with the same architecture gives clearly better models, so the paper's ablations understate how undertrained BERT was.
- Inputs are capped at 512 tokens by the learned position embeddings.

## Impact

BERT made "pretrain an encoder, then fine-tune" the default recipe for language understanding, and its checkpoints became a standard starting point for classification, tagging and retrieval models (compare @sec-ai-information-retrieval-dense-retrieval).
It is one of the two examples on which the notion of a foundation model was built (@pap-bommasani-2021-foundation-models), alongside the decoder-only line that led to GPT-3.
