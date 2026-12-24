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
3. Next sentence prediction (@sec-ai-language-models-masked-language-models): a second, binary objective that asks whether the second of two packed segments really followed the first, meant to teach relations between sentences.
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

## Reading guide

### @res-devlin-2019-bert-introduction

States the problem in one claim: left-to-right language models restrict every layer to left context, which hurts token-level tasks such as question answering most.

### @res-devlin-2019-bert-related-work

Background on the two ways pretrained representations were used before; read it to place ELMo and GPT, which the paper keeps comparing against.

### @res-devlin-2019-bert-feature-based-approaches

The feature-based route: fixed embeddings fed to a separate task model, as in ELMo; compare @def-contextual-embedding.

### @res-devlin-2019-bert-fine-tuning-approaches

The route BERT follows: pretrain the whole network, then train all of it on the task (@def-pretraining-finetuning).

### @res-devlin-2019-bert-supervised-transfer

A short reminder that transfer also works from large labelled tasks, as with ImageNet in vision (@sec-ai-convolutional-networks-transfer-learning).

### @res-devlin-2019-bert-model-architecture

The core of the paper; Figure 1 shows pretraining and fine-tuning side by side and is the running example. Read the paragraphs on the model sizes (@exm-masked-language-models-1) and on the input representation with Figure 2: token, segment and position embeddings are summed, and `[CLS]` and `[SEP]` frame the input.
The model is the Transformer encoder (@def-transformer-block) with attention in both directions (@def-bidirectional-attention).

### @res-devlin-2019-bert-pretraining-tasks

Task 1 is masked language modelling (@def-masked-language-modeling); work out why the 80/10/10 rule is needed before reading Appendix C.2.
Task 2 is next sentence prediction (@sec-ai-language-models-masked-language-models).
The last paragraph explains why documents, not shuffled sentences, are used.

### @res-devlin-2019-bert-fine-tuning

How one pretrained model serves every task: change only the input packing and the output layer (@def-cls-classifier-head).
Note the claim that fine-tuning is cheap compared with pretraining.

### @res-devlin-2019-bert-experiments

Four benchmarks, each with its own way of packing the input; Figure 4 in the appendix draws all of them.

### @res-devlin-2019-bert-glue

Sentence and sentence-pair classification from the final `[CLS]` vector; Table 1 is the headline result.
The remark on unstable fine-tuning of the large model on small datasets is worth remembering.

### @res-devlin-2019-bert-squad-v1

Span extraction with only two new vectors, one scoring answer starts and one scoring answer ends; see how the best span is chosen.

### @res-devlin-2019-bert-squad-v2

Unanswerable questions are handled by letting the answer span sit on `[CLS]`, with a threshold tuned on development data.

### @res-devlin-2019-bert-swag

Multiple choice as four sentence-pair inputs scored by one shared vector, then a softmax over the four.

### @res-devlin-2019-bert-ablations

The section that tests the paper's claims; read it after section 3.

### @res-devlin-2019-bert-pretraining-task-ablation

Table 5 separates the two ingredients: removing next sentence prediction, then also replacing masked by left-to-right modelling.
The second step costs much more, which supports the bidirectionality claim.

### @res-devlin-2019-bert-model-size

Bigger is better on every task in Table 6, even the small ones, an early sign of the scaling results that came later.

### @res-devlin-2019-bert-feature-based

Shows that BERT also works without fine-tuning: on named-entity recognition, features from the top layers come close to full fine-tuning (Table 7).

### @res-devlin-2019-bert-conclusion

A short summary; the main claim to carry away is that deep bidirectional pretraining transfers to many tasks with one architecture.

### @res-devlin-2019-bert-pretraining-task-examples

Worked examples of the masking rule and of next sentence prediction; read them alongside section 3.1.

### @res-devlin-2019-bert-pretraining-procedure

The practical recipe: how two segments are sampled, the 512-token limit, and training mostly on short sequences first to save compute.

### @res-devlin-2019-bert-fine-tuning-procedure

The small hyperparameter grid that works across tasks; a useful default when fine-tuning any encoder.

### @res-devlin-2019-bert-comparison-elmo-gpt

Figure 3 puts BERT, GPT and ELMo side by side (compare @def-three-architectures), and the text lists the other differences from GPT that the ablations control for.

### @res-devlin-2019-bert-fine-tuning-illustrations

Figure 4: the four input and output patterns of the fine-tuning tasks, on one page.

### @res-devlin-2019-bert-glue-details

One paragraph per GLUE task; consult it when a task name in Table 1 is unfamiliar.

### @res-devlin-2019-bert-training-steps

Answers two questions: more pretraining steps still help, and the masked model, although slower to converge than a left-to-right one, overtakes it early.

### @res-devlin-2019-bert-masking-variants

Tests other mixtures than 80/10/10; the feature-based setting, where the `[MASK]` mismatch is not corrected by fine-tuning, is the most sensitive.
