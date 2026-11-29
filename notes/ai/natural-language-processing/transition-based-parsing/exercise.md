
::: {.problem #prob-cs224na-2-q6 origin="external" source="cs224na-2-q6"}
A dependency parser analyzes the grammatical structure of a sentence, establishing relationships between *head* words, and words which modify those heads. Your implementation will be a *transition-based* parser, which incrementally builds up a parse one step at a time. At every step it maintains a *partial parse*, which is represented as follows:

- A *stack* of words that are currently being processed.
- A *buffer* of words yet to be processed.
- A list of *dependencies* predicted by the parser.

Initially, the stack only contains ROOT, the dependencies list is empty, and the buffer contains all words of the sentence in order. At each step, the parser applies a *transition* to the partial parse until its buffer is empty and the stack size is $1$. The following transitions can be applied:

- SHIFT: removes the first word from the buffer and pushes it onto the stack.
- LEFT-ARC: marks the second (second most recently added) item on the stack as a dependent of the first item and removes the second item from the stack, adding a $\textit{first word}\to\textit{second word}$ dependency to the dependency list.
- RIGHT-ARC: marks the first (most recently added) item on the stack as a dependent of the second item and removes the first item from the stack, adding a $\textit{second word}\to\textit{first word}$ dependency to the dependency list.

On each step, your parser will decide among the three transitions using a neural network classifier.

Go through the sequence of transitions needed for parsing the sentence "*I presented my findings at the NLP conference*". The dependency tree for the sentence is shown in @fig-transition-based-parsing-2. At each step, give the configuration of the stack and buffer, as well as what transition was applied this step and what new dependency was added (if any). The first three steps are provided below as an example.

| Stack | Buffer | New dependency | Transition |
|---|---|---|---|
| [ROOT] | [I, presented, my, findings, at, the, NLP, conference] | | Initial Configuration |
| [ROOT, I] | [presented, my, findings, at, the, NLP, conference] | | SHIFT |
| [ROOT, I, presented] | [my, findings, at, the, NLP, conference] | | SHIFT |
| [ROOT, presented] | [my, findings, at, the, NLP, conference] | presented→I | LEFT-ARC |

::: {#fig-transition-based-parsing-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \w [count=\i from 0] in {ROOT,I,presented,my,findings,at,the,NLP,conference} {\node[lab] (w\i) at (\i*1.45,0) {\w};}
\draw[hl, ->] (w0.north) to[bend left=60] (w2.north);
\draw[map] (w2.north) to[bend right=50] node[edge label, pos=0.5] {nsubj} (w1.north);
\draw[map] (w2.north) to[bend left=50] node[edge label, pos=0.5] {obj} (w4.north);
\draw[map] (w4.north) to[bend right=50] node[edge label, pos=0.5] {nmod:poss} (w3.north);
\draw[map] (w2.north) to[bend left=60] node[edge label, pos=0.5] {obl} (w8.north);
\draw[map] (w8.north) to[bend right=50] node[edge label, pos=0.5] {case} (w5.north);
\draw[map] (w8.north) to[bend right=40] node[edge label, pos=0.5] {det} (w6.north);
\draw[map] (w8.north) to[bend right=30] node[edge label, pos=0.5] {compound} (w7.north);
\end{tikzpicture}
\end{center}
```

The dependency tree of the sentence in the problem (redrawn)

:::
:::

::: {.problem #prob-cs224na-2-q7 origin="external" source="cs224na-2-q7"}
A sentence containing $n$ words will be parsed in how many steps (in terms of $n$)? Briefly explain in 1–2 sentences why.
:::

::: {.problem #prob-cs224na-2-q8 origin="external" source="cs224na-2-q8"}
We are going to train a neural network to predict, given the state of the stack, buffer, and dependencies, which transition should be applied next. First, the model extracts a feature vector representing the current state. This feature vector consists of a list of tokens (e.g., the last word in the stack, first word in the buffer, dependent of the second-to-last word in the stack if there is one, etc.). They can be represented as a list of integers $\mathbf{w}=[w_1,w_2,\dots,w_m]$ where $m$ is the number of features and each $0\le w_i<|V|$ is the index of a token in the vocabulary ($|V|$ is the vocabulary size). Then our network looks up an embedding for each word and concatenates them into a single input vector:
$$\mathbf{x}=[E_{w_1},\dots,E_{w_m}]\in\mathbb{R}^{dm},$$
where $E\in\mathbb{R}^{|V|\times d}$ is an embedding matrix with each row $E_w$ as the vector for a particular word $w$ with dimension $d$. We then compute our prediction as:
$$\mathbf{h}=\mathrm{ReLU}(\mathbf{x}W+\mathbf{b}_1),\qquad\mathbf{l}=\mathbf{h}U+\mathbf{b}_2,\qquad\hat{\mathbf{y}}=\mathrm{softmax}(\mathbf{l}),$$
where $\mathbf{h}$ is referred to as the hidden layer, $\mathbf{l}$ is referred to as the logits, $\hat{\mathbf{y}}$ is referred to as the predictions, and $\mathrm{ReLU}(z)=\max(z,0)$. We will train the model to minimize cross-entropy loss:
$$J(\theta)=\mathrm{CE}(\mathbf{y},\hat{\mathbf{y}})=-\sum_{j=1}^{3}y_j\log\hat y_j,$$
where $y_j$ denotes the $j$th element of $\mathbf{y}$. To compute the loss for the training set, we average this $J(\theta)$ across all training examples.

i. Compute the derivative of $\mathbf{h}=\mathrm{ReLU}(\mathbf{x}W+\mathbf{b}_1)$ with respect to $\mathbf{x}$. For simplicity, you only need to show the derivative $\partial h_i/\partial x_j$ for some index $i$ and $j$. You may ignore the case where the derivative is not defined at $0$.

ii. Recall that we computed the partial derivative of $J_{\text{naive-softmax}}(\mathbf{v}_c,o,U)$. Likewise, please compute the partial derivative of $J(\theta)$ with respect to the $i$th entry of $\mathbf{l}$, which is denoted as $l_i$. Specifically, compute $\partial\mathrm{CE}(\mathbf{y},\hat{\mathbf{y}})/\partial l_i$, assuming that $\mathbf{l}\in\mathbb{R}^3$, $\hat{\mathbf{y}}\in\mathbb{R}^3$, $\mathbf{y}\in\mathbb{R}^3$, and the true label is $c$ (i.e., $y_j=1$ if $j=c$). Hint: use the chain rule $\partial J/\partial\mathbf{l}=\partial J/\partial\hat{\mathbf{y}}\cdot\partial\hat{\mathbf{y}}/\partial\mathbf{l}$.
:::

::: {#prob-parse-step-code .problem .coding origin="adapted" source="res-stanford-cs224n-assignments-ps2" packages="numpy"}
Implement the arc-standard transitions of @def-arc-standard as a class `PartialParse`. `PartialParse(sentence)` takes a list of words and starts with `stack == ["ROOT"]`, `buffer == list(sentence)` and `arcs == []`. Its method `step(transition)`, with `transition` equal to `"S"` (SHIFT), `"LA"` (LEFT-ARC) or `"RA"` (RIGHT-ARC), changes the configuration as defined there; each new arc is appended to `arcs` as a pair `(head, dependent)`. Method `is_final()` is true when the buffer is empty and the stack is `["ROOT"]`. Words in the sentence are distinct.

```{.python .starter}
class PartialParse:
    def __init__(self, sentence):
        ...

    def step(self, transition):
        ...

    def is_final(self):
        ...
```

```{.python .tests}
def run(sentence, transitions):
    p = PartialParse(sentence)
    for t in transitions:
        p.step(t)
    return p


def test_initial():
    p = PartialParse(["a", "b"])
    assert p.stack == ["ROOT"] and p.buffer == ["a", "b"] and p.arcs == []
    assert not p.is_final()


def test_the_cat_sat_on_the_mat():
    s = ["the1", "cat2", "sat3", "on4", "the5", "mat6"]
    p = run(s, "S S LA S LA S S S LA LA RA RA".split())
    assert p.is_final()
    assert p.arcs == [("cat2", "the1"), ("sat3", "cat2"), ("mat6", "the5"), ("mat6", "on4"), ("sat3", "mat6"), ("ROOT", "sat3")]


def test_stack_after_left_arc():
    p = run(["x", "y", "z"], ["S", "S", "LA"])
    assert p.stack == ["ROOT", "y"] and p.buffer == ["z"] and p.arcs == [("y", "x")]


def test_right_arc_removes_top():
    p = run(["x", "y"], ["S", "S", "RA"])
    assert p.stack == ["ROOT", "x"] and p.arcs == [("x", "y")]
```
:::
