
::: {.problem #prob-cs224na-2-q1 origin="external" source="cs224na-2-q1"}
Recall that the key insight behind word2vec is that "a word is known by the company it keeps". Concretely, consider a "center" word $c$ surrounded before and after by a context of a certain length. We term words in this contextual window "outside words" ($O$). For example, with context window length $2$, the center word $c$ is "banking", and the outside words are "turning", "into", "crises", and "as".

Skip-gram word2vec aims to learn the probability distribution $P(O\mid C)$. Specifically, given a specific word $o$ and a specific word $c$, we want to predict $P(O=o\mid C=c)$: the probability that word $o$ is an "outside" word for $c$ (i.e., that it falls within the contextual window of $c$). We model this probability by taking the softmax function over a series of vector dot-products:
$$P(O=o\mid C=c)=\frac{\exp(\mathbf{u}_o^\top\mathbf{v}_c)}{\sum_{w\in\mathrm{Vocab}}\exp(\mathbf{u}_w^\top\mathbf{v}_c)}.$$
For each word, we learn vectors $\mathbf{u}$ and $\mathbf{v}$, where $\mathbf{u}_o$ is the "outside" vector representing outside word $o$, and $\mathbf{v}_c$ is the "center" vector representing center word $c$. We store these parameters in two matrices, $U$ and $V$. The columns of $U$ are all the "outside" vectors $\mathbf{u}_w$; the columns of $V$ are all of the "center" vectors $\mathbf{v}_w$. Both $U$ and $V$ contain a vector for every $w\in\mathrm{Vocabulary}$. For a single pair of words $c$ and $o$, the loss is given by
$$J_{\text{naive-softmax}}(\mathbf{v}_c,o,U)=-\log P(O=o\mid C=c).$$
We can view this loss as the cross-entropy between the true distribution $\mathbf{y}$ and the predicted distribution $\hat{\mathbf{y}}$, for a particular center word $c$ and a particular outside word $o$. Here, both $\mathbf{y}$ and $\hat{\mathbf{y}}$ are vectors with length equal to the number of words in the vocabulary. Furthermore, the $k$th entry in these vectors indicates the conditional probability of the $k$th word being an "outside word" for the given $c$. The true empirical distribution $\mathbf{y}$ is a one-hot vector with a $1$ for the true outside word $o$, and $0$ everywhere else, for this particular example of center word $c$ and outside word $o$. The predicted distribution $\hat{\mathbf{y}}$ is the probability distribution $P(O\mid C=c)$ given by our model above. When computing derivatives, use the method reviewed during the lecture (i.e. no Taylor Series Approximations).

(a) Prove that the naive-softmax loss is the same as the cross-entropy loss between $\mathbf{y}$ and $\hat{\mathbf{y}}$, i.e. (note that $\mathbf{y}$ (true distribution), $\hat{\mathbf{y}}$ (predicted distribution) are vectors and $\hat y_o$ is a scalar)
$$-\sum_{w\in\mathrm{Vocab}}y_w\log(\hat y_w)=-\log(\hat y_o).$$
Your answer should be one line. You may describe your answer in words.

(b) i. Compute the partial derivative of $J_{\text{naive-softmax}}(\mathbf{v}_c,o,U)$ with respect to $\mathbf{v}_c$. Please write your answer in terms of $\mathbf{y}$, $\hat{\mathbf{y}}$, $U$, and show your work. The final answer for the partial derivative should follow the shape convention: the partial derivative of any function $f(\mathbf{x})$ with respect to $\mathbf{x}$ should have the same shape as $\mathbf{x}$. Please provide your answers for the partial derivative in vectorized form: you may not refer to specific elements of these terms in your final answer (such as $y_1,y_2,\dots$), nor to specific vectors such as $\mathbf{u}_0,\mathbf{u}_1$, etc.

ii. When is the gradient you computed equal to zero? Write a mathematical equation. Hint: you may wish to review and use some introductory linear algebra concepts.

iii. The gradient you found is the difference between the two terms. Provide an interpretation of how each of these terms improves the word vector when this gradient is subtracted from the word vector $\mathbf{v}_c$.

(c) In many downstream applications using word embeddings, $L_2$ normalized vectors (e.g. $\mathbf{u}/\lVert\mathbf{u}\rVert_2$ where $\lVert\mathbf{u}\rVert_2=\sqrt{\sum_iu_i^2}$) are used instead of their raw forms (e.g. $\mathbf{u}$). Let's consider a hypothetical downstream task of binary classification of phrases as being positive or negative, where you decide the sign based on the sum of individual embeddings of the words. When would $L_2$ normalization take away useful information for the downstream task? When would it not? Hint: Consider the case where $\mathbf{u}_x=\alpha\mathbf{u}_y$ for some words $x\ne y$ and some scalar $\alpha$. When $\alpha$ is positive, what will be the value of normalized $\mathbf{u}_x$ and normalized $\mathbf{u}_y$? How might $\mathbf{u}_x$ and $\mathbf{u}_y$ be related for such a normalization to affect or not affect the resulting classification?

(d) Write down the partial derivative of $J_{\text{naive-softmax}}(\mathbf{v}_c,o,U)$ with respect to $U$. Please break down your answer in terms of the column vectors $\partial J(\mathbf{v}_c,o,U)/\partial\mathbf{u}_1,\ \partial J(\mathbf{v}_c,o,U)/\partial\mathbf{u}_2,\ \dots,\ \partial J(\mathbf{v}_c,o,U)/\partial\mathbf{u}_{|\mathrm{Vocab}|}$ (do not further expand these terms). No derivations are necessary, just an answer in the form of a matrix.

(e) Compute the partial derivatives of $J_{\text{naive-softmax}}(\mathbf{v}_c,o,U)$ with respect to each of the "outside" word vectors, $\mathbf{u}_w$'s. There will be two cases: when $w=o$, the true "outside" word vector, and $w\ne o$, for all other words. Please write your answer in terms of $\mathbf{y}$, $\hat{\mathbf{y}}$, and $\mathbf{v}_c$. In this subpart, you may use specific elements within these terms as well (such as $y_1,y_2,\dots$). Note that $\mathbf{u}_w$ is a vector while $y_1,y_2,\dots$ are scalars.
:::

::: {#prob-skip-gram-code .problem .coding origin="adapted" source="res-stanford-cs224n-assignments-ps2" packages="numpy"}
Write `naive_softmax_loss_and_grads(vc, o, U)` for the skip-gram model of @def-skip-gram. `vc` is the centre vector, shape `(d,)`; `U` has shape `(d, V)` with the outside vectors as columns; `o` is the column index of the true outside word. Return `(loss, grad_vc, grad_U)`: the loss $-\log P(O=o\mid C=c)$, its gradient with respect to `vc` (shape `(d,)`) and with respect to `U` (shape `(d, V)`), using @thm-skip-gram-gradients. Compute the softmax stably: shift the scores by their maximum.

```{.python .starter}
import numpy as np


def naive_softmax_loss_and_grads(vc, o, U):
    """Return (loss, grad_vc, grad_U) of the naive-softmax loss."""
    ...
```

```{.python .tests}
import numpy as np


def test_worked_example():
    U = np.array([[1.0, 0.0, 1.0], [0.0, 1.0, 1.0]])
    vc = np.array([0.5, -0.5])
    loss, gv, gU = naive_softmax_loss_and_grads(vc, 2, U)
    assert abs(loss - 1.18027) < 1e-4
    assert np.allclose(gv, [-0.18632, -0.50648], atol=1e-4)
    assert gU.shape == (2, 3)
    assert np.allclose(gU[:, 2], -0.69280 * vc, atol=1e-4)


def test_finite_differences():
    rng = np.random.default_rng(0)
    U = rng.normal(size=(3, 5))
    vc = rng.normal(size=3)
    _, gv, gU = naive_softmax_loss_and_grads(vc, 1, U)
    eps = 1e-6
    for k in range(3):
        e = np.zeros(3)
        e[k] = eps
        num = (naive_softmax_loss_and_grads(vc + e, 1, U)[0] - naive_softmax_loss_and_grads(vc - e, 1, U)[0]) / (2 * eps)
        assert abs(num - gv[k]) < 1e-5
    U2 = U.copy()
    U2[2, 4] += eps
    U3 = U.copy()
    U3[2, 4] -= eps
    num = (naive_softmax_loss_and_grads(vc, 1, U2)[0] - naive_softmax_loss_and_grads(vc, 1, U3)[0]) / (2 * eps)
    assert abs(num - gU[2, 4]) < 1e-5


def test_large_scores_are_stable():
    U = np.array([[1000.0, 0.0], [0.0, 1000.0]])
    loss, gv, gU = naive_softmax_loss_and_grads(np.array([1.0, 0.0]), 0, U)
    assert np.isfinite(loss) and np.all(np.isfinite(gv)) and np.all(np.isfinite(gU))
```
:::
