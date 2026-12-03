---
title: "Span-Based Neural Parsing and Parser Evaluation"
sources: [res-slp3-span-based-parsing, res-slp3-parseval, res-slp3-heads]
requires: [ai/constituency-parsing/cky-parsing, ai/machine-learning/evaluation-metrics]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), sections 19.7-19.9 (after Kitaev and Klein 2018, Gaddy et al. 2018), in our own wording; the dynamic-programming proof and the evaluation example are our own and were checked by hand. -->

CKY lists all parses (@thm-cky) but does not say which one is right. *Span-based* (or neural CKY) parsing keeps the CKY recursion over spans but replaces the hand-written grammar by a neural network that scores every labelled span.

## Scoring spans

::: {#def-span-score .definition name="Span score and tree score"}

A *labelled span* is $(i,j,l)$: fenceposts $0\le i<j\le n$ and a phrase label $l$. A neural network (an encoder such as BERT followed by a small classifier) gives each labelled span a score $s(i,j,l)$. A parse tree $T$ is the set of its labelled spans, with score
$$s(T)=\sum_{(i,j,l)\in T}s(i,j,l),$$
and the parser outputs $\hat T=\arg\max_Ts(T)$ over all trees on the sentence.

:::

The span $(i,j)$ is represented by the encoder outputs at its two fenceposts: each word's output vector is split into a half used for spans that *begin* at the fencepost and a half for spans that *end* there, and the span vector is built from the differences of these halves at $j$ and $i$. A two-layer classifier maps the span vector to one score per label. The network is trained with a margin loss: the gold tree must score higher than any other tree by an amount that grows with the number of constituents they disagree on.

## Decoding

::: {#thm-span-dp .theorem name="Best tree by dynamic programming" uses="thm-cky"}

Let $s_{\text{best}}(i,j)$ be the highest total score of a tree on the span $(i,j)$. For one-word spans $s_{\text{best}}(k-1,k)=\max_ls(k-1,k,l)$, and for longer spans
$$s_{\text{best}}(i,j)=\max_ls(i,j,l)+\max_{i<m<j}\big[s_{\text{best}}(i,m)+s_{\text{best}}(m,j)\big].$$
Then $\max_Ts(T)=s_{\text{best}}(0,n)$, computed in $O(n^3+n^2|\mathcal L|)$ time for $|\mathcal L|$ labels, and the tree is recovered by back pointers, as in CKY.

:::

::: {.proof}

1. A tree on a span $(i,j)$ with $j-i\ge2$, binarised, consists of a root labelled $l$ and two subtrees on spans $(i,m)$ and $(m,j)$ for some split $m$, so its score is $s(i,j,l)+s(T_1)+s(T_2)$.

2. The three parts can be chosen independently: the label affects only the first term and the subtrees only their own terms. So the maximum is the maximum over $l$ of the first term plus the maximum over $m$ of the best sum of two independent best subtrees, which is the recursion.

3. Cost: $O(n^2)$ spans, each with $O(n)$ splits, plus $|\mathcal L|$ label evaluations per span. $\square$

:::

Compared with classical CKY (@thm-cky), the recursion has *no grammar*: any label may sit over any pair of neighbouring spans. The network has to learn from data which combinations are plausible. Choosing the best-scoring label of every span independently is a faster greedy alternative that usually, but not always, yields a tree.

::: {#fig-span-based-parsing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\k from 0] in {she,saw,the,dog} {
  \node[lab] (w\k) at (\k*1.6,0) {\w};
}
\foreach \k in {0,1,2,3,4} { \node[tick, text=muted] at (\k*1.6-0.8,-0.5) {\k}; }
\draw[hl] (-0.8,0.5) -- (-0.8+1.6,0.5); \node[tick] at (0,0.8) {NP};
\draw[hl] (-0.8+3.2,0.5) -- (-0.8+6.4,0.5); \node[tick] at (4.0-0.8,0.8) {NP};
\draw[hl] (-0.8+1.6,1.3) -- (-0.8+6.4,1.3); \node[tick] at (3.2-0.8+0.4,1.6) {VP};
\draw[hl] (-0.8,2.1) -- (-0.8+6.4,2.1); \node[tick] at (2.4,2.4) {S};
\end{tikzpicture}
\end{center}
```

A parse as a set of labelled spans $(0,1,\text{NP}),(2,4,\text{NP}),(1,4,\text{VP}),(0,4,\text{S})$; its score is the sum of the four span scores

:::

## Evaluating parsers

::: {#def-parseval .definition name="PARSEVAL" uses="def-precision-recall def-f-measure"}

A constituent of the hypothesis parse is *correct* if the reference (gold) parse contains a constituent with the same start, end and label. With $H$ the set of labelled constituents of the hypothesis and $R$ that of the reference (usually without the part-of-speech nodes),
$$\text{labelled precision}=\frac{|H\cap R|}{|H|},\qquad\text{labelled recall}=\frac{|H\cap R|}{|R|},$$
and $F_1$ is their harmonic mean (@def-f-measure). The *crossing-brackets* score counts hypothesis constituents whose span partly overlaps a reference constituent without being nested in it or containing it, for example $((A\ B)\ C)$ against $(A\ (B\ C))$. Scores are summed over the test sentences; the standard implementation is evalb.

:::

::: {#exm-parseval .example name="An attachment error"}

For "she saw the dog with the telescope" (7 words, fenceposts 0 to 7), the reference attaches the PP to the dog:
$R=\{S(0,7),NP(0,1),VP(1,7),NP(2,7),NP(2,4),PP(4,7),NP(5,7)\}$.
A parser that attaches it to the verb gives
$H=\{S(0,7),NP(0,1),VP(1,7),NP(2,4),PP(4,7),NP(5,7)\}$.
Six hypothesis constituents are correct, so precision $=6/6=1$, recall $=6/7$ and $F_1=12/13\approx0.92$. There are no crossing brackets: the missing constituent $NP(2,7)$ simply is not in $H$, and the other spans are nested inside it.

:::

The example shows a limitation: a wrong attachment, which changes the meaning, costs only one constituent. Scores around 95 $F_1$ on English newswire therefore still hide many sentences that are not entirely right.

## Heads

::: {#rmk-heads .remark name="Heads and lexicalised trees" uses="def-dependency-tree"}

Every phrase has a *head* word that determines its category: the noun in an NP, the verb in a VP. *Head-finding rules* (for example "the head of a VP is its leftmost verb") pick a head child for each rule of a treebank. Passing heads up the tree gives a *lexicalised* tree, in which each constituent is labelled by its category and head word, as in VP(saw). Making every non-head child depend on the head of its sibling head child turns a constituency tree into a dependency tree (@def-dependency-tree); this is how many dependency treebanks were made.

:::
