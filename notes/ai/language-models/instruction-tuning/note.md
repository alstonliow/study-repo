---
title: "Instruction Tuning"
sources: [slp3-8.1]
requires: [ai/language-models/language-models]
status: draft
---

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 8.1 (instruction tuning: data, templates and evaluation), in our own wording. Parameter-efficient tuning (LoRA) is in ai/language-models/foundation-models. -->

A pretrained model predicts web text, so asked "How do I do X?" it may continue with another question instead of answering. The first post-training stage teaches it to follow instructions.

::: {#def-instruction-tuning .definition name="Instruction tuning (supervised fine-tuning)"}

*Instruction tuning*, also called *supervised fine-tuning* (SFT), continues training a pretrained model on a corpus $D$ of pairs $(c,y)$ of an instruction (with its input) $c$ and a desired response $y=(y_1,\dots,y_m)$, using the same cross-entropy loss as pretraining but only on the response tokens:
$$
\mathcal L_{\text{SFT}}(\theta)=-\mathbb E_{(c,y)\sim D}\Bigl[\sum_{j=1}^{m}\log P_\theta\bigl(y_j\mid c,\,y_{<j}\bigr)\Bigr].
$$
The context $c$ is conditioned on but gets no loss.

:::

The data are small by comparison with pretraining: several epochs over at most millions of instruction examples against trillions of tokens, so instruction tuning costs a small fraction of pretraining. It is called supervised although the loss is the language-modelling one, because each instruction comes with a correct answer.

Instruction data come from three sources: examples written by people (volunteers wrote $204$K instances in $65$ languages for the Aya collection); existing NLP datasets (sentiment, question answering, inference) turned into instructions by *templates* with slots for the fields of each dataset, whose wording is varied by paraphrasing with a language model; and examples written by a language model, for instance safety data, in which a model paraphrases harmful questions and writes safe refusals that people then check. A few hundred safety examples mixed into a large set already reduce harmful answers substantially.

::: {#fig-instruction-tuning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (c) at (0,0) {Translate to English: No tenía lavandería. Output:};
\node[hl box] (y) at (8.6,0) {it didn't have a laundry facility};
\draw[map] (c) -- (y);
\node[lab] at (0,-0.9) {context: no loss};
\node[lab] at (8.6,-0.9) {response: cross-entropy loss};
\end{tikzpicture}
\end{center}
```

The loss of instruction tuning falls on the response tokens only; the instruction is context

:::

::: {#rmk-instruction-tuning-1 .remark name="Evaluating an instruction-tuned model"}

The aim is to follow instructions in general, so evaluation uses tasks the model was not tuned on. Tasks are grouped into clusters (for example all summarization tasks, or all inference tasks); a cluster is held out entirely, the model is tuned on the rest, and it is tested on the held-out cluster, repeating for each cluster (leave-one-cluster-out).

:::
