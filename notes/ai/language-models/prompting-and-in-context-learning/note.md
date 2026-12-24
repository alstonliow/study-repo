---
title: "Prompting, In-Context Learning and Chain of Thought"
sources: [slp3-1.7, slp3-10.6]
requires: [ai/language-models/language-models]
status: draft
---

<!-- Repaired 2026-12-25 (learning path, AI stage 5): zero-shot chain of thought (Kojima et al., "Large Language Models are Zero-Shot Reasoners", 2022) and the advice on choosing a prompt, our own wording; the remark on induction heads written as prose. -->

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), sections 1.7 (inference, prompts, demonstrations, chain-of-thought, system prompts) and 10.6 (in-context learning and induction heads), in our own wording; the pattern-completion example is our own. Wei et al. (2022) and Olsson et al. (2022), which SLP3 cites, are not registered here. -->

How can a language model be made to do your task without training it? A pretrained or instruction-tuned model is used by *conditional generation*: the user's text is the context and the model continues it. Answering a question, following an instruction and translating are all next-token prediction (@def-autoregressive-model) given a suitable context; no weights change at use time.

::: {#def-prompt .definition name="Prompt, zero-shot and few-shot prompting, system prompt"}

A *prompt* is the text the model is conditioned on. *Zero-shot* prompting gives only an instruction. *Few-shot* prompting adds $k$ *demonstrations*, complete input–output examples of the task, before the new input; one demonstration makes it *one-shot*. A *system prompt* is a fixed text, silently prepended to everything the user writes, that sets the task, role and tone of the model; it may be thousands of tokens long.

:::

Few demonstrations suffice and more give diminishing returns; too many make the model overfit to the particular examples. What a demonstration mainly teaches is the task and the *format* of the answer, not the correct answer: demonstrations with wrong labels can still help.

::: {#def-chain-of-thought .definition name="Chain-of-thought prompting"}

*Chain-of-thought* prompting augments each demonstration with the intermediate reasoning steps leading to its answer, so that the model, imitating the pattern, writes out steps of its own before the final answer. The same can be asked for without demonstrations: *zero-shot* chain of thought adds an instruction such as "Let's think step by step" (Kojima et al., 2022). Either way the model spends more computation at *test time* (more generated tokens) on a hard problem. Many current models are trained to write such reasoning by default.

:::

::: {#fig-prompting-and-in-context-learning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (d1) at (0,0) {demo: $Q_1\to$ steps $\to A_1$};
\node[box] (d2) at (4.6,0) {demo: $Q_2\to$ steps $\to A_2$};
\node[hl box] (q) at (9.2,0) {new question $Q$};
\node[hl box] (o) at (13.2,0) {steps $\to A$};
\draw[map] (d1) -- (d2);
\draw[map] (d2) -- (q);
\draw[map] (q) -- (o);
\node[lab] at (6.6,-1.0) {one context, one forward pass per generated token; no weight update};
\end{tikzpicture}
\end{center}
```

A few-shot chain-of-thought prompt: the demonstrations and the new question form one context, and the model continues it with reasoning steps and an answer. Nothing is trained at this stage

:::

::: {#def-in-context-learning .definition name="In-context learning"}

*In-context learning* is the ability of a language model to learn from its prompt, to do a new task from demonstrations or simply to predict later tokens better as the context grows, during one forward pass and *without any gradient update* of the parameters. It differs from pretraining and fine-tuning (@def-pretraining-finetuning), which change the weights.

:::

How in-context learning works is not fully understood. One hypothesis rests on *induction heads*, pairs of attention heads found by analysing small models. They implement the completion rule $A\,B\dots A\to B$: at the current token $A$, one part of attention looks back for an earlier occurrence of $A$ and attends to the token $B$ after it, and another raises the probability of $B$. After "vintage cars … vintage" they predict "cars". A fuzzy version, matching tokens that are only similar in meaning, could underlie learning from demonstrations. The heads appear at the point of training where in-context ability appears, but this is evidence, not a proof.

Choosing a prompt is a way of fitting to data. Try the variants on some problems, then report the score of the chosen prompt on *other* problems; a score measured on the problems used to choose it is too high. If a program reads the answer, ask for it in a fixed format on the last line.
