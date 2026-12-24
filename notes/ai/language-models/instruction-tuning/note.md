---
title: "Instruction Tuning"
sources: [slp3-8.1]
requires: [ai/language-models/language-models]
status: draft
---

<!-- Added 2026-12-25 (learning path, AI stage 5): chat template, loss mask, padding, the training loop, learning rate and checkpoint choice; general practice, our own wording, no course source. The remark on evaluation written as prose. -->

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 8.1 (instruction tuning: data, templates and evaluation), in our own wording. Parameter-efficient tuning (LoRA) is in ai/language-models/foundation-models. -->

How is a text predictor turned into a model that does what it is asked? A pretrained model predicts web text, so asked "How do I do X?" it may continue with another question instead of answering. The first post-training stage teaches it to follow instructions.

::: {#def-instruction-tuning .definition name="Instruction tuning (supervised fine-tuning)"}

*Instruction tuning*, also called *supervised fine-tuning* (SFT), continues training a pretrained model on a corpus $D$ of pairs $(c,y)$ of an instruction (with its input) $c$ and a desired response $y=(y_1,\dots,y_m)$, whose last token marks the end of the answer, using the same cross-entropy loss as pretraining but only on the response tokens:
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

For one run, each pair is first written as one token sequence by a *chat template*, which marks who speaks and where a turn ends, for instance `<user> c <end> <assistant> y <end>`. Each model has its own markers; use those it will be served with. As in all next-token training, the input at position $t$ is token $t$ of the sequence and the target is token $t+1$. A *loss mask* $m_{bt}$ is $1$ if the target of position $t$ in sequence $b$ belongs to the response, its closing `<end>` included, and $0$ on the instruction, the markers before the response and the padding that fills short sequences (@def-sequence-loss). Without the final `<end>` in the loss the model never learns to stop. Implementations usually average over counted tokens,
$$
L=-\frac{\sum_{b,t}m_{bt}\log P_\theta(\text{target}_{bt}\mid\text{inputs}_{b,\le t})}{\sum_{b,t}m_{bt}},
$$
so a long answer weighs more than a short one, unlike in @def-instruction-tuning. A batch with numbers: @exm-instruction-tuning-labels.

```{=latex}
\begin{algorithm}
\caption{A fine-tuning run}
\begin{algorithmic}
\INPUT pretrained $\theta$, training pairs, validation pairs
\OUTPUT the best parameters seen
\STATE format every pair with the chat template
\STATE best $\gets \infty$
\FOR{each training step}
  \STATE take a batch; pad it; build targets and mask $m$
  \STATE compute $L$ and its gradient
  \STATE update $\theta$ with the current learning rate
  \IF{it is time to evaluate}
    \STATE $v \gets$ loss on the validation pairs
    \IF{$v<$ best}
      \STATE best $\gets v$; save $\theta$ as the checkpoint
    \ENDIF
  \ENDIF
\ENDFOR
\RETURN the saved checkpoint
\end{algorithmic}
\end{algorithm}
```

The learning rate is much smaller than in pretraining, since the weights are already good (@sec-ai-convolutional-networks-transfer-learning); it rises linearly from $0$ over the first steps (*warm-up*) and then decays. If a batch does not fit in memory, add up the gradients of the summed token losses over several small batches, divide by the total number of counted tokens, and then update (*gradient accumulation*). The checkpoint is chosen on the validation pairs, never on the test set. Adapting only low-rank matrices (@def-lora) saves memory.

The aim is to follow instructions in general, so the final evaluation uses tasks the model was not tuned on. Tasks are grouped into clusters (all summarization tasks, all inference tasks); a cluster is held out, the model is tuned on the rest and tested on it, and this is repeated for each cluster (*leave-one-cluster-out*).
