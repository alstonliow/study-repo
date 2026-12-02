---
title: "Subword Tokenization and Byte-Pair Encoding"
sources: [res-slp3-subword-tokenization, res-sennrich-2016-bpe-byte-pair-encoding, cs188-24]
requires: [ai/linear-models/text-representation]
status: draft
---

<!-- Added 2026-12-02 from Jurafsky and Martin, SLP3 (Aug 2026 draft), section 2.4 (subword tokenization and byte-pair encoding); Sennrich, Haddow and Birch, "Neural Machine Translation of Rare Words with Subword Units" (ACL 2016), section 3; and UC Berkeley CS188 (Fall 2025), Lecture 24 (tokenize, embed, un-embed, un-tokenize), in our own wording. The toy corpus, its merge table and the propositions with their proofs are our own. WordPiece is not treated: neither source describes it. -->

The tokenizer of @def-tokenization fixes a vocabulary of $V$ tokens. Words are too many: a vocabulary of whole words is huge and cannot represent a word first seen at test time. Characters are too few: texts become long, and a model has to rebuild every word from letters. *Subword* tokenizers learn from data a vocabulary in between, whose tokens are mostly frequent words and frequent pieces of words.

::: {#def-subword-tokenizer .definition name="Subword tokenizer"}

A *subword tokenizer* has two parts. *Training* induces a vocabulary of tokens, some of them words, some of them parts of words such as the suffix *-er*, from a corpus. *Encoding* splits any new text into tokens of that vocabulary, and *decoding* concatenates tokens back into text. A language model reads and writes token indices only: it tokenizes the text, embeds the indices, and un-embeds and un-tokenizes its outputs.

:::

The idea of byte-pair encoding, taken from data compression, is to build the vocabulary bottom-up by repeatedly merging the pair of neighbouring tokens that occurs most often.

::: {#def-bpe-training .definition name="BPE training"}

Given a corpus split into words, with a special end-of-word symbol $\_$ appended to each word and the count of each word, *BPE training* with $k$ merges does the following.

1. Start with the vocabulary of all single characters, and write each word as the sequence of its characters followed by $\_$.
2. Repeat $k$ times:
    1. count every pair of adjacent tokens inside the words, weighting each occurrence by the word's count;
    2. take the most frequent pair $(t_L,t_R)$, add the new token $t_Lt_R$ to the vocabulary, and replace every adjacent occurrence of $t_L,t_R$ in the corpus by it.
3. Output the vocabulary and the ordered list of $k$ merges.

:::

Merges never cross word boundaries. The vocabulary size is the number of initial characters plus $k$, and $k$ is the only hyperparameter.

::: {#exm-bpe-training .example name="Four merges on a toy corpus"}

Take the words *walk* $\times6$, *walked* $\times3$, *walking* $\times2$, *talk* $\times4$ and *calm* $\times3$, which have $102$ tokens in all, counted with $\_$. The merges, with the count of the pair merged and the corpus size afterwards, are

| merge | pair count | new token | corpus size |
|---|---|---|---|
| 1 | $(a,l)$: $18$ | *al* | $84$ |
| 2 | $(al,k)$: $15$ | *alk* | $69$ |
| 3 | $(w,alk)$: $11$ | *walk* | $58$ |
| 4 | $(walk,\_)$: $6$ | *walk\_* | $52$ |

The merges found the frequent stem *walk*, and the whole word *walk*.

:::

::: {#prp-bpe-merge-length .proposition name="A merge shortens the corpus by its count"}

If a merge of two different tokens $t_L\neq t_R$ replaces $N$ occurrences of the adjacent pair, the total number of tokens in the corpus decreases by exactly $N$.

:::

::: {.proof}

1. Each replaced occurrence turns two tokens into one, which removes one token.
2. Occurrences of $t_Lt_R$ cannot overlap when $t_L\neq t_R$: two overlapping occurrences would need the same token to be $t_R$ in one and $t_L$ in the other.
3. So the $N$ replacements are independent, and the corpus loses exactly $N$ tokens.

:::

In the example, $102-84=18$, $84-69=15$, $69-58=11$ and $58-52=6$, the counts of the four merged pairs. Frequent text is therefore covered by few tokens: the sequence gets shorter and the vocabulary larger as $k$ grows, and $k$ trades one against the other.

::: {#def-bpe-encoding .definition name="BPE encoding"}

To encode a word, write it as characters followed by $\_$, and apply the learned merges in the order in which they were learned: for each merge in turn, replace every adjacent occurrence of its pair. Only the order and the merges matter, not the frequencies in the new text.

:::

For example the unseen word *walks* becomes $w\,a\,l\,k\,s\,\_$, then $w\,al\,k\,s\,\_$ by merge 1, $w\,alk\,s\,\_$ by merge 2 and $walk\,s\,\_$ by merge 3; merge 4 does not apply. A word never seen in training is built from known pieces, here the stem and a letter.

::: {#fig-subword-tokenization-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] at (0,0) {w};
\node[box] at (0.9,0) {a};
\node[box] at (1.8,0) {l};
\node[box] at (2.7,0) {k};
\node[box] at (3.6,0) {s};
\node[box] at (4.5,0) {\_};
\node[tick] at (5.5,0) {$\to$};
\node[hl box] at (7.4,0) {walk};
\node[box] at (9.1,0) {s};
\node[box] at (9.9,0) {\_};
\node[tick, below] at (2.25,-0.6) {characters};
\node[tick, below] at (8.5,-0.6) {after merges 1 to 3};
\end{tikzpicture}
\end{center}
```

Encoding the unseen word *walks*: the learned merges rebuild the stem *walk*; *s* and the end-of-word symbol stay as single characters

:::

::: {#prp-byte-level-bpe .proposition name="Byte-level BPE has no unknown tokens"}

If the initial vocabulary is the $256$ possible byte values, every string, in any script, can be encoded by BPE.

:::

::: {.proof}

1. Every string is a sequence of Unicode code points, and UTF-8 writes each code point as one to four bytes, so every string is a sequence of bytes.
2. Every byte is in the initial vocabulary, and encoding only merges tokens into longer tokens of the vocabulary.
3. So the encoding of any string is a sequence of vocabulary tokens.

:::

Production tokenizers therefore run BPE on the bytes of UTF-8 text, after first splitting the text at spaces and punctuation, with tens of thousands of merges and vocabularies of $50{,}000$ to $200{,}000$ tokens. The vocabulary is learned mostly from English text, so other languages are split into more and shorter tokens: a Spanish recipe of $16$ words used $33$ tokens against $19$ for its English translation. The text gets longer, fewer words fit in the context, and processing costs more. Sennrich, Haddow and Birch introduced BPE for neural machine translation, where it removed the need for a back-off dictionary for rare words; unigram language-model tokenization is the other widely used algorithm and is not covered here.
