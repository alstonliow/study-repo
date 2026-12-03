---
title: "Evaluating Named Entity Recognition"
sources: [res-slp3-ner-evaluation]
requires: [ai/sequence-labeling/named-entity-recognition, ai/machine-learning/evaluation-metrics]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), section 18.6, in our own wording; the example and the counting formula with its proof are our own. -->

A part-of-speech tagger is scored by accuracy: every token has exactly one gold tag and one predicted tag. For NER accuracy of BIO tags is misleading, because most tokens are O, so a system that finds nothing already scores high. The standard score is instead computed on *entities*.

::: {#def-entity-f1 .definition name="Entity-level precision, recall and F1" uses="def-precision-recall def-f-measure"}

Let $G$ be the set of gold mentions $(i,j,\tau)$ of a test set and $P$ the set of predicted mentions. A predicted mention is *correct* if it is in $G$, that is, if its start, end and type all match exactly. With $\mathrm{TP}=|P\cap G|$, $\mathrm{FP}=|P\setminus G|$ and $\mathrm{FN}=|G\setminus P|$,
$$\text{precision}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FP}},\qquad \text{recall}=\frac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}},\qquad F_1=\frac{2\,\text{precision}\cdot\text{recall}}{\text{precision}+\text{recall}}.$$

:::

The unit of response is the entity, not the word, and O words are not counted at all.

::: {#prp-entity-f1-counts .proposition name="F1 in terms of the counts"}

$$F_1=\frac{2\,\mathrm{TP}}{2\,\mathrm{TP}+\mathrm{FP}+\mathrm{FN}}.$$

:::

::: {.proof}

1. Precision is $\mathrm{TP}/|P|$ and recall is $\mathrm{TP}/|G|$, with $|P|=\mathrm{TP}+\mathrm{FP}$ and $|G|=\mathrm{TP}+\mathrm{FN}$.

2. Substituting, $F_1=\dfrac{2\,\mathrm{TP}^2/(|P||G|)}{\mathrm{TP}(|P|+|G|)/(|P||G|)}=\dfrac{2\,\mathrm{TP}}{|P|+|G|}$, which is the claim. $\square$

:::

::: {#exm-ner-boundary-error .example name="A boundary error costs a false positive and a false negative"}

Gold: [PER Ada Lovelace] visited [ORG Cambridge University] in [LOC London]; three mentions. A system outputs [PER Ada], [ORG Cambridge University], [LOC London], and misses nothing else. Then $\mathrm{TP}=2$, because [PER Ada] does not match [PER Ada Lovelace] exactly; $\mathrm{FP}=1$ (the wrong span) and $\mathrm{FN}=1$ (the gold span). So precision $=2/3$, recall $=2/3$ and $F_1=4/6=2/3$.

At the level of BIO tags the same error is one wrong tag (the I-PER of *Lovelace* became O) out of seven, an accuracy of $6/7$, which looks much better and does not show that a whole name was wrongly cut.

:::

The score can be averaged over entity types in the two ways of @def-macro-micro: *micro* pooling all mentions (dominated by frequent types) or *macro* averaging the per-type scores (so rare types count as much as frequent ones).

::: {#rmk-ner-train-test-mismatch .remark name="Mismatch between training and testing"}

A model is trained to predict words' tags but judged by entities. A system that tags *Jane* as B-PER and *Villanueva* as O is wrong on one tag yet loses a whole mention, and tagging decisions that are individually plausible can produce invalid or fragmentary spans. Decoding the whole sequence at once (@thm-crf-viterbi) with transition scores that forbid invalid BIO pairs reduces such errors. To decide whether two systems really differ in $F_1$, a paired bootstrap test over the test sentences is the usual tool.

:::
