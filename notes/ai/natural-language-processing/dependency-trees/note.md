---
title: "Dependency Trees"
sources: [cs224na-2]
requires: [ai/machine-learning/text-representation]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 2 part 3 (dependency parsing), in our own wording; the example sentence is our own. -->

A *dependency parser* analyses the grammatical structure of a sentence by saying which words modify which. The structure is a set of arrows between words, not a bracketing into phrases as in a context-free grammar (@def-cfg).

::: {#def-dependency-tree .definition name="Dependency tree"}

Let a sentence have words $w_1,\dots,w_n$ and add an artificial word $w_0=\textsc{root}$. A *dependency tree* is a set of $n$ directed arcs $h\to d$ (*head* $h$, *dependent* $d$), one for each $d\in\{1,\dots,n\}$, such that every word $w_d$ has exactly one head, the arcs contain no cycle, and $\textsc{root}$ has no head. Equivalently it is a tree on $\{0,\dots,n\}$ with all arcs pointing away from $0$. An arc may carry a *label* naming the relation (subject, object, modifier).

:::

::: {#prp-dependency-tree-arcs .proposition name="A tree on n words has n arcs"}

A dependency tree on $n$ words has exactly $n$ arcs.

:::

::: {.proof}

1. Each of the $n$ words has exactly one head, and each arc has exactly one dependent, so the arcs correspond one-to-one to the words $w_1,\dots,w_n$.

2. $\textsc{root}$ has no head, so it contributes no arc.

:::

::: {#fig-dependency-trees-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {ROOT,the,cat,sat,on,the,mat} {\node[lab] (w\i) at (\i*1.5,0) {\w};}
\draw[map] (w3.north) to[bend left=50] (w2.north);
\draw[map] (w2.north) to[bend left=50] (w1.north);
\draw[map] (w3.north) to[bend left=55] (w6.north);
\draw[map] (w6.north) to[bend right=50] (w5.north);
\draw[map] (w6.north) to[bend right=50] (w4.north);
\draw[hl, ->] (w0.north) to[bend left=60] (w3.north);
\end{tikzpicture}
\end{center}
```

A dependency tree for "the cat sat on the mat": *sat* is the head of *cat* and of *mat*, and the other words depend on those

:::

::: {#def-projective-tree .definition name="Projective tree"}

A dependency tree is *projective* if, drawn with arcs above the sentence, no two arcs cross; equivalently, the words below any word (its descendants, itself included) form one contiguous block of the sentence.

:::

Most English sentences have projective trees; languages with freer word order, and some English constructions, need crossing arcs. The transition system of the next note produces exactly the projective trees.
