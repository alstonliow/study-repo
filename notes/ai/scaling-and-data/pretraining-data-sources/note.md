---
title: "Where Pretraining Data Comes From"
sources: [cs336-13]
requires: [ai/language-models/language-models]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 13 (data for language models: stages of training, sources, Common Crawl, example datasets, copyright), in our own wording. The lecture's dataset-by-dataset tour (Wikipedia, GitHub, books, ...) and its legal discussion are summarised only at the level stated here; no dataset statistics are copied. -->

What text is a language model trained on, and where does it come from? Data, unlike architecture, does not fall from the sky: it has to be collected, converted and cleaned, and companies disclose almost nothing about it, for competitive reasons and because of copyright liability.

::: {#def-training-stages .definition name="Stages of training and kinds of data"}

*Pretraining* trains on very large amounts of lower-quality raw text; *mid-training* continues on smaller amounts of higher-quality data to add capabilities (long context, code, mathematics, reasoning, safety); *post-training* fine-tunes on instruction data (@def-instruction-tuning) or by reinforcement learning. A *base model* is the result of pretraining and mid-training, an *instruct* or *chat* model the result of post-training; the boundaries are blurry. Data comes from annotators, real users, curated web crawls, a stronger model (distillation) or the model being trained (self-distillation).

:::

::: {#def-data-pipeline .definition name="The data pipeline"}

Data passes through four kinds of object: a *live service* (a website, a code host), a *raw snapshot* (a crawl, an API pull or a dump), *processed text* and *aggregated datasets* of many sources. Processing converts markup to plain text, filters by language, quality and toxicity (@def-filtering-framework, in a later note), and removes duplicates (@def-minhash, in a later note).

:::

The web is reached through crawls. *Common Crawl*, a non-profit active since 2007, publishes a crawl about every month. A crawler follows a *selection policy* (which pages to fetch), a *politeness policy* (respect `robots.txt`, do not overload servers) and a *re-visit policy*. Results come as WARC files (the raw HTTP responses, usually HTML) and WET files (text already extracted, a lossy conversion); converting HTML to text with dedicated tools is a quality choice.

Datasets differ mainly in how they select. BERT used Wikipedia and a corpus of self-published books, with documents rather than sentences as items. WebText, which trained GPT-2, kept pages linked from Reddit posts with at least three votes, a cheap proxy for quality. Pipelines built on Common Crawl, such as CCNet, convert text, remove duplicate paragraphs after light normalisation, identify languages and score quality with a language model, keeping the best third by perplexity. Even high-quality sources contain bad content, for example vandalised Wikipedia pages captured just before a periodic dump.

Using this text raises legal questions, because most web text is copyrighted: the licence of the source, the fair-use exception of US copyright law (a case-by-case test) and the terms of service of the site. The lecture treats them as open, and this note draws no legal conclusion.
