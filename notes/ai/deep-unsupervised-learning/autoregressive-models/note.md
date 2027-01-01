---
title: "Autoregressive Models: FVSBN and NADE"
sources: [cs236-2]
requires: [ai/deep-unsupervised-learning/generative-modeling-problem]
status: draft
---

<!-- Added 2026-12-08 from Stanford CS236 (notes: Autoregressive Models), in our own wording; parameter counts are derived in the proofs. The image-specific model (masked convolutions) is in the note autoregressive-image-models. Added 2027-01-01: NADE training and sampling algorithms and a run, our own. -->

An autoregressive model writes the density by the chain rule and models each conditional by a function with a fixed number of parameters. A table for the conditionals would need exponentially many entries, so the choice of function decides how expressive the model is and what it costs.

::: {#def-autoregressive-generative-model .definition name="Autoregressive model"}

Fix an ordering of the variables $x_1,\dots,x_n$. The chain rule gives, with no assumption,

$$
p(\mathbf{x})=\prod_{i=1}^{n}p(x_i\mid\mathbf{x}_{<i}),\qquad \mathbf{x}_{<i}=(x_1,\dots,x_{i-1}).
$$

An *autoregressive generative model* gives each conditional a parametric form $p_{\theta_i}(x_i\mid\mathbf{x}_{<i})$; for binary data it is $\mathrm{Bern}\bigl(f_i(\mathbf{x}_{<i})\bigr)$ with a learned mean function $f_i:\{0,1\}^{i-1}\to[0,1]$.

:::

::: {#prp-tabular-autoregressive .proposition name="Tables are exponential"}

Storing every conditional of an $n$-bit distribution as a table takes $\sum_{i=1}^n 2^{i-1}=2^n-1$ free numbers.

:::

::: {.proof}

1. For each of the $2^{i-1}$ values of $\mathbf{x}_{<i}$ the conditional of the bit $x_i$ is one probability, so $2^{i-1}$ numbers.
2. Summing the geometric series gives $2^n-1$, the number of free parameters of an arbitrary distribution on $\{0,1\}^n$.

:::

::: {#def-fvsbn .definition name="Fully visible sigmoid belief network"}

An *FVSBN* uses a logistic regression on the previous variables as every mean function:

$$
f_i(\mathbf{x}_{<i})=\sigma\bigl(\alpha^{(i)}_0+\alpha^{(i)}_1x_1+\dots+\alpha^{(i)}_{i-1}x_{i-1}\bigr).
$$

It has $\sum_{i=1}^{n}i=O(n^2)$ parameters.

:::

::: {#def-nade .definition name="Neural autoregressive density estimator"}

A *NADE* gives each mean function a hidden layer of width $d$ whose weights are *shared* across $i$: with $W\in\mathbb R^{d\times n}$, $\mathbf{c}\in\mathbb R^d$ and output weights $\boldsymbol\alpha^{(i)}\in\mathbb R^d$, $b_i\in\mathbb R$,

$$
\mathbf{h}_i=\sigma\bigl(W_{\cdot,<i}\,\mathbf{x}_{<i}+\mathbf{c}\bigr),\qquad f_i(\mathbf{x}_{<i})=\sigma\bigl(\boldsymbol\alpha^{(i)\top}\mathbf{h}_i+b_i\bigr).
$$

:::

::: {#prp-nade-cost .proposition name="Cost of NADE"}

A NADE has $O(nd)$ parameters, and all $\mathbf{h}_1,\dots,\mathbf{h}_n$ can be computed in $O(nd)$ time.

:::

::: {.proof}

1. The parameters are $W$ ($nd$ numbers), $\mathbf{c}$ ($d$), the $\boldsymbol\alpha^{(i)}$ ($nd$) and the $b_i$ ($n$): $2nd+d+n=O(nd)$. Without sharing, the $i$-th hidden layer would have its own $d\times(i-1)$ matrix and the total would be $O(n^2d)$.
2. Let $\mathbf{a}_i=W_{\cdot,<i}\mathbf{x}_{<i}+\mathbf{c}$, so $\mathbf{h}_i=\sigma(\mathbf{a}_i)$. Then $\mathbf{a}_1=\mathbf{c}$ and $\mathbf{a}_{i+1}=\mathbf{a}_i+W_{\cdot,i}\,x_i$, because $W_{\cdot,<i+1}\mathbf{x}_{<i+1}$ adds one column times one scalar to $W_{\cdot,<i}\mathbf{x}_{<i}$.
3. Each step costs $O(d)$, so all $n$ activations cost $O(nd)$ instead of $O(n^2d)$.

:::

::: {#fig-autoregressive-models-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\foreach \i in {1,2,3,4} { \node[small vertex] (x\i) at (1.6*\i,0) {$x_\i$}; \node[small vertex] (y\i) at (1.6*\i,2.2) {$\hat x_\i$}; }
\foreach \i in {2,3,4} { \pgfmathtruncatemacro{\j}{\i-1} \foreach \k in {1,...,\j} { \draw[->,faint] (x\k) -- (y\i); } }
\node[box] at (8.6,1.1) {NADE: columns of $W$\\shared by all $i$};
\node[lab] at (3.2,3.1) {$\hat x_i=f_i(\mathbf{x}_{<i})$};
\end{tikzpicture}
\end{center}
```

Every $\hat x_i$ depends on all earlier inputs; an FVSBN has one weight vector per output, a NADE shares the first-layer columns.

:::

Training is maximum likelihood (@prp-mle-minimises-estimated-kl): maximise $\frac1{|\mathcal D|}\sum_{\mathbf{x}\in\mathcal D}\sum_{i=1}^n\log p_{\theta_i}(x_i\mid\mathbf{x}_{<i})$ by mini-batch gradient ascent. The density of any $\mathbf{x}$ costs one evaluation of each conditional, and these can run in parallel; sampling must draw $x_1$, then $x_2$ given $x_1$, and so on, so it takes $n$ sequential steps.

For a NADE the program keeps the vector $\mathbf a=\mathbf a_i$ of @prp-nade-cost and adds one column after each variable. With the logit $o=\boldsymbol\alpha^{(i)\top}\mathbf h_i+b_i$, the term $-\log p(x_i\mid\mathbf x_{<i})$ equals $\operatorname{softplus}(o)-x_io$, where $\operatorname{softplus}(t)=\log(1+e^{t})$.

```{=latex}
\begin{algorithm}
\caption{Training a NADE}
\begin{algorithmic}
\INPUT binary data with $n$ variables, hidden width $d$
\OUTPUT $W$, $\mathbf c$, $\boldsymbol\alpha^{(i)}$, $b_i$
\STATE $W,\boldsymbol\alpha\gets$ draws from $\mathcal N(0,0.01^2)$
\STATE $\mathbf c,\mathbf b\gets$ zero
\REPEAT
    \STATE take a batch of examples $\mathbf x$
    \FOR{each $\mathbf x$ in the batch}
        \STATE $\mathbf a\gets\mathbf c$; $L(\mathbf x)\gets0$
        \FOR{$i=1$ \TO $n$}
            \STATE $\mathbf h\gets\sigma(\mathbf a)$
            \STATE $o\gets\boldsymbol\alpha^{(i)\top}\mathbf h+b_i$
            \STATE $L(\mathbf x)\gets L(\mathbf x)+\mathrm{softplus}(o)-x_io$
            \STATE $\mathbf a\gets\mathbf a+W_{\cdot,i}\,x_i$
        \ENDFOR
    \ENDFOR
    \STATE one optimiser step on the batch mean of $L$
\UNTIL{the loss on held-out data stops falling}
\end{algorithmic}
\end{algorithm}
```

```{=latex}
\begin{algorithm}
\caption{Sampling from a NADE}
\begin{algorithmic}
\INPUT trained $W$, $\mathbf c$, $\boldsymbol\alpha^{(i)}$, $b_i$
\OUTPUT a sample $\mathbf x$
\STATE $\mathbf a\gets\mathbf c$
\FOR{$i=1$ \TO $n$}
    \STATE $p\gets\sigma(\boldsymbol\alpha^{(i)\top}\sigma(\mathbf a)+b_i)$
    \STATE draw $u$ uniform on $(0,1)$
    \STATE $x_i\gets1$ if $u<p$, else $0$
    \STATE $\mathbf a\gets\mathbf a+W_{\cdot,i}\,x_i$
\ENDFOR
\RETURN $\mathbf x$
\end{algorithmic}
\end{algorithm}
```

Test a program on data whose distribution you know: in expectation the loss cannot go below the entropy of the data. @exm-autoregressive-models-nade computes one loss, its gradient and one sample with numbers.

RNADE replaces the Bernoulli by a mixture of Gaussians for real-valued data, and EoNADE averages NADEs trained on different variable orderings. For images, @def-autoregressive-image-model uses convolutions to the same end.
