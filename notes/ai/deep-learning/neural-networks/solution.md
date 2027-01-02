<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs221hw-2-q2" status="draft"}
**(a)** Average of $\text{so}=[0.1,0]$ and $\text{angry}=[-0.6,-0.8]$:
$$\mathbf x=\tfrac12\big([0.1,0]+[-0.6,-0.8]\big)=[-0.25,\,-0.4].$$
Benefit: every tweet, whatever its length, becomes a dense vector of the same small dimension, and similar words give similar tweet vectors. Limitation: averaging ignores word order and dilutes strong words, so "not happy" and "happy not", or a long tweet with one key word, are hard to tell apart.

**(b)**

| Node/Variable | Formula/Computation | Value |
|---|---|---|
| $x$ | NA | $[-0.250,\,-0.400]$ |
| $\mathbf h$ | $\text{ReLU}(\mathbf W^{(1)}\mathbf x+\mathbf b^{(1)})=\text{ReLU}([-0.25-0.2+0.1,\ 0.125-0.4-0.2])=\text{ReLU}([-0.350,-0.475])$ | $[0.000,\,0.000]$ |
| $z$ | $\mathbf W^{(2)}\mathbf h+b^{(2)}=0+0.3$ | $0.300$ |
| $\hat y$ | $\sigma(0.3)=1/(1+e^{-0.3})$ | $0.574$ |

Both hidden pre-activations are negative, so both ReLUs output $0$ and the prediction is fixed by the output bias alone.

**(c)** With $y_{\text{true}}=0$ the loss is $L=-\log(1-\hat y)=-\log 0.426\approx 0.854$.

| Gradient | Formula (Chain Rule) | Value |
|---|---|---|
| $\frac{\partial L}{\partial \hat y}$ | $\frac{1}{1-\hat y}$ (for $y_{\text{true}}=0$) | $2.350$ |
| $\frac{\partial L}{\partial z}$ | $\frac{\partial L}{\partial \hat y}\cdot\hat y(1-\hat y)=\hat y-y_{\text{true}}$ | $0.574$ |
| $\frac{\partial L}{\partial \mathbf h}$ | $\frac{\partial L}{\partial z}\,\mathbf W^{(2)\top}$ | $[0.460,\,-0.345]$ |
| $\frac{\partial L}{\partial \mathbf W^{(2)}}$ | $\frac{\partial L}{\partial z}\,\mathbf h^\top$ | $[0.000,\,0.000]$ |
| $\frac{\partial L}{\partial b^{(2)}}$ | $\frac{\partial L}{\partial z}$ | $0.574$ |
| $\frac{\partial L}{\partial \mathbf W^{(1)}}$ | $\big(\frac{\partial L}{\partial \mathbf h}\odot\mathbb 1[\mathbf W^{(1)}\mathbf x+\mathbf b^{(1)}>0]\big)\mathbf x^\top$ | all entries $0.000$ |
| $\frac{\partial L}{\partial \mathbf b^{(1)}}$ | $\frac{\partial L}{\partial \mathbf h}\odot\mathbb 1[\mathbf W^{(1)}\mathbf x+\mathbf b^{(1)}>0]$ | $[0.000,\,0.000]$ |

Because both ReLUs are inactive, their derivative is $0$, so no gradient reaches the first layer, and $\mathbf W^{(2)}$ gets none because $\mathbf h=\mathbf 0$. On this example only $b^{(2)}$ learns.

**(d)** Positive words (amazing $[0.8,0.6]$, love $[0.9,0.4]$) sit together in the first quadrant, negative words (scared, hate, angry) together in the third, and neutral words (this, about, of) at or near the origin. So direction encodes polarity and distance from the origin roughly encodes strength: similar meanings get nearby vectors. Bag-of-words gives every word its own orthogonal axis, so "love" is as far from "amazing" as from "hate"; embeddings share statistical strength between related words and generalise to words the classifier saw rarely.
:::

::: {.solution for="prob-mlp-average-embedding-code" status="draft"}
```{.python}
import numpy as np


def mlp_probs(texts, emb, W1, b1, W2, b2):
    """Class probabilities of an MLP on the average word embedding of each text."""
    d = W1.shape[1]
    X = np.zeros((len(texts), d))
    for i, text in enumerate(texts):
        vecs = [emb[t] for t in text.lower().split() if t in emb]
        if vecs:
            X[i] = np.mean(vecs, axis=0)
    H = np.maximum(X @ W1.T + b1, 0)           # hidden units, one row per text
    Z = H @ W2.T + b2                          # logits
    E = np.exp(Z - Z.max(axis=1, keepdims=True))
    return E / E.sum(axis=1, keepdims=True)
```

1. Averaging the embeddings turns a text of any length into one vector of shape `(d,)`; it is the bag-of-words vector of the text multiplied by the matrix whose rows are the embeddings.
2. With one text per row of `X`, the layer $W_1\mathbf x+\mathbf b_1$ for all texts at once is `X @ W1.T + b1`; `np.maximum(·, 0)` is the ReLU.
3. The softmax subtracts the row maximum before exponentiating, so large logits do not overflow.
:::

::: {.solution for="prob-mit18065ps-26-q4" status="draft"}
Overlay the pieces of $F_1$ and $F_2$: each region of this common subdivision is a polygon on which both functions are linear. Continuity is preserved by sums, maxima and compositions of continuous functions.

1. S: on each common region $F_1+F_2$ is a sum of two linear functions, hence linear.

2. M: on each common region, the set where $F_1\ge F_2$ is cut off by the straight line $F_1=F_2$, so the region splits into at most two polygons, on each of which $\max(F_1,F_2)$ equals one linear function.

3. C: $F_1$ has finitely many breakpoints. On an interval where $F_1$ is linear and nonconstant, $F_1(x)$ passes each breakpoint of $F_2$ at most once, so the interval splits into finitely many pieces on which $F_2\circ F_1$ is linear composed with linear; where $F_1$ is constant, so is the composition. Hence finitely many linear pieces.

These three facts are why a ReLU network (sums, $\max(0,\cdot)$, compositions) computes a CPL function.
:::

::: {.solution for="prob-mit18065ps-33-q5" status="draft"}
1. Hidden layers: the weight matrices are $6\times4$, $6\times6$, $6\times6$: $24+36+36=96$ weights, and $6+6+6=18$ biases.

2. With one output neuron at the end (a $1\times6$ weight matrix and one bias), the totals are $102$ weights and $19$ biases.

3. Each hidden neuron applies one ReLU: $3\times6=18$ activation functions before the final output.
:::

::: {.solution for="prob-cs231na-1-q8" status="draft"}
**Answer:** sigmoid and ReLU.

1. *Sigmoid.* $\sigma'(z)=\sigma(z)(1-\sigma(z))\le\frac14$, and it tends to $0$ as $\lvert z\rvert\to\infty$ (@prp-sigmoid-saturation). Inputs of large absolute value, strongly positive or strongly negative, give nearly zero gradient; this happens for instance when the weights are initialized too large.
2. *ReLU.* The derivative is $0$ for every negative input. A unit whose input is negative for all examples passes back no gradient at all and never recovers (a dead unit), which a large learning rate or a large negative bias can cause.
3. *Leaky ReLU.* The derivative is $1$ for positive and $\alpha>0$ for negative inputs (@def-leaky-relu-maxout), so the gradient is never zero; it does not have this problem.
:::

::: {.solution for="prob-two-layer-net-code" status="draft"}
```{.python}
import numpy as np


def two_layer_loss_grad(X, y, W1, b1, W2, b2, reg):
    """Loss and gradients of a ReLU network with a softmax output."""
    N = X.shape[0]
    Z = X @ W1 + b1
    H = np.maximum(Z, 0.0)
    S = H @ W2 + b2
    S = S - S.max(axis=1, keepdims=True)
    log_P = S - np.log(np.exp(S).sum(axis=1, keepdims=True))
    P = np.exp(log_P)
    loss = -log_P[np.arange(N), y].mean() + reg * (np.sum(W1**2) + np.sum(W2**2))
    dS = P.copy()
    dS[np.arange(N), y] -= 1.0
    dS /= N
    dW2 = H.T @ dS + 2 * reg * W2
    db2 = dS.sum(axis=0)
    dH = dS @ W2.T
    dZ = dH * (Z > 0)
    dW1 = X.T @ dZ + 2 * reg * W1
    db1 = dZ.sum(axis=0)
    return loss, {"W1": dW1, "b1": db1, "W2": dW2, "b2": db2}
```

1. The loss uses the log-softmax $S-\log\sum e^{S}$ after the shift, so a correct class with tiny probability gives a large finite loss instead of $\log0$.
2. The gradient of the average cross entropy with respect to the scores is $(P-Y)/N$, $Y$ the one-hot labels (@thm-cross-entropy-gradient).
3. Each affine layer passes gradients back by @prp-matrix-product-gradient; biases receive the column sums.
4. ReLU routes the gradient to the units with positive input (the max node of @sec-ai-deep-learning-backpropagation).
:::

::: {.solution for="prob-cs224na-2-q2" status="draft"}
For $x>0$ we have $x>\alpha x$, so $f(x)=x$; for $x<0$ we have $\alpha x>x$, so $f(x)=\alpha x$. Hence
$$f'(x)=\begin{cases}1&x>0,\\\alpha&x<0.\end{cases}$$

This is the leaky ReLU of @def-leaky-relu-maxout: unlike the ReLU it passes a gradient back for negative inputs too.
:::

::: {.solution for="prob-cs224na-2-q3" status="draft"}
1. Write $\sigma(x)=(1+e^{-x})^{-1}$. By the chain rule,
$$\sigma'(x)=-(1+e^{-x})^{-2}\cdot(-e^{-x})=\frac{e^{-x}}{(1+e^{-x})^2}.$$

2. Split into two factors:
$$\sigma'(x)=\frac{1}{1+e^{-x}}\cdot\frac{e^{-x}}{1+e^{-x}}.$$

3. The second factor is $\dfrac{(1+e^{-x})-1}{1+e^{-x}}=1-\sigma(x)$. Therefore
$$\sigma'(x)=\sigma(x)\,\big(1-\sigma(x)\big).$$
:::
