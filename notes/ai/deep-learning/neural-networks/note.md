---
title: "Neural Networks"
sources: [cs221-5, cs231n-5, cs231n-8]
requires: [ai/deep-learning/backpropagation, ai/linear-models/softmax-regression]
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 5 (non-linear features, multi-layer perceptrons, deep networks), in our own wording; proof written out in steps. -->

A linear classifier cuts the input space by a hyperplane, so it fails on data that are not *linearly separable*, such as one class surrounded by the other. Non-linear predictors can be obtained from the same linear machinery.

::: {#def-feature-map .definition name="Feature map"}

A *feature map* is a function $\boldsymbol\phi:\mathcal X\to\mathbb{R}^p$. A linear predictor on features is $f_\theta(x)=\mathbf{w}\cdot\boldsymbol\phi(x)+b$ (or its sign, for classification). It is linear in the parameters, so it is trained exactly as before on the data $(\boldsymbol\phi(x),y)$, yet it can be non-linear in $x$.

:::

::: {#exm-neural-networks-1 .example name="A circle as a linear boundary"}

The classifier $\operatorname{sign}\bigl((x_1-1)^2+(x_2-1)^2-2\bigr)$ labels the points outside the circle of centre $(1,1)$ and radius $\sqrt2$ as $+1$. Expanding, $(x_1-1)^2+(x_2-1)^2-2=-2x_1-2x_2+(x_1^2+x_2^2)$, so with $\boldsymbol\phi(\mathbf{x})=(x_1,x_2,x_1^2+x_2^2)$ it is the linear classifier $\operatorname{sign}(\mathbf{w}\cdot\boldsymbol\phi(\mathbf{x}))$ with $\mathbf{w}=(-2,-2,1)$, $b=0$. For example $(1,1)$ has score $-2$ (inside) and $(3,0)$ has score $3$ (outside).

:::

::: {#fig-neural-networks-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[scale=0.8]
\fill[tintA, even odd rule] (-1.3,-1.3) rectangle (3.4,3.4) (1,1) circle ({sqrt(2)});
\draw[hl] (1,1) circle ({sqrt(2)});
\draw[->] (-1.3,0) -- (3.4,0) node[lab,anchor=north east] {$x_1$};
\draw[->] (0,-1.3) -- (0,3.4) node[lab,anchor=north west] {$x_2$};
\node[hollow dot] at (1,1) {}; \node[lab,anchor=north] at (1,0.9) {$-2$};
\node[dot] at (3,0) {}; \node[lab,anchor=south] at (3,0.1) {$3$};
\node[lab] at (2.9,3.0) {$+1$};
\node[lab] at (1.5,1.6) {$-1$};
\end{tikzpicture}
\end{center}
```

The classifier of @exm-neural-networks-1: linear in the features $(x_1,x_2,x_1^2+x_2^2)$, circular in the input. Scores of two points are shown; the shaded region is classified $+1$.

:::

The drawback is that $\boldsymbol\phi$ is chosen by hand. A neural network learns the feature map as well, by making it a parametrized layer.

::: {#prp-linear-network-collapse .proposition name="Stacked linear layers are linear"}

For matrices $W_1,W_2$ and vectors $\mathbf{b}_1,\mathbf{b}_2$ of compatible sizes,

$$
\begin{gathered}
W_2(W_1\mathbf{x}+\mathbf{b}_1)+\mathbf{b}_2\\
=W\mathbf{x}+\mathbf{b},\\
W=W_2W_1,\qquad\mathbf{b}=W_2\mathbf{b}_1+\mathbf{b}_2 .
\end{gathered}
$$

So any number of linear layers defines the same hypothesis class as one linear layer (or a subset of it).

:::

::: {.proof}

1. By distributivity, $W_2(W_1\mathbf{x}+\mathbf{b}_1)=W_2W_1\mathbf{x}+W_2\mathbf{b}_1$, and associativity of the matrix product gives $(W_2W_1)\mathbf{x}$.

2. Adding $\mathbf{b}_2$ gives the stated form. By induction the same holds for any number of layers.

:::

::: {#def-activation-function .definition name="Activation function"}

An *activation function* is a fixed non-linear function $a:\mathbb{R}\to\mathbb{R}$ applied elementwise. Common choices are the *rectified linear unit* $\operatorname{ReLU}(z)=\max(z,0)$, the logistic function $\sigma$ and $\tanh$.

:::

::: {#fig-neural-networks-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (-2.6,0) -- (2.8,0) node[lab, right] {$z$};
\draw[->] (0,-1.3) -- (0,2.2);
\draw[emph, domain=-2.5:2.5, samples=80, smooth, variable=\x] plot ({\x}, {1/(1+exp(-2*\x))});
\draw[faint, domain=-2.5:2.5, samples=80, smooth, variable=\x] plot ({\x}, {tanh(2*\x)});
\draw[hl, domain=-2.5:2.0, samples=80, smooth, variable=\x] plot ({\x}, {max(0,\x)});
\node[tick] at (-2.0,0.25) {sigmoid};
\node[tick] at (-2.0,-1.15) {tanh};
\node[tick, text=accent] at (1.6,2.0) {ReLU};
\end{tikzpicture}
\end{center}
```

Three activation functions: sigmoid squashes to $(0,1)$, tanh to $(-1,1)$, and ReLU is $\max(0,z)$, which does not saturate for $z>0$

:::

An activation should stay close to linear, so that gradients do not vanish, and still be non-linear enough to add expressive power.

::: {#prp-sigmoid-saturation .proposition name="Sigmoid and tanh saturate" related="def-activation-function"}

The logistic function satisfies $\sigma'(z)=\sigma(z)\bigl(1-\sigma(z)\bigr)\le\tfrac14$, with equality only at $z=0$, and $\sigma'(z)\to0$ as $\lvert z\rvert\to\infty$. Moreover $\tanh(z)=2\sigma(2z)-1$, so $\tanh'(z)=1-\tanh^2(z)\le1$, also tending to $0$ as $\lvert z\rvert\to\infty$.

:::

::: {.proof}

1. $\sigma(z)=1/(1+e^{-z})$ gives $\sigma'(z)=e^{-z}/(1+e^{-z})^2=\sigma(z)\bigl(1-\sigma(z)\bigr)$.
2. With $u=\sigma(z)\in(0,1)$, $u(1-u)\le\tfrac14$ with equality only at $u=\tfrac12$, that is $z=0$; and $u(1-u)\to0$ as $u\to0$ or $u\to1$.
3. $2\sigma(2z)-1=\dfrac{2-(1+e^{-2z})}{1+e^{-2z}}=\dfrac{1-e^{-2z}}{1+e^{-2z}}=\tanh z$.
4. Differentiating, $\tanh'(z)=1-\tanh^2(z)$, which is at most $1$ and tends to $0$ because $\lvert\tanh z\rvert\to1$.

:::

So a unit whose input is large in absolute value passes back almost no gradient: $\sigma'(5)\approx0.0066$ and $\sigma'(10)\approx4.5\times10^{-5}$, and large initial weights saturate sigmoid units at once. The sigmoid has a second drawback: its outputs are all positive, so for one example the gradient entries of the next unit's incoming weights all have one sign, and the updates zig-zag. $\tanh$ is centred at zero and is preferred to the sigmoid inside networks.

::: {#def-leaky-relu-maxout .definition name="Leaky ReLU and maxout"}

For a small fixed slope $\alpha>0$ (say $0.01$), the *leaky ReLU* is $a(z)=\max(z,\alpha z)$. A *maxout* unit with two weight vectors computes $\max(\mathbf{w}_1\cdot\mathbf{x}+b_1,\ \mathbf{w}_2\cdot\mathbf{x}+b_2)$; ReLU is the case $\mathbf{w}_1=\mathbf 0$, $b_1=0$.

:::

ReLU is cheap and does not saturate for positive inputs, which speeds up stochastic gradient descent a lot compared with $\tanh$. Its risk: a unit whose input is negative on every example passes back no gradient and stops learning (a *dead neuron*), which a large learning rate makes likely. The leaky ReLU keeps a small gradient there, and maxout never loses the gradient, at the price of twice the parameters. A common default is ReLU with a carefully chosen learning rate. Today's large models usually use smooth variants of it, GELU $z\,\Phi(z)$ ($\Phi$ the standard normal distribution function) and SiLU $z\,\sigma(z)$.

::: {#def-multi-layer-perceptron .definition name="Multi-layer perceptron"}

A *multi-layer perceptron* (MLP, a feed-forward neural network) with one hidden layer computes

$$
\begin{aligned}
\mathbf{h}&=a(W_1\mathbf{x}+\mathbf{b}_1),\\
\mathbf{z}&=W_2\mathbf{h}+\mathbf{b}_2,
\end{aligned}
$$

where $\mathbf{h}\in\mathbb{R}^m$ are the *hidden units* (activations, neurons) and $\mathbf{z}$ the output logits. A *deep* network composes $L$ such layers, $\mathbf{h}_0=\mathbf{x}$ and $\mathbf{h}_\ell=a(W_\ell\mathbf{h}_{\ell-1}+\mathbf{b}_\ell)$ for $\ell=1,\dots,L-1$, followed by a linear output layer. The parameters are all $W_\ell,\mathbf{b}_\ell$; gradients come from backpropagation (@sec-ai-deep-learning-backpropagation) and training uses (stochastic) gradient descent on, for example, the cross entropy loss.

:::

The first layer plays the role of a learned feature map and the last is a linear predictor on those features; each further layer can compute more abstract features of the input. In code, a model maps inputs to logits, a loss maps logits and targets to a number, and an optimizer updates the parameters from the gradients.

::: {#fig-neural-networks-2}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1.6cm,y=0.7cm]
\foreach \i in {1,2} { \node[small vertex] (x\i) at (0,{1.5-\i}) {$x_{\i}$}; }
\foreach \j in {1,2,3,4} { \node[small vertex] (h\j) at (1,{2.5-\j}) {$h_{\j}$}; }
\node[small vertex] (z) at (2,0) {$z$};
\foreach \i in {1,2} { \foreach \j in {1,2,3,4} { \draw[faint] (x\i) -- (h\j); } }
\foreach \j in {1,2,3,4} { \draw[faint] (h\j) -- (z); }
\node[lab] at (0.5,-2.3) {$W_1,\mathbf{b}_1,a$};
\node[lab] at (1.5,-2.3) {$W_2,\mathbf{b}_2$};
\end{tikzpicture}
\end{center}
```

An MLP with two inputs, four hidden units and one output logit: each hidden unit is an activation of a linear function of the inputs, and the output is a linear function of the hidden units.

:::

<!-- Repaired 2026-12-25 (path stage 3): the activation material gathered before the MLP definition; the minibatch forward and backward pass (prp-mlp-backward and the training loop) added, our own statement and proof; the remark written as prose. -->

<!-- Added 2026-11-21 from Stanford CS231n course notes (Neural networks part 1: activation functions, layer-wise organization, sizing networks, representational power; minimal case study), in our own wording; the numbers were computed in Python; proofs written out in steps. -->

To program it, stack the $N$ inputs of a minibatch as the rows of $H_0=X\in\mathbb{R}^{N\times D}$. Layer $\ell$ then computes $Z_\ell=H_{\ell-1}W_\ell^{\mathsf T}+\mathbf{1}\mathbf{b}_\ell^{\mathsf T}$, one row per example, and $H_\ell=a(Z_\ell)$ for $\ell<L$. The logits are $Z_L$, the rows of $P$ are their softmaxes, and the loss is the mean $J=-\frac1N\sum_i\log P_{i,y_i}$. The forward pass keeps every $H_\ell$ and $Z_\ell$ for the backward pass.

::: {#prp-mlp-backward .proposition name="Backward pass of a multi-layer perceptron" related="def-backpropagation"}

Let $Y\in\mathbb{R}^{N\times K}$ have the one-hot labels as rows and write $G_\ell=\partial J/\partial Z_\ell$. Then $G_L=(P-Y)/N$, and for $\ell=L,\dots,1$

$$
\begin{aligned}
\frac{\partial J}{\partial W_\ell}&=G_\ell^{\mathsf T}H_{\ell-1},\\
\frac{\partial J}{\partial\mathbf{b}_\ell}&=G_\ell^{\mathsf T}\mathbf{1},
\end{aligned}
$$

where $G_\ell^{\mathsf T}\mathbf{1}$ holds the column sums of $G_\ell$, and for $\ell\ge2$, $G_{\ell-1}=(G_\ell W_\ell)\odot a'(Z_{\ell-1})$. For ReLU, $a'(z)$ is $1$ if $z>0$ and $0$ otherwise (the value $0$ is taken at $z=0$).

:::

::: {.proof}

1. For one example the gradient of the cross entropy loss in its logits is $\mathbf{p}-\mathbf{e}_y$ (@thm-cross-entropy-gradient), and $J$ is the mean over $N$ examples. So $G_L=(P-Y)/N$.
2. $Z_\ell^{\mathsf T}=W_\ell H_{\ell-1}^{\mathsf T}+\mathbf{b}_\ell\mathbf{1}^{\mathsf T}$ is a matrix product plus a bias broadcast over the $N$ columns. By @prp-matrix-product-gradient, $\partial J/\partial W_\ell=G_\ell^{\mathsf T}H_{\ell-1}$ and $\partial J/\partial H_{\ell-1}=G_\ell W_\ell$. The gradient of $\mathbf{b}_\ell$ is summed over the columns.
3. $H_{\ell-1}=a(Z_{\ell-1})$ is elementwise, so $G_{\ell-1}=(\partial J/\partial H_{\ell-1})\odot a'(Z_{\ell-1})$.

:::

```{=latex}
\begin{algorithm}
\caption{Training a multi-layer perceptron}
\begin{algorithmic}
\INPUT data $(\mathbf{x}_i,y_i)$, layer sizes, learning rate $\eta$, number of epochs
\OUTPUT parameters $W_\ell,\mathbf{b}_\ell$
\STATE $W_\ell\gets$ small random entries, $\mathbf{b}_\ell\gets\mathbf0$
\FOR{each epoch}
    \FOR{each minibatch $(X,\mathbf{y})$ of the shuffled data}
        \STATE $H_0\gets X$; $N\gets$ number of rows of $X$
        \FOR{$\ell=1$ \TO $L$}
            \STATE $Z_\ell\gets H_{\ell-1}W_\ell^{\mathsf T}+\mathbf{1}\mathbf{b}_\ell^{\mathsf T}$
            \STATE if $\ell<L$: $H_\ell\gets\max(Z_\ell,0)$
        \ENDFOR
        \STATE subtract from each row of $Z_L$ its maximum
        \STATE $P\gets$ softmax of each row of $Z_L$
        \STATE $G\gets(P-Y)/N$
        \FOR{$\ell=L$ \TO $1$ \textbf{step} $-1$}
            \STATE $dW_\ell\gets G^{\mathsf T}H_{\ell-1}$
            \STATE $d\mathbf{b}_\ell\gets$ column sums of $G$
            \STATE if $\ell>1$: $G\gets(GW_\ell)\odot[Z_{\ell-1}>0]$
        \ENDFOR
        \FOR{$\ell=1$ \TO $L$}
            \STATE $W_\ell\gets W_\ell-\eta\,dW_\ell$; $\mathbf{b}_\ell\gets\mathbf{b}_\ell-\eta\,d\mathbf{b}_\ell$
        \ENDFOR
    \ENDFOR
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

An *epoch* is one pass over the data, shuffled and cut into minibatches. The parameters change only after the whole backward pass, so every $G$ is computed with the old $W_\ell$. The weights must be random, not zero (@prp-he-initialization says how large). One forward and backward pass with all numbers is in @exm-neural-networks-backward-pass.

::: {#exm-network-size .example name="Counting neurons and parameters"}

A network with $3$ inputs, two hidden layers of $4$ units and one output is called a $3$-layer network (the input layer is not counted). It has $4+4+1=9$ units, $3\cdot4+4\cdot4+4\cdot1=32$ weights and $9$ biases, so $41$ parameters. The output layer usually has no activation, since its values are scores or real-valued predictions.

:::

**What depth and size give.** An MLP with one hidden layer and a non-polynomial activation can approximate any continuous function on a compact set arbitrarily well, given enough hidden units (the universal approximation theorem, Cybenko 1989 for the sigmoid; not proved here). This says little about learning: deeper networks represent the functions met in practice with far fewer units and are easier to fit by gradient descent. Larger networks overfit more easily, but the remedy is regularization (@def-regularization, @sec-ai-dl-training-dropout) rather than a smaller network: small networks have fewer, worse local minima, and their final loss varies much more from one initialization to the next.

