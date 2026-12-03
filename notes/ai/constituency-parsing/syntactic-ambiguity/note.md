---
title: "Syntactic Ambiguity"
sources: [res-slp3-syntactic-ambiguity]
requires: [ai/constituency-parsing/constituency-and-treebanks, math/combinatorics/foundations/catalan-interpretations]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), section 19.5, in our own wording; the examples and the counting statement are our own. -->

A context-free grammar for a natural language usually assigns several trees to one sentence (@def-ambiguous-grammar). A parser has to find them and a disambiguation method has to choose.

::: {#def-structural-ambiguity .definition name="Structural ambiguity"}

A sentence is *structurally ambiguous* under a grammar if it has more than one parse tree. The two common sources are *attachment* ambiguity (a phrase can be attached to more than one place in the tree) and *coordination* ambiguity (the scope of *and* can be read in more than one way).

:::

::: {#exm-pp-attachment .example name="Prepositional-phrase attachment"}

"She saw the dog with the telescope". If the PP *with the telescope* attaches to the verb phrase, she used a telescope to see; if it attaches to the noun phrase *the dog*, the dog has a telescope.

$$[_\text{VP}\ \text{saw}\ [_\text{NP}\ \text{the dog}]\ [_\text{PP}\ \text{with the telescope}]]\qquad\text{versus}\qquad[_\text{VP}\ \text{saw}\ [_\text{NP}\ [_\text{NP}\ \text{the dog}]\ [_\text{PP}\ \text{with the telescope}]]]$$

Both trees are valid under the grammar of @exm-english-cfg; only meaning (or statistics) separates them.

:::

::: {#fig-syntactic-ambiguity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[level distance=8mm, every node/.style={lab}]
\begin{scope}
\node {VP}
  child[sibling distance=10mm] { node {V} }
  child[sibling distance=14mm] { node {NP} }
  child[sibling distance=14mm] { node {PP} };
\end{scope}
\begin{scope}[xshift=6cm]
\node {VP}
  child[sibling distance=10mm] { node {V} }
  child[sibling distance=18mm] { node {NP}
    child[sibling distance=10mm] { node {NP} }
    child[sibling distance=10mm] { node {PP} } };
\end{scope}
\end{tikzpicture}
\end{center}
```

The PP attaches to the VP (left) or to the object NP (right)

:::

::: {#exm-coordination-ambiguity .example name="Coordination"}

"old men and women" is $[\text{old}\ [\text{men and women}]]$ (old men and old women) or $[[\text{old men}]\ \text{and women}]$ (only the men are old).

:::

Ambiguity compounds. A sentence ending in several prepositional phrases, or a long noun compound, can have thousands of parses.

::: {#prp-binary-bracketings .proposition name="Number of binary bracketings"}

A string of $n$ words has $C_{n-1}$ complete binary bracketings (binary trees with these words as leaves in order), where $C_m=\frac1{m+1}\binom{2m}{m}$ is the Catalan number. So the number of parses of a highly ambiguous sentence grows exponentially in $n$ (about $4^{n}$).

:::

::: {.proof}

1. A complete bracketing of $n$ words is a complete parenthesisation of a product of $n$ letters.

2. By @thm-catalan-families the number of complete parenthesisations of a product of $m+1$ letters is $C_m$. Take $m=n-1$. $\square$

:::

Not every grammar in practice reaches this bound, since real rules restrict which combinations are allowed, but the point stands: a parser must not enumerate trees one by one. The chart of @def-cky-recognition represents all of them in space $O(n^2)$, and choosing among them is the role of scoring models (@def-span-score). Ambiguity at the level of words, resolved by part-of-speech tagging (@def-tag-ambiguity), is a separate source of ambiguity that parsing inherits.
