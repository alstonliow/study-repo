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

## Reading guide

### @res-brown-2020-few-shot-introduction

Frames the problem as the cost of fine-tuning, one labelled dataset per task, and proposes in-context learning (@def-in-context-learning) as the alternative.
Figures 1.1 to 1.3 carry the whole argument: demonstrations in the prompt help more as the model grows.

### @res-brown-2020-few-shot-approach

Defines the four settings compared throughout: fine-tuning, few-shot, one-shot and zero-shot (Figure 2.1).
Only the last three are used here; in all of them the weights stay fixed and the task is given in the prompt (@def-prompt).

### @res-brown-2020-few-shot-models

Eight sizes from 125 million to 175 billion parameters, all GPT-2-style transformers with alternating dense and sparse attention (Table 2.1).
The sizes exist to measure trends, so read the later figures as curves over model size.

### @res-brown-2020-few-shot-training-dataset

Filtered Common Crawl plus curated corpora (WebText2, two book corpora, Wikipedia), mixed by quality rather than size, so some sources are seen several times and others less than once (Table 2.2; @def-data-pipeline).
The paragraph on test-set overlap and the filtering bug matters for every result that follows.

### @res-brown-2020-few-shot-training-process

Short: larger models use larger batches and smaller learning rates, and training is split across GPUs with model parallelism (@def-tensor-parallelism, @def-pipeline-parallelism); details are in appendix B.

### @res-brown-2020-few-shot-evaluation

How K demonstrations are drawn and formatted, how multiple-choice and free-form answers are scored, and why most numbers are on development sets.
Keep in mind that K is limited by the 2048-token context, usually 10 to 100 examples.

### @res-brown-2020-few-shot-results

Figure 3.1 opens with smooth power-law scaling of validation loss with compute; the subsections then test whether that loss turns into task ability, task family by task family.

### @res-brown-2020-few-shot-language-modeling

Language modelling and completion: a new zero-shot record on Penn Treebank perplexity, and large few-shot gains on LAMBADA once the task is posed as fill-in-the-blank.
HellaSwag and StoryCloze stay below fine-tuned systems.

### @res-brown-2020-few-shot-closed-book-qa

Questions answered from the model's parameters alone, with no retrieved documents: on TriviaQA few-shot GPT-3 matches or beats fine-tuned open-domain systems, on Natural Questions it stays well behind (Table 3.3).

### @res-brown-2020-few-shot-translation

Trained on mostly English text, the model translates into English much better than out of it; few-shot it beats earlier unsupervised translation systems into English (Table 3.4, @def-bleu).

### @res-brown-2020-few-shot-winograd

Pronoun resolution: near the fine-tuned level on the original Winograd schemas, clearly below it on the adversarial Winogrande set (Table 3.5).

### @res-brown-2020-few-shot-common-sense

Physical and science questions: PIQA is above the fine-tuned record (with a contamination caveat from §4), ARC and OpenBookQA well below (Table 3.6).

### @res-brown-2020-few-shot-reading-comprehension

The widest spread of results: close to fine-tuned systems on conversational CoQA, far behind on DROP and RACE (Table 3.7).
The format of the dataset seems to matter as much as its difficulty.

### @res-brown-2020-few-shot-superglue

Few-shot GPT-3 edges past a fine-tuned BERT-large overall but stays far from the best fine-tuned models (Table 3.8, compare @pap-devlin-2019-bert).
Note WiC at chance: tasks that compare two sentences are a weak spot that recurs in the next section.

### @res-brown-2020-few-shot-nli

Natural language inference stays hard: models below the largest are at chance on RTE and ANLI, and the 175B model only begins to rise above it (Figure 3.9).

### @res-brown-2020-few-shot-synthetic-tasks

Tasks built to be absent from the training data: arithmetic, word unscrambling, SAT analogies, news articles, new words and grammar correction.
The news-article study (Table 3.11) is the most cited result: people tell generated articles from real ones only about half the time.

### @res-brown-2020-few-shot-contamination

The honest-accounting section: benchmarks are compared with clean subsets that drop every example with a 13-gram overlap with the training data (Figure 4.2).
Most scores barely change; the few flagged cases, such as PIQA and Winograd, are marked in the earlier tables.

### @res-brown-2020-few-shot-limitations

The authors' own list: incoherent long samples, weakness on comparison tasks, a left-to-right objective, poor sample efficiency, cost, and uncertainty whether in-context learning learns tasks or recognises them.

### @res-brown-2020-few-shot-broader-impacts

Introduces three concerns, treated in the subsections: misuse, bias, and energy.

### @res-brown-2020-few-shot-misuse

A security-style analysis of misuse: likely applications, who might misuse the model, and what would make it worth their while.
The authors judged the threat not yet immediate, because outputs were not yet reliable enough to use without a human checking them.

### @res-brown-2020-few-shot-bias

Probes for gender, race and religion: occupations are more often completed with male words, and sentiment and co-occurring words differ by race and religion.
It shows that a model trained on web text reproduces the associations in that text.

### @res-brown-2020-few-shot-energy

Training the largest model took several thousand petaflop/s-days, but the cost is spread over every later use; generation itself is cheap.

### @res-brown-2020-few-shot-related-work

Places the work among scaling studies, sparse models, and earlier ways of adapting language models to tasks, including meta-learning.

### @res-brown-2020-few-shot-conclusion

One paragraph: a large enough language model can perform many tasks from instructions and a few examples, and its gains with scale are predictable.

### @res-brown-2020-few-shot-crawl-filtering

How the Common Crawl data was cleaned: a logistic-regression classifier trained to tell curated text from raw crawl decides, with some randomness, which documents stay, and MinHash with LSH removes near-duplicates (@def-filtering-framework, @def-minhash, @def-lsh-banding).

### @res-brown-2020-few-shot-training-details

Optimiser and schedule for every size: Adam (@def-adam), gradient clipping, a short warm-up and cosine decay, and a batch size raised gradually during the first billions of tokens.

### @res-brown-2020-few-shot-contamination-details

The exact overlap test behind §4, with per-benchmark counts of clean and dirty examples; read it when a single benchmark's score matters to you.

### @res-brown-2020-few-shot-compute

Back-of-envelope training compute for GPT-3 and earlier models, at about six floating-point operations per parameter per token (@prp-training-flops).

### @res-brown-2020-few-shot-news-assessment

Method of the human study on generated news articles: participants, controls, and the longer-article follow-up.

### @res-brown-2020-few-shot-samples

Uncurated poems in the style of a given poet, to show free generation without selection.

### @res-brown-2020-few-shot-task-formats

The exact prompt format of every task; useful when reproducing a number, or to see how much the wording of a prompt is a design choice.

### @res-brown-2020-few-shot-all-results

Every task at every model size in all three settings; the source of the scaling curves in §3.
