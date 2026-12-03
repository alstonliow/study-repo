---
title: "Named Entity Recognition"
sources: [res-slp3-named-entity-tagging]
requires: [ai/sequence-labeling/part-of-speech-tagging]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), section 18.3, in our own wording; the example sentence is our own. -->

A part-of-speech tagger says that *Marie Curie*, *Stanford University* and *Colorado* are all proper nouns. Viewed by meaning they are different kinds of thing: a person, an organisation, a location. Finding such names in text and typing them is *named entity recognition*.

::: {#def-named-entity .definition name="Named entity, NER"}

A *named entity* is anything that can be referred to with a proper name; the usual generic types are person (PER), organisation (ORG), location (LOC) and geo-political entity (GPE), and the notion is often widened to dates, times and amounts of money. *Named entity recognition* (NER) takes a tokenised sentence $x_1,\dots,x_n$ and outputs a set of *spans* $(i,j,\tau)$, each marking the words $x_i,\dots,x_j$ as one mention of type $\tau$. The spans must not overlap.

:::

NER differs from part-of-speech tagging in two ways. First, it must *segment*: most words are not part of any entity, and a mention can have several words. Second, there is type ambiguity: *Washington* can be a person, a state, a city or a sports team depending on the sentence.

## Turning spans into tags

A tagger assigns one label per word, so spans have to be encoded as labels.

::: {#def-bio-tagging .definition name="BIO tagging"}

In *BIO tagging* with entity types $\mathcal E$, each word gets one of the $2|\mathcal E|+1$ tags

- $\text{B-}\tau$ if it *begins* a mention of type $\tau$,
- $\text{I-}\tau$ if it is *inside* a mention of type $\tau$ but not the first word,
- $\text{O}$ if it is outside every mention.

The variant *IO* drops B (it cannot separate two adjacent mentions of the same type); *BIOES* adds E (last word of a mention) and S (single-word mention).

:::

::: {#exm-bio-tagging .example name="BIO and BIOES tags"}

"Ada Lovelace visited Cambridge University in London"

| Word | BIO | BIOES |
|---|---|---|
| Ada | B-PER | B-PER |
| Lovelace | I-PER | E-PER |
| visited | O | O |
| Cambridge | B-ORG | B-ORG |
| University | I-ORG | E-ORG |
| in | O | O |
| London | B-LOC | S-LOC |

:::

::: {#prp-bio-bijection .proposition name="BIO tags and span sets correspond"}

Among the tag sequences over $\{\text{B-}\tau,\text{I-}\tau,\text{O}\}$, those in which every I-$\tau$ directly follows a B-$\tau$ or an I-$\tau$ with the same type correspond one-to-one to sets of non-overlapping typed spans.

:::

::: {.proof}

1. From tags to spans: each B-$\tau$ starts a span, which continues through the following I-$\tau$ tags and ends before the first tag that is not I-$\tau$. By the condition, every I-$\tau$ is absorbed into exactly one span, so the spans are disjoint and cover exactly the non-O words.

2. From spans to tags: tag the first word of each span B-$\tau$, the other words I-$\tau$, all remaining words O. Two adjacent spans of the same type stay separate because the second starts with B.

3. The two maps are inverse to each other by construction. $\square$

:::

Sequences violating the condition (an I-LOC after O, or I-ORG after B-PER) are *invalid*. A model that tags each word independently can produce them, which is one reason to decode the whole sequence jointly (@def-linear-chain-crf): the transition scores can forbid invalid pairs.

::: {#fig-named-entity-recognition-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w/\t [count=\i from 0] in {Ada/B-PER,Lovelace/I-PER,visited/O,Cambridge/B-ORG,University/I-ORG} {
  \node[lab] (w\i) at (\i*2.2,0) {\w};
  \node[tick] (t\i) at (\i*2.2,0.9) {\t};
}
\draw[hl] (-0.7,1.35) -- (2.9,1.35);
\node[tick, text=accent] at (1.1,1.75) {PER};
\draw[hl] (5.5,1.35) -- (10.0,1.35);
\node[tick, text=accent] at (7.75,1.75) {ORG};
\end{tikzpicture}
\end{center}
```

A BIO tag sequence read as typed spans

:::

Sequence models of every kind (HMMs, CRFs, recurrent and transformer taggers) can be trained on BIO labels. Features that help NER and not POS tagging include capitalisation shapes and *gazetteers*, lists of known place or organisation names (see @exm-crf-features).
