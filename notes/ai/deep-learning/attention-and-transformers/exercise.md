::: {#prob-causal-attention-code .problem .coding origin="adapted" source="res-ucb-cs188-projects-machinelearning" solution="withheld" packages="numpy"}
Implement self-attention with a causal mask (@def-self-attention) in NumPy as `causal_self_attention(X, WQ, WK, WV)`.

- `X` has shape `(n, d)`, one row per position; `WQ` and `WK` have shape `(d, dk)` and `WV` shape `(d, dv)`.
- Scale the scores by $1/\sqrt{d_k}$, mask every score of a position $j>i$ before the row-wise softmax, and return the output of shape `(n, dv)`.
- Compute the softmax stably: large scores must not give `nan` or `inf`.

```{.python .starter}
import numpy as np


def causal_self_attention(X, WQ, WK, WV):
    """softmax(mask(Q K^T / sqrt(dk))) V with a causal mask; shape (n, dv)."""
    ...
```

```{.python .tests}
import math
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(5, 4))
WQ, WK, WV = rng.normal(size=(4, 3)), rng.normal(size=(4, 3)), rng.normal(size=(4, 2))


def test_shape_and_first_row():
    out = causal_self_attention(X, WQ, WK, WV)
    assert out.shape == (5, 2)
    assert np.allclose(out[0], X[0] @ WV), "position 1 can attend only to itself"


def test_zero_queries_average_the_prefix():
    out = causal_self_attention(X, np.zeros((4, 3)), WK, WV)
    V = X @ WV
    for i in range(5):
        assert np.allclose(out[i], V[: i + 1].mean(axis=0))


def test_future_does_not_leak():
    out = causal_self_attention(X, WQ, WK, WV)
    Y = X.copy()
    Y[3:] = rng.normal(size=(2, 4))
    out2 = causal_self_attention(Y, WQ, WK, WV)
    assert np.allclose(out[:3], out2[:3]) and not np.allclose(out[3:], out2[3:])


def test_two_positions_by_hand():
    I = np.eye(2)
    out = causal_self_attention(I, I, I, I)
    # row 2: scores q2.k1 = 0 and q2.k2 = 1, each divided by sqrt(2)
    a = math.exp(1 / math.sqrt(2))
    assert np.allclose(out[1], [1 / (1 + a), a / (1 + a)])


def test_large_scores_are_stable():
    out = causal_self_attention(1000 * X, WQ, WK, WV)
    assert np.all(np.isfinite(out))
```
:::

::: {.problem #prob-cs231na-3-q1 origin="external" source="cs231na-3-q1"}
Several key design decisions were made in designing the scaled dot product attention we introduced above. Explain why the following choices were beneficial:
1. Using multiple attention heads as opposed to one.
2. Dividing by $\sqrt{d/h}$ before applying the softmax function. Recall that $d$ is the feature dimension and $h$ is the number of heads.
3. Adding a linear transformation to the output of the attention operation.

Only one or two sentences per choice is necessary, but be sure to be specific in addressing what would have happened without each given implementation detail, why such a situation would be suboptimal, and how the proposed implementation improves the situation.
:::

::: {.problem #prob-cs224na-3-q1 origin="external" source="cs224na-3-q1"}
Recall that attention can be viewed as an operation on a query vector $\mathbf{q}\in\mathbb{R}^d$, a set of value vectors $\{\mathbf{v}_1,\dots,\mathbf{v}_n\}$, $\mathbf{v}_i\in\mathbb{R}^d$, and a set of key vectors $\{\mathbf{k}_1,\dots,\mathbf{k}_n\}$, $\mathbf{k}_i\in\mathbb{R}^d$, specified as follows:
$$\mathbf{c}=\sum_{i=1}^n\mathbf{v}_i\alpha_i,\qquad\alpha_i=\frac{\exp(\mathbf{k}_i^\top\mathbf{q})}{\sum_{j=1}^n\exp(\mathbf{k}_j^\top\mathbf{q})},$$
with $\boldsymbol\alpha=\{\alpha_1,\dots,\alpha_n\}$ termed the "attention weights". Observe that the output $\mathbf{c}\in\mathbb{R}^d$ is an average over the value vectors weighted with respect to $\boldsymbol\alpha$.

(a) *Copying in attention.* One advantage of attention is that it's particularly easy to "copy" a value vector to the output $\mathbf{c}$. In this problem, we'll motivate why this is the case.

i. The distribution $\boldsymbol\alpha$ is typically relatively "diffuse"; the probability mass is spread out between many different $\alpha_i$. However, this is not always the case. Describe (in one sentence) under what conditions the categorical distribution $\boldsymbol\alpha$ puts almost all of its weight on some $\alpha_j$, where $j\in\{1,\dots,n\}$ (i.e. $\alpha_j\gg\sum_{i\ne j}\alpha_i$). What must be true about the query $\mathbf{q}$ and/or the keys $\{\mathbf{k}_1,\dots,\mathbf{k}_n\}$?

ii. Under the conditions you gave in (i), describe the output $\mathbf{c}$.

(b) *An average of two.* Instead of focusing on just one vector $\mathbf{v}_j$, a Transformer model might want to incorporate information from multiple source vectors. Consider the case where we instead want to incorporate information from two vectors $\mathbf{v}_a$ and $\mathbf{v}_b$, with corresponding key vectors $\mathbf{k}_a$ and $\mathbf{k}_b$. Assume that (1) all key vectors are orthogonal, so $\mathbf{k}_i^\top\mathbf{k}_j=0$ for all $i\ne j$; and (2) all key vectors have norm $1$. Find an expression for a query vector $\mathbf{q}$ such that $\mathbf{c}\approx\frac12(\mathbf{v}_a+\mathbf{v}_b)$, and justify your answer. (Recall what you learned in part (a). Hint: while the softmax function will never exactly average the two vectors, you can get close by using a large scalar multiple in the expression.)
:::

::: {.problem #prob-cs224na-3-q2 origin="external" source="cs224na-3-q2"}
Consider a set of key vectors $\{\mathbf{k}_1,\dots,\mathbf{k}_n\}$ that are randomly sampled, $\mathbf{k}_i\sim\mathcal{N}(\boldsymbol\mu_i,\Sigma_i)$, where the means $\boldsymbol\mu_i\in\mathbb{R}^d$ are known to you, but the covariances $\Sigma_i$ are unknown (unless specified otherwise in the question). Further, assume that the means $\boldsymbol\mu_i$ are all perpendicular; $\boldsymbol\mu_i^\top\boldsymbol\mu_j=0$ if $i\ne j$, and unit norm, $\lVert\boldsymbol\mu_i\rVert=1$. With attention as in the previous problem (output $\mathbf{c}=\sum_i\mathbf{v}_i\alpha_i$, weights $\alpha_i=\exp(\mathbf{k}_i^\top\mathbf{q})/\sum_j\exp(\mathbf{k}_j^\top\mathbf{q})$):

i. Assume that the covariance matrices are $\Sigma_i=\alpha I$, $\forall i\in\{1,2,\dots,n\}$, for vanishingly small $\alpha$. Design a query $\mathbf{q}$ in terms of the $\boldsymbol\mu_i$ such that as before, $\mathbf{c}\approx\frac12(\mathbf{v}_a+\mathbf{v}_b)$, and provide a brief argument as to why it works.

ii. Though single-headed attention is resistant to small perturbations in the keys, some types of larger perturbations may pose a bigger issue. In some cases, one key vector $\mathbf{k}_a$ may be larger or smaller in norm than the others, while still pointing in the same direction as $\boldsymbol\mu_a$. As an example, let us consider a covariance for item $a$ as $\Sigma_a=\alpha I+\frac12(\boldsymbol\mu_a\boldsymbol\mu_a^\top)$ for vanishingly small $\alpha$. This causes $\mathbf{k}_a$ to point in roughly the same direction as $\boldsymbol\mu_a$, but with large variances in magnitude. Further, let $\Sigma_i=\alpha I$ for all $i\ne a$. When you sample $\{\mathbf{k}_1,\dots,\mathbf{k}_n\}$ multiple times, and use the $\mathbf{q}$ vector that you defined in part i., what do you expect the vector $\mathbf{c}$ will look like qualitatively for different samples? Think about how it differs from part (i) and how $\mathbf{c}$'s variance would be affected.

*Note (these notes):* the shared setup of the source problem is restated in short form, and its figure is not reproduced: the key $\mathbf{k}_a$ points along $\boldsymbol\mu_a$ with a random length.
:::

::: {.problem #prob-cs224na-3-q3 origin="external" source="cs224na-3-q3"}
*Note (these notes):* the setup of the previous problem is restated in short form.

Consider a simple version of multi-headed attention which is identical to single-headed self-attention as above, except two query vectors ($\mathbf{q}_1$ and $\mathbf{q}_2$) are defined, which leads to a pair of vectors ($\mathbf{c}_1$ and $\mathbf{c}_2$), each the output of single-headed attention given its respective query vector. The final output of the multi-headed attention is their average, $\frac12(\mathbf{c}_1+\mathbf{c}_2)$. As in the previous problem, consider a set of key vectors $\{\mathbf{k}_1,\dots,\mathbf{k}_n\}$ that are randomly sampled, $\mathbf{k}_i\sim\mathcal{N}(\boldsymbol\mu_i,\Sigma_i)$, where the means $\boldsymbol\mu_i$ are known to you, but the covariances $\Sigma_i$ are unknown. Also as before, assume that the means $\boldsymbol\mu_i$ are mutually orthogonal; $\boldsymbol\mu_i^\top\boldsymbol\mu_j=0$ if $i\ne j$, and unit norm, $\lVert\boldsymbol\mu_i\rVert=1$.

(a) Assume that the covariance matrices are $\Sigma_i=\alpha I$, for vanishingly small $\alpha$. Design $\mathbf{q}_1$ and $\mathbf{q}_2$ in terms of $\boldsymbol\mu_i$ such that $\mathbf{c}$ is approximately equal to $\frac12(\mathbf{v}_a+\mathbf{v}_b)$. Note that $\mathbf{q}_1$ and $\mathbf{q}_2$ should have different expressions.

(b) Assume that the covariance matrices are $\Sigma_a=\alpha I+\frac12(\boldsymbol\mu_a\boldsymbol\mu_a^\top)$ for vanishingly small $\alpha$, and $\Sigma_i=\alpha I$ for all $i\ne a$. Take the query vectors $\mathbf{q}_1$ and $\mathbf{q}_2$ that you designed in part (a). What, qualitatively, do you expect the output $\mathbf{c}$ to look like across different samples of the key vectors? Explain briefly in terms of variance in $\mathbf{c}_1$ and $\mathbf{c}_2$. You can ignore cases in which $\mathbf{k}_a^\top\mathbf{q}_i<0$.

(c) Based on part (b), briefly summarize how multi-headed attention overcomes the drawbacks of single-headed attention that you identified in the previous problem.
:::
