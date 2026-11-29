---
title: "Transition-Based Dependency Parsing"
sources: [cs224na-2]
requires: [ai/natural-language-processing/dependency-trees, ai/natural-language-processing/window-classification]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 2 part 3 (neural transition-based dependency parsing, after Chen and Manning, 2014), in our own wording; the worked parse and the step count are our own. -->

A *transition-based* parser builds the tree one decision at a time, choosing from a short list of moves that update a partial parse. It can then be driven by any classifier.

::: {#def-arc-standard .definition name="Arc-standard transition system"}

A *configuration* has a *stack* of words, a *buffer* of words not yet read, and a set of arcs built so far. It starts with stack $[\textsc{root}]$, the sentence in the buffer and no arcs; it is *final* when the buffer is empty and the stack is $[\textsc{root}]$. Three transitions are available:

- SHIFT: move the first word of the buffer onto the stack.
- LEFT-ARC: add the arc (top of stack) $\to$ (second item) and remove the second item.
- RIGHT-ARC: add the arc (second item) $\to$ (top of stack) and remove the top item.

LEFT-ARC and RIGHT-ARC need at least two items on the stack. A word leaves the stack as soon as it has received its head, so all of its own dependents must have been attached before that; this is what makes the resulting trees projective.

:::

::: {#exm-arc-standard-1 .example name="Parsing a six-word sentence"}

The sentence "the cat sat on the mat" (@fig-dependency-trees-1) is parsed by twelve transitions (words are numbered by position):

| Transition | Stack | Buffer | New arc |
|---|---|---|---|
| | [ROOT] | [the1, cat2, sat3, on4, the5, mat6] | |
| SHIFT | [ROOT, the1] | [cat2, sat3, on4, the5, mat6] | |
| SHIFT | [ROOT, the1, cat2] | [sat3, on4, the5, mat6] | |
| LEFT-ARC | [ROOT, cat2] | [sat3, on4, the5, mat6] | cat2→the1 |
| SHIFT | [ROOT, cat2, sat3] | [on4, the5, mat6] | |
| LEFT-ARC | [ROOT, sat3] | [on4, the5, mat6] | sat3→cat2 |
| SHIFT | [ROOT, sat3, on4] | [the5, mat6] | |
| SHIFT | [ROOT, sat3, on4, the5] | [mat6] | |
| SHIFT | [ROOT, sat3, on4, the5, mat6] | [] | |
| LEFT-ARC | [ROOT, sat3, on4, mat6] | [] | mat6→the5 |
| LEFT-ARC | [ROOT, sat3, mat6] | [] | mat6→on4 |
| RIGHT-ARC | [ROOT, sat3] | [] | sat3→mat6 |
| RIGHT-ARC | [ROOT] | [] | ROOT→sat3 |

:::

::: {#thm-parse-steps .theorem name="A parse takes exactly 2n steps"}

Every sequence of transitions from the initial to a final configuration for a sentence of $n$ words has exactly $n$ SHIFTs and $n$ arc transitions, so $2n$ steps.

:::

::: {.proof}

1. Each word enters the stack by one SHIFT and the buffer ends empty, so there are exactly $n$ SHIFTs.

2. Each arc transition removes one item from the stack and nothing else removes items. The stack goes from $1$ item ($\textsc{root}$) to $1$ item, and the $n$ SHIFTs added $n$ items, so exactly $n$ items were removed: $n$ arc transitions.

3. In total $n+n=2n$ steps. (In @exm-arc-standard-1, $n=6$ and there are twelve rows after the initial one.)

:::

The $n$ arcs form a dependency tree, and a tree is obtained exactly when it is projective (@def-projective-tree); that characterisation is quoted here as background and not proved.

::: {#fig-transition-based-parsing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab] at (-1.2,1.4) {stack};
\foreach \w [count=\i from 0] in {ROOT,sat,on,mat} {\node[box] at (\i*1.5,1.4) {\w};}
\node[lab] at (-1.2,0) {buffer};
\node[lab] at (1.5,0) {(empty)};
\draw[hl] (3.7,1.0) rectangle (5.0,1.8);
\node[tick, below] at (4.35,1.0) {top};
\node[lab] at (7.3,1.4) {next: LEFT-ARC};
\end{tikzpicture}
\end{center}
```

The configuration after the ninth transition of @exm-arc-standard-1: the stack holds ROOT, sat, on, mat (top at the right), the buffer is empty, and the next transition is LEFT-ARC (mat$\to$on)

:::

::: {#def-neural-parser .definition name="Neural transition classifier"}

A classifier chooses the next transition. From a configuration it extracts $m$ tokens (for example the top words of the stack and the buffer and their already attached dependents), which are vocabulary indices $w_1,\dots,w_m$, and concatenates their embeddings into $\mathbf{x}=[E_{w_1};\dots;E_{w_m}]\in\mathbb{R}^{dm}$. It computes
$$
\mathbf{h}=\operatorname{ReLU}(\mathbf{x}W+\mathbf{b}_1),\qquad \mathbf{l}=\mathbf{h}U+\mathbf{b}_2,\qquad \hat{\mathbf{y}}=\operatorname{softmax}(\mathbf{l})
$$
over the three transitions, and is trained with cross entropy against the transition given by a gold tree. This is the window classifier of @def-window-classifier, with a configuration in place of a text window.

:::

To parse many sentences at once, the classifier is applied to a batch of unfinished parses in one matrix operation.

::: {#def-minibatch-parsing .definition name="Minibatch parsing"}

```{=latex}
\begin{algorithm}
\caption{Minibatch dependency parsing}
\begin{algorithmic}
\INPUT sentences, a transition classifier, batch size $B$
\OUTPUT the arcs of each sentence
\STATE create an initial configuration for every sentence; $\mathrm{unfinished}\gets$ a copy of the list of configurations
\WHILE{$\mathrm{unfinished}$ is not empty}
    \STATE $\mathrm{batch}\gets$ the first $B$ configurations of $\mathrm{unfinished}$
    \STATE predict a transition for every configuration in $\mathrm{batch}$ with one classifier call
    \STATE apply each predicted transition to its configuration
    \STATE remove the finished configurations from $\mathrm{unfinished}$
\ENDWHILE
\RETURN the arcs of every configuration
\end{algorithmic}
\end{algorithm}
```

The classifier is a matrix computation, so a batch of $B$ configurations costs little more than one; the loop ends because by @thm-parse-steps each sentence finishes after $2n$ of its own steps.

:::

::: {#def-uas .definition name="Unlabeled attachment score"}

The *unlabeled attachment score* (UAS) of predicted trees is the fraction of words whose predicted head equals the gold head, ignoring labels: $\mathrm{UAS}=\#\text{correct heads}/\#\text{words}$.

:::

::: {#rmk-transition-based-parsing-1 .remark name="Errors compound"}

The parser is greedy: a wrong early transition cannot be undone, and later decisions see a wrong configuration. Typical errors are attaching a prepositional phrase to the wrong verb or noun, a coordination to the wrong conjunct, and modifiers to the wrong head across a long span.

:::
