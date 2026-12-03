---
title: "Constituents and Treebanks"
sources: [res-slp3-constituency-and-cfgs, res-slp3-treebanks]
requires: [ai/sequence-labeling/part-of-speech-tagging, cs/automata/context-free-grammars]
status: draft
---

<!-- Added 2026-12-03 from Jurafsky and Martin, Speech and Language Processing (3rd ed. draft, Aug 2026), sections 19.1-19.3, in our own wording; the sentences, the grammar fragment and the counting argument are our own. -->

A part-of-speech tag describes one word. Words group into larger units that behave as a whole: in "she saw the old dog", the words *the old dog* act as one block, and so does *saw the old dog*. These blocks are the *constituents* of the sentence, and the structure of nested constituents is its *syntax tree*.

::: {#def-constituent .definition name="Constituent, phrase structure"}

A *constituent* is a contiguous group of words that behaves as one unit; it is named by a *phrase category* such as NP (noun phrase), VP (verb phrase), PP (prepositional phrase) or S (sentence). A *phrase-structure tree* (constituency parse) of a sentence is a rooted ordered tree whose leaves are the words, whose pre-terminal nodes are the part-of-speech tags, and whose internal nodes are constituents labelled by phrase categories. A constituent is identified by its span $(i,j)$, the words $x_{i+1},\dots,x_j$ between *fenceposts* $i<j$, together with its label.

:::

Two practical tests for constituency are that a group of words can be *replaced by a single word* or pronoun of the same category (*the old dog* by *it*), and that it can be *moved* or *coordinated* as a unit ("she saw the old dog and the cat").

## Context-free grammars for English

Phrase-structure trees are the derivation trees of a context-free grammar (@def-cfg) whose variables are the phrase categories and whose terminals are words. Each rule says how a phrase is built from its parts.

::: {#exm-english-cfg .example name="A small English grammar"}

With the rules

- $\text{S}\to\text{NP}\ \text{VP}$, $\ \text{NP}\to\text{Det}\ \text{Nominal}$, $\ \text{NP}\to\text{Pronoun}$,
- $\text{Nominal}\to\text{Adj}\ \text{Nominal}\mid\text{Noun}$, $\ \text{NP}\to\text{NP}\ \text{PP}$,
- $\text{VP}\to\text{Verb}\ \text{NP}\mid\text{Verb}\ \text{NP}\ \text{PP}$, $\ \text{PP}\to\text{Prep}\ \text{NP}$,

and a lexicon $\text{Pronoun}\to\textit{she}$, $\text{Verb}\to\textit{saw}$, $\text{Det}\to\textit{the}$, $\text{Adj}\to\textit{old}$, $\text{Noun}\to\textit{dog}$, the sentence "she saw the old dog" has the tree
$$[_\text{S}\,[_\text{NP}\,[_\text{Pron}\ \textit{she}]]\ [_\text{VP}\,[_\text{Verb}\ \textit{saw}]\ [_\text{NP}\,[_\text{Det}\ \textit{the}]\ [_\text{Nom}\,[_\text{Adj}\ \textit{old}]\ [_\text{Nom}\,[_\text{Noun}\ \textit{dog}]]]]]].$$

Recursive rules ($\text{NP}\to\text{NP}\ \text{PP}$, $\text{PP}\to\text{Prep}\ \text{NP}$) let a finite grammar produce arbitrarily deep sentences.

:::

::: {#fig-constituency-and-treebanks-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[level distance=9mm, sibling distance=14mm, every node/.style={lab}]
\node {S}
  child { node {NP} child { node {Pron} child { node {\textit{she}} } } }
  child { node {VP}
    child { node {Verb} child { node {\textit{saw}} } }
    child { node {NP}
      child { node {Det} child { node {\textit{the}} } }
      child { node {Nom}
        child { node {Adj} child { node {\textit{old}} } }
        child { node {Nom} child { node {Noun} child { node {\textit{dog}} } } } } } };
\end{tikzpicture}
\end{center}
```

The phrase-structure tree of "she saw the old dog"

:::

## Treebanks

A *treebank* is a corpus in which every sentence has been annotated with its parse tree, usually by running a parser and hand-correcting the output. The best-known one is the Penn Treebank, with English, Chinese and Arabic parts. Trees are written as nested brackets, for example `(S (NP (PRP she)) (VP (VBD saw) (NP (DT the) (NN dog))))`.

::: {#def-treebank-grammar .definition name="Grammar read off a treebank"}

For every internal node of every tree in a treebank, record the rule *label of the node $\to$ labels of its children in order*. The set of all recorded rules is the *treebank grammar*; the rule counts $C(A\to\beta)$ are kept as well.

:::

::: {#prp-treebank-grammar-derives .proposition name="Treebank trees are derivations"}

Every tree of the treebank is a derivation tree of its treebank grammar.

:::

::: {.proof}

1. By construction every internal node of the tree, with its children, is an instance of a recorded rule.

2. The leaves are words and the pre-terminal rules $\text{POS}\to\text{word}$ are among the recorded rules, so the root's yield is the sentence. $\square$

:::

Treebank grammars are large because annotators keep the trees flat. A verb phrase with several adverbs and prepositional phrases yields a separate long rule for every pattern observed, and a single treebank can give tens of thousands of distinct rules. Such grammars are not in Chomsky normal form; to parse with them one first converts them (see @def-cky-recognition), and the conversion can be undone to give trees in the original annotation style.
