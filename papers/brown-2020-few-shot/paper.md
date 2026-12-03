---
id: pap-brown-2020-few-shot
title: Language Models are Few-Shot Learners
about: res-brown-2020-few-shot
status: draft
---

## Problem

Pretrain-then-fine-tune (@def-pretraining-finetuning), as in @pap-devlin-2019-bert, needs a labelled dataset of thousands of examples for every new task, and a separately fine-tuned copy of the model for each.
That is costly, rules out tasks without data, and lets a large model latch onto quirks of a narrow training set, so that benchmark gains may overstate real ability.
People, by contrast, pick up most language tasks from an instruction and a handful of examples.
GPT-2 had shown that a language model can attempt tasks with no fine-tuning at all, but its zero-shot results were far behind fine-tuned systems.

## Key idea

Scale an ordinary autoregressive language model (@def-autoregressive-model) by two orders of magnitude, to 175 billion parameters, and use it with no gradient updates at all.
The task is specified in the prompt (@def-prompt): a description and zero, one or a few demonstrations, followed by the new input, and the model simply continues the text.
The paper names this ability in-context learning (@def-in-context-learning) and shows that it improves steadily with model size, so that a large enough model becomes competitive with fine-tuned systems on many tasks.

## Method

1. Models: eight decoder-only Transformers from 125 million to 175 billion parameters, with the architecture of GPT-2 except that dense attention layers alternate with locally banded sparse ones (§2.1).
   All use a context of 2,048 tokens, which bounds how many demonstrations fit.
2. Data: a mixture of filtered Common Crawl, an expanded WebText, two book corpora and English Wikipedia, sampled with weights that favour the higher-quality sources over their size (Table 2.2), about 300 billion training tokens in all (@def-data-pipeline).
3. Common Crawl filtering (Appendix A): a logistic-regression classifier, trained to tell WebText from raw Common Crawl, scores each document, and documents are kept at random with a probability that rises with the score (compare @def-filtering-framework).
   Near-duplicate documents are then removed with MinHash and locality-sensitive hashing (@def-minhash, @def-lsh-banding).
4. Evaluation in three settings, all without fine-tuning: zero-shot, one-shot and few-shot, where few-shot uses as many demonstrations as fit in the context, typically 10 to 100 (§2).
   Every model size is evaluated, so that each result comes with a curve against scale.
5. Contamination study (§4): for each benchmark, find test examples whose text overlaps the training data and compare the scores on the clean and the overlapping parts.

## Results

- Cloze and completion: on LAMBADA the 175B model reaches 76.2% zero-shot and 86.4% few-shot, beyond the previous state of the art (Table 3.2).
- Closed-book question answering: 71.2% on TriviaQA few-shot, above the fine-tuned open-domain systems compared there (Table 3.3).
- On SuperGLUE few-shot reaches 71.8, slightly above a fine-tuned BERT-large (69.0) but far below the fine-tuned state of the art (89.0) (Table 3.8).
- Synthetic tasks: few-shot two-digit addition is solved with 100% accuracy and accuracy falls with more digits (§3.9.1); on five word-scrambling tasks accuracy grows smoothly with model size (§3.9.2, Figure 3.11).
- People shown short news articles written by the largest model identify them as machine-written about 52% of the time, close to chance (Table 3.11).
- The gap between zero-shot and few-shot performance grows with model size: larger models make more use of demonstrations (Figure 1.2).

## Limitations

- Text synthesis still drifts: long samples repeat themselves, lose coherence and contradict themselves (§5).
- Comparison tasks stay near chance even few-shot, such as WiC, which asks whether a word is used in the same sense in two sentences, and ANLI (§3.7, §3.8); the authors suggest that a left-to-right model without bidirectional context (@def-bidirectional-attention) may be the cause.
- It is not clear whether in-context learning learns a task from the demonstrations or recognises one seen in pretraining (§5).
- Pretraining is very sample-inefficient compared with human learning, and the largest model is expensive to train and to run.
- A bug left some benchmark overlaps in the training data, and the model was too costly to retrain; §4 estimates the effect as small for most benchmarks.
- The model reproduces biases of its web data (§6.2).
- Later work showed that for its compute budget GPT-3 was trained on too few tokens for its size (@thm-optimal-allocation).

## Impact

GPT-3 turned prompting into a way to use a model, opening the line of work on prompt design, few-shot evaluation and chain-of-thought prompting (@def-chain-of-thought).
Its weaknesses at following plain instructions led directly to instruction tuning (@def-instruction-tuning) and reinforcement learning from human feedback (@def-rlhf), which turned such base models into assistants.
With BERT it is one of the two models on which the idea of a foundation model was built (@pap-bommasani-2021-foundation-models).
