---
title: "Transition-Based Dependency Parsing"
sources: [cs224na-2]
requires: [ai/natural-language-processing/dependency-trees, ai/natural-language-processing/window-classification]
status: draft
---

<!-- Added 2026-11-29 from Stanford CS224N (Winter 2026), Assignment 2 part 3 (neural transition-based dependency parsing, after Chen and Manning, 2014), in our own wording; the worked parse and the step count are our own. -->
<!-- Added 2026-12-25 (learning path, AI stage 5): preconditions of the transitions, the oracle, legal prediction and the empty feature slot, in our own wording; the transitions and the minibatch loop agree with Assignment 2 part 3. -->

A *transition-based* parser builds the tree one decision at a time, choosing from a short list of moves that update a partial parse. It can then be driven by any classifier.

::: {#def-arc-standard .definition name="Arc-standard transition system"}

A *configuration* has a *stack* of words, a *buffer* of words not yet read, and a set of arcs built so far. It starts with stack $[\textsc{root}]$, the sentence in the buffer and no arcs; it is *final* when the buffer is empty and the stack is $[\textsc{root}]$. Three transitions are available:

- SHIFT: move the first word of the buffer onto the stack.
- LEFT-ARC: add the arc (top of stack) $\to$ (second item) and remove the second item.
- RIGHT-ARC: add the arc (second item) $\to$ (top of stack) and remove the top item.

A transition is *legal* only in these cases:

- SHIFT: the buffer is not empty.
- LEFT-ARC: the stack has a second item, and it is not $\textsc{root}$ ($\textsc{root}$ gets no head).
- RIGHT-ARC: the stack has a second item (which may be $\textsc{root}$).

So $\textsc{root}$ may take several dependents, as in @def-dependency-tree; the assignment puts no further restriction on RIGHT-ARC. A word leaves the stack as soon as it has received its head, so all of its own dependents must have been attached before that.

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

In every configuration that is not final some transition is legal (SHIFT if the buffer is not empty, otherwise RIGHT-ARC), so a parser that takes only legal transitions always finishes, after $2n$ steps. Every complete sequence builds a projective tree (@def-projective-tree), and every projective tree is built by some sequence; we quote this without proof.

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

The training pairs (configuration, transition) come from trees annotated by people, the *gold* trees. A rule called the *oracle* turns a gold tree into a transition sequence.

::: {#def-static-oracle .definition name="Oracle for a gold tree"}

In each configuration let $s_1$ be the top of the stack and $s_2$ the second item, and let $h(w)$ be the gold head of $w$.

```{=latex}
\begin{algorithm}
\caption{Oracle transitions for a gold tree}
\begin{algorithmic}
\INPUT sentence of $n$ words, gold heads $h(1),\dots,h(n)$
\OUTPUT training pairs (configuration, transition)
\STATE start from the initial configuration
\WHILE{the configuration is not final}
    \IF{$s_2$ exists, $s_2\ne$ ROOT and $h(s_2)=s_1$}
        \STATE $t\gets$ LEFT-ARC
    \ELSIF{$s_2$ exists, $h(s_1)=s_2$ and every gold dependent of $s_1$ is attached}
        \STATE $t\gets$ RIGHT-ARC
    \ELSIF{the buffer is not empty}
        \STATE $t\gets$ SHIFT
    \ELSE
        \STATE stop: the gold tree is not projective
    \ENDIF
    \STATE record (configuration, $t$); apply $t$
\ENDWHILE
\end{algorithmic}
\end{algorithm}
```

:::

RIGHT-ARC has to wait for the dependents of $s_1$ because it removes $s_1$, and a removed word can get no more arcs. In @exm-arc-standard-1, after the fourth transition the stack is [ROOT, sat] and $h(\text{sat})=\textsc{root}$, but *mat* still depends on *sat*, so the oracle shifts. LEFT-ARC needs no such test: in a projective tree $s_2$ has no dependent left in the buffer, because $s_1$ lies between them and is not below $s_2$. A count of the unattached dependents of each word makes the test cost $O(1)$.

::: {#def-neural-parser .definition name="Neural transition classifier"}

A classifier chooses the next transition. From a configuration it extracts a fixed list of $m$ tokens (for example the top words of the stack and the buffer and some already attached dependents of the stack words; in the assignment the code for this list is given). A slot with nothing to fill it, such as the dependent of a word that has none, holds a special NULL token with its own embedding. With the vocabulary indices $w_1,\dots,w_m$ and $\mathbf{x}=[E_{w_1};\dots;E_{w_m}]\in\mathbb{R}^{dm}$, it computes
$$
\mathbf{h}=\operatorname{ReLU}(\mathbf{x}W+\mathbf{b}_1),\qquad \mathbf{l}=\mathbf{h}U+\mathbf{b}_2,\qquad \hat{\mathbf{y}}=\operatorname{softmax}(\mathbf{l})
$$
over the three transitions. It is trained with cross entropy, averaged over a batch, against the oracle's transition (@def-static-oracle). To parse, take the *legal* transition with the largest logit. This is the window classifier of @def-window-classifier, with a configuration in place of a text window.

:::

To parse many sentences at once, the classifier is applied to a batch of unfinished parses in one matrix operation.

::: {#def-minibatch-parsing .definition name="Minibatch parsing"}

```{=latex}
\begin{algorithm}
\caption{Minibatch dependency parsing}
\begin{algorithmic}
\INPUT sentences, a transition classifier, batch size $B$
\OUTPUT the arcs of each sentence
\STATE $\mathrm{all}\gets$ a list with the initial configuration of every sentence
\STATE $\mathrm{unfinished}\gets$ a shallow copy of $\mathrm{all}$
\WHILE{$\mathrm{unfinished}$ is not empty}
    \STATE $\mathrm{batch}\gets$ the first $B$ configurations of $\mathrm{unfinished}$
    \STATE predict the best legal transition of each, in one classifier call
    \STATE apply each predicted transition to its configuration
    \STATE remove the finished configurations from $\mathrm{unfinished}$
\ENDWHILE
\RETURN the arcs of every configuration in $\mathrm{all}$
\end{algorithmic}
\end{algorithm}
```

A *shallow* copy is a new list of the same configuration objects: removing one from $\mathrm{unfinished}$ leaves it in $\mathrm{all}$, with the arcs built so far. The classifier is a matrix computation, so a batch of $B$ configurations costs little more than one. The loop ends because every transition is legal, so by @thm-parse-steps each sentence finishes after $2n$ of its own steps.

:::

::: {#def-uas .definition name="Unlabeled attachment score"}

The *unlabeled attachment score* (UAS) of predicted trees is the fraction of words whose predicted head equals the gold head, ignoring labels: $\mathrm{UAS}=\#\text{correct heads}/\#\text{words}$.

:::

The parser is greedy: a wrong early transition cannot be undone, and later decisions see a wrong configuration, one that the oracle's sequences never showed the classifier in training. Typical errors are attaching a prepositional phrase to the wrong verb or noun, a coordination to the wrong conjunct, and modifiers to the wrong head across a long span.
