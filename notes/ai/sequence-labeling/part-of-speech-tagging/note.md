---
title: "Part-of-Speech Tagging"
sources: [res-slp3-word-classes-and-pos-tagging, res-slp3-sequence-labeling-further-details]
requires: [ai/linear-models/text-representation]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), sections 18.1-18.2 and 18.7, in our own wording; the example sentences and the toy counts are our own. -->

Words fall into *parts of speech* (word classes) such as noun, verb, adjective, determiner. The class says how a word may combine with its neighbours, so it is the first layer of syntactic information that later tasks (parsing, named entity recognition) build on. Part-of-speech tagging labels every word of a text with its class.

::: {#def-pos-tagging .definition name="Part-of-speech tagging"}

Fix a *tagset* $\mathcal T$. The input is a tokenised sentence $x=(x_1,\dots,x_n)$. The output is a tag sequence $y=(y_1,\dots,y_n)\in\mathcal T^n$ with exactly one tag $y_i$ for each word $x_i$. A tagger is a function $x\mapsto\hat y$, learned from sentences with gold tags.

:::

Tagsets differ in size. The Universal Dependencies tagset has 17 tags (NOUN, VERB, ADJ, DET, ADP, PRON, AUX, PROPN, …) and applies to many languages; the Penn Treebank tagset has 45 tags and also separates verb forms (VB base form, VBD past tense, VBZ third-person singular, …) and singular from plural nouns (NN, NNS).

Words are *closed class* (determiners, prepositions, pronouns, auxiliaries: few members, new ones almost never appear) or *open class* (nouns, verbs, adjectives, adverbs: new members appear constantly). The open classes are why a tagger must cope with words it never saw in training.

## Why tagging is hard: ambiguity

::: {#def-tag-ambiguity .definition name="Ambiguous word"}

A word type $w$ is *ambiguous* if it occurs with at least two different tags in the training corpus. Tagging is the task of *disambiguating* these words from context.

:::

::: {#exm-pos-ambiguity .example name="Tagging Janet will back the bill"}

In "Janet will back the bill", the word *back* is a verb, in "a small building in the back" it is a noun, and in "a clear majority of senators back the bill" it is again a verb but in the present tense rather than the base form. The tag of *will* depends on its neighbour as well: before a verb it is an auxiliary (MD), before a determiner it could be the noun. A good tagging of the first sentence is

| Janet | will | back | the | bill |
|---|---|---|---|---|
| PROPN | AUX | VERB | DET | NOUN |

Only a few word types are ambiguous (in English newswire about one in seven), but they include the most frequent words, so more than half of the tokens in running text are ambiguous.

:::

::: {#fig-part-of-speech-tagging-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w/\t [count=\i from 0] in {Janet/PROPN,will/AUX,back/VERB,the/DET,bill/NOUN} {
  \node[lab] (w\i) at (\i*1.9,0) {\w};
  \node[lab, text=accent] (t\i) at (\i*1.9,1.3) {\t};
  \draw[->] (w\i.north) -- (t\i.south);
}
\node[tick, anchor=east] at (-0.8,0) {words $x_i$};
\node[tick, anchor=east] at (-0.8,1.3) {tags $y_i$};
\end{tikzpicture}
\end{center}
```

Tagging maps each word to exactly one tag; the arrows are independent only for an unambiguous word

:::

## The baseline

::: {#def-most-frequent-tag .definition name="Most-frequent-tag baseline"}

For each word type $w$ seen in training, let $\hat y(w)=\arg\max_{t}C(w,t)$, the tag it carries most often, where $C(w,t)$ counts occurrences of $w$ tagged $t$. The baseline tags every token independently with $\hat y(x_i)$, and tags unknown words with the most frequent tag overall (or with a rule).

:::

On English newswire this baseline already reaches about 92% accuracy, while the best taggers (HMMs, CRFs, neural models) reach about 97%, which is also close to how often two human annotators agree. Any proposed tagger must beat the baseline, and the remaining gap is small: the difficulty lies in the ambiguous tokens and in unknown words.

::: {#exm-most-frequent-tag .example name="A baseline on toy counts"}

Suppose *back* occurs 200 times in training: 120 as VERB, 60 as ADV, 20 as NOUN. The baseline tags every *back* as VERB, so it is right on 60% of the training occurrences of this word and wrong on the other 40%, no matter what the surrounding words are. A contextual tagger can use the neighbour *the* before it (a noun is likely) to fix the noun cases.

:::

Taggers are scored by *accuracy*, the share of tokens whose predicted tag equals the gold tag (@def-confusion-matrix). Because there are many tags and the tags are not equally frequent, error analysis uses a confusion matrix over tags.

::: {#rmk-pos-further .remark name="Other methods and languages"}

Rule-based taggers (a dictionary lists the possible tags of each word, then hand-written constraints rule out tags that do not fit the context) came first and are still used in some commercial systems. In languages with rich morphology (Turkish, Hungarian, Czech) a word carries case, gender and number, so the "tag" becomes a morphological analysis and the tagset is four to ten times larger. Generative taggers are in the next notes: @def-hmm-tagger for HMMs and @def-linear-chain-crf for conditional random fields.

:::
