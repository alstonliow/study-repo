---
title: "Machine Translation and Its Evaluation"
sources: [res-slp3-machine-translation-task, res-slp3-mt-evaluation]
requires: [ai/sequence-models/encoder-decoder]
status: draft
---

<!-- Added 2026-12-02 from Jurafsky and Martin, SLP3 (Aug 2026 draft), sections 13.2 (the task) and 13.6 (adequacy and fluency, human ratings, chrF, BLEU, embedding-based metrics), in our own wording. The chrF example is the book's, recomputed by us; the formula for BLEU is the standard definition of Papineni et al. (2002), which the draft describes in words only. -->

<!-- Repaired 2026-12-25 (learning path, AI stage 5): the chrF example recomputed (the earlier character counts were wrong), matches stated as clipped, the remark written as prose. -->

*Machine translation* (MT) maps a sentence in a *source* language to a sentence in a *target* language. It is the standard application of sequence-to-sequence models (@def-seq2seq), and its evaluation shows what to expect of metrics that compare a generated text with a reference.

::: {#def-mt-task .definition name="Machine translation as conditional language modelling"}

Sentences are translated one at a time. Training uses a *parallel corpus* of pairs $(\mathbf{x},y)$, a source sentence and a target sentence, both split into *subword tokens*, that is, words or pieces of words (@sec-ai-language-models-subword-tokenization). The model maximises the probability of the target tokens $y_1,\dots,y_m$ given the source tokens $x_1,\dots,x_n$,

$$
P(y_1,\dots,y_m\mid x_1,\dots,x_n)=\prod_{i=1}^{m}P(y_i\mid y_{<i},\mathbf{x}),
$$

with teacher forcing (@def-teacher-forcing), and at test time an output is found by beam search (@def-beam-decoding). The standard model today is the encoder–decoder transformer (@def-encoder-decoder-transformer), the subject of the next topic.

:::

::: {#def-adequacy-fluency .definition name="Adequacy and fluency"}

A translation is judged on two dimensions. *Adequacy* (also faithfulness) is how well it carries the meaning of the source sentence. *Fluency* is how grammatical, clear and natural it is in the target language.

:::

Human judgments are the most accurate: raters score each translation on a scale, for example $1$ to $5$ or $1$ to $100$, along both dimensions, or rank two candidate translations, or *post-edit* a translation with as few changes as possible, the amount of editing measuring its quality. Raters need training to keep the two dimensions apart, they disagree, and the scores are often normalised per rater. Because this is slow and costly, automatic metrics serve as proxies.

::: {#def-chrf .definition name="chrF"}

Let a hypothesis and a reference be given with spaces removed, and fix $k\ge1$ and $\beta>0$. The *character $n$-gram precision* $\operatorname{chrP}$ is the fraction of character $1$-grams, $2$-grams, $\dots$, $k$-grams of the hypothesis that also occur in the reference, averaged over $n=1,\dots,k$. Matches are *clipped*: an $n$-gram is matched at most as often as it occurs in the other string. The *recall* $\operatorname{chrR}$ is the fraction of the reference's $n$-grams that occur in the hypothesis, averaged the same way. Then

$$
\operatorname{chrF}_\beta=(1+\beta^{2})\,\frac{\operatorname{chrP}\cdot\operatorname{chrR}}{\beta^{2}\operatorname{chrP}+\operatorname{chrR}},
$$

the $F$-measure of precision and recall with recall weighted $\beta$ times as much. A common choice is $\beta=2$ and $k=6$.

:::

::: {#exm-chrf .example name="chrF$_{2,2}$ of one hypothesis"}

Reference: *witness for the past*; hypothesis: *witness of the past*. Without spaces these are *witnessforthepast* ($17$ characters, $16$ bigrams) and *witnessofthepast* ($16$ characters, $15$ bigrams). All $16$ hypothesis characters are matched in the reference, and $12$ of the $15$ hypothesis bigrams are (not *so*, *of*, *ft*). With $k=\beta=2$:

$$
\begin{aligned}
\operatorname{chrP}&=\tfrac12\Bigl(\tfrac{16}{16}+\tfrac{12}{15}\Bigr)=0.9,\\
\operatorname{chrR}&=\tfrac12\Bigl(\tfrac{16}{17}+\tfrac{12}{16}\Bigr)\approx0.846,
\end{aligned}
$$

$$
\operatorname{chrF}_2=\frac{5\cdot0.9\cdot0.846}{4\cdot0.9+0.846}\approx0.856.
$$

:::

::: {#def-bleu .definition name="BLEU"}

*BLEU* is a word-based metric over a whole test corpus. Let $p_n$ be the *clipped $n$-gram precision*: the number of $n$-grams of the candidate translations that also occur in the corresponding references, each counted at most as often as it occurs in the reference, divided by the number of $n$-grams of the candidates. With $c$ the total length of the candidates and $r$ that of the references, 

$$
\text{BLEU}=\operatorname{BP}\cdot\exp\Bigl(\tfrac14\sum_{n=1}^{4}\log p_n\Bigr),\qquad \operatorname{BP}=\min\bigl(1,\,e^{1-r/c}\bigr),
$$

the geometric mean of the precisions for $n=1,\dots,4$ times a *brevity penalty* that punishes candidates shorter than the references.

:::

BLEU uses precision only, and it depends on how words are split, so scores of systems tokenised differently cannot be compared; a package that fixes the tokenisation (SacreBLEU) should be used. chrF works on characters, is robust, and correlates well with human judgments in many languages.

Two systems are compared on the same test set by the *paired bootstrap test*: resample the test sentences with replacement many times, compute both scores on each resample, and take the fraction of resamples in which one system wins; the middle 95% of the resampled scores of one system is a confidence interval.

Overlap metrics are local: a phrase moved elsewhere in the sentence hardly changes chrF, and coherence across sentences is not measured. They compare very different systems badly and are best used to judge a change to one system. A good translation may also use other words than the reference. Learned metrics such as COMET and BLEURT therefore fit a predictor of human ratings from the reference and the candidate, and BERTScore, without human ratings, matches the contextual embeddings of candidate and reference tokens by cosine similarity.
