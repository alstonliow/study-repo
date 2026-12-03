---
title: "Retrieval-Augmented Generation (RAG)"
sources: [slp3-11.4]
requires: [ai/information-retrieval/dense-retrieval, ai/language-models/prompting-and-in-context-learning]
status: draft
---

<!-- Added 2026-12-03 from SLP3 (3rd edition draft), section 11.4 (retrieval-augmented generation: retriever and generator, prompts, agent-based and multi-hop variants, training the LLM for RAG), in our own wording. SLP3 chapter 12 (agents) is only a placeholder in the draft, so agents are not covered. -->

A language model answers from what is stored in its parameters, which may be wrong (hallucination), outdated, or lack private data. Retrieval-augmented generation supplies the facts in the prompt.

::: {#def-rag .definition name="Retrieval-augmented generation"}

Given a document collection $\mathcal D$ and a user query $q$, a *RAG* system has a *retriever* and a *generator* (once called the *reader*):

1. The retriever returns the top-$k$ passages $R(q)=d_1\cdots d_k$ from $\mathcal D$, for example with a dense retriever (@def-bi-encoder).
2. A prompt is built from $q$, the passages and an instruction such as "Based on these texts, answer this question".
3. A language model generates the answer conditioned on this prompt:
$$
p(x_1,\dots,x_n)=\prod_{i=1}^np\bigl(x_i\mid R(q);\ \text{instruction};\ q;\ x_{<i}\bigr).
$$

:::

RAG helps against hallucination, since the model is given trusted text; it makes proprietary data (email, company documents) usable without training on it; and it keeps answers current, since the collection can change without retraining. The generated answer can cite the passages used, which lets the user check it.

::: {#rmk-rag-variants .remark name="Variants of the basic scheme"}

In *agent-based* RAG the system decides whether to retrieve at all and from which collection (the web or a private one). A *reranker* reorders the retrieved passages so that the model sees the best first. *Multi-hop* questions need several rounds: the passages found for the query are added to it for a second retrieval. The basic scheme trains nothing: an off-the-shelf model is trusted to use the relevant passages and ignore the irrelevant ones. To improve this, an LLM can be instruction-tuned (@def-instruction-tuning) on questions annotated with retrieved passages and correct answers, or prompted at test time to answer and assess the passages at once.

:::

::: {#fig-retrieval-augmented-generation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (u) at (0,0) {question $q$};
\node[hl box] (r) at (3.6,0) {retriever};
\node[box] (c) at (3.6,-1.4) {collection $\mathcal D$};
\node[box] (p) at (7.2,0) {prompt: passages $+\,q$};
\node[hl box] (g) at (10.8,0) {LLM generator};
\draw[map] (u) -- (r); \draw[map] (c) -- (r); \draw[map] (r) -- (p); \draw[map] (p) -- (g);
\draw[map] (u.south) to[out=-60,in=-120] (p.south);
\end{tikzpicture}
\end{center}
```

The two stages of RAG: retrieve passages for the question, then generate an answer from a prompt containing both

:::
