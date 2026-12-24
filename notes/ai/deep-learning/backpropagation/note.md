---
title: "Computation Graphs and Backpropagation"
sources: [cs221-4, cs231n-4]
requires: [ai/deep-learning/einsum, math/optimization/foundations/gradient-descent, cs/graph-algorithms/topological-sort]
relations:
  related: [math/calculus/matrix/computing-derivatives/reverse-mode-automatic-differentiation]
status: draft
---

<!-- Added 2026-11-18 from Stanford CS221 (lecture code, commit 3ac2452), Lecture 4 (computation graphs, backpropagation), in our own wording. The correctness theorem and cost statement are our own formulation of the lecture's algorithm; proofs written out in steps. The chain rule itself is @thm-chain-rule-several-variables. Repaired 2026-12-25 (path stage 3): own example with a fork and a ReLU, the vector-Jacobian product and the broadcasting rule added, the two remarks written as prose. -->

Gradient descent needs the gradient of the training loss. Working it out by hand is tedious and error-prone, but every such function is built from a few primitive operations (addition, multiplication, $\exp$, $\log$, matrix products, ...), each with a known derivative. Backpropagation (reverse-mode automatic differentiation) combines these local derivatives by the chain rule, for any function so built.

::: {#def-computation-graph .definition name="Computation graph"}

A *computation graph* is a directed acyclic graph whose nodes hold values. An *input node* (leaf) holds a given value, such as data or a parameter. Every other node $v$ applies a primitive function $f_v$ to the values of its *dependencies* $u_1,\dots,u_k$ (its in-neighbours): $\text{value}(v)=f_v(\text{value}(u_1),\dots,\text{value}(u_k))$. One node, the *root*, holds the scalar output, such as the loss. The *forward pass* computes all values in a topological order (@sec-cs-graph-algorithms-depth-first-search), so each node is computed after its dependencies.

:::

::: {#def-backpropagation .definition name="Backpropagation"}

After a forward pass, *backpropagation* computes $\text{grad}(v)=\partial\,\text{root}/\partial\,\text{value}(v)$ for every node $v$. It sets $\text{grad}(\text{root})=1$ and $\text{grad}(v)=0$ for the other nodes, then visits the nodes in reverse topological order; at each non-input node $v$ with dependencies $u_1,\dots,u_k$ it adds, for each $i$,

$$
\begin{gathered}
\text{grad}(u_i)\mathrel{+}=\text{grad}(v)\cdot\frac{\partial f_v}{\partial u_i}\\
\bigl(\text{value}(u_1),\dots,\text{value}(u_k)\bigr).
\end{gathered}
$$

:::

::: {#fig-backpropagation-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[vertex] (f) at (0,0) {$f$};
\draw[->] (-2.4,0.7) -- node[tick, above] {$x$} (f);
\draw[->] (-2.4,-0.7) -- node[tick, below] {$y$} (f);
\draw[->] (f) -- node[tick, above] {$z$} (2.4,0);
\draw[->, hl] (2.4,-0.35) -- node[tick, below, text=accent] {$\frac{\partial L}{\partial z}$} (0.5,-0.35);
\node[tick, text=accent, align=center] at (-1.5,1.45) {$\frac{\partial L}{\partial x}=\frac{\partial L}{\partial z}\frac{\partial z}{\partial x}$};
\node[tick, text=accent, align=center] at (-1.5,-1.45) {$\frac{\partial L}{\partial y}=\frac{\partial L}{\partial z}\frac{\partial z}{\partial y}$};
\end{tikzpicture}
\end{center}
```

Backpropagation at one node: the upstream gradient $\partial L/\partial z$ arrives from the output and is multiplied by each local derivative to give the gradients of the inputs

:::

::: {#exm-backpropagation-1 .example name="A graph with a fork and a ReLU"}

Let $L=z\cdot\operatorname{ReLU}(z+b)$ with $z=wx$, at $w=2$, $x=3$, $b=-4$. Build it as $z=wx$, $u=z+b$, $r=\operatorname{ReLU}(u)$, $L=rz$. The node $z$ is used twice, by $u$ and by $L$: a *fork*.

The forward pass gives $z=6$, $u=2$, $r=2$, $L=12$. The backward pass starts with $\text{grad}(L)=1$ and visits the nodes in reverse order; a gradient that receives two contributions adds them.

| node | contributes |
|---|---|
| $L=rz$ | $\text{grad}(r)\mathrel{+}=z=6$, $\text{grad}(z)\mathrel{+}=r=2$ |
| $r=\operatorname{ReLU}(u)$ | $\text{grad}(u)\mathrel{+}=6\cdot1=6$ (as $u>0$) |
| $u=z+b$ | $\text{grad}(z)\mathrel{+}=6$, $\text{grad}(b)\mathrel{+}=6$ |
| $z=wx$ | $\text{grad}(w)\mathrel{+}=8\cdot x=24$, $\text{grad}(x)\mathrel{+}=8\cdot w=16$ |

Here $\text{grad}(z)=2+6=8$. With $b=-7$ instead, $u=-1$ and the ReLU passes nothing back: $r=L=0$, and $w$, $x$, $b$ all get gradient $0$.

:::

::: {#fig-backpropagation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[vertex] (w) at (0,0.9) {$w$};
\node[vertex] (x) at (0,-0.9) {$x$};
\node[vertex] (z) at (1.7,0) {$\times$};
\node[vertex] (u) at (3.4,0) {$+$};
\node[vertex] (b) at (3.4,1.4) {$b$};
\node[box] (r) at (5.1,0) {ReLU};
\node[vertex] (L) at (6.8,0) {$\times$};
\draw[->] (w) -- (z);
\draw[->] (x) -- (z);
\draw[->] (z) -- (u);
\draw[->] (b) -- (u);
\draw[->] (u) -- (r);
\draw[->] (r) -- (L);
\draw[->] (z) .. controls (2.6,-1.5) and (5.9,-1.5) .. (L);
\node[tick] at (1.7,0.55) {$6$, \textbf{8}};
\node[tick] at (3.95,0.55) {$2$, \textbf{6}};
\node[tick] at (5.1,0.55) {$2$, \textbf{6}};
\node[tick] at (6.8,0.55) {$12$, \textbf{1}};
\node[tick, anchor=east] at (-0.3,0.9) {$2$, \textbf{24}};
\node[tick, anchor=east] at (-0.3,-0.9) {$3$, \textbf{16}};
\node[tick, anchor=west] at (3.7,1.4) {$-4$, \textbf{6}};
\end{tikzpicture}
\end{center}
```

The graph of @exm-backpropagation-1: at each node its value, then its gradient in bold. The lower edge is the second use of $z$.

:::

```{=latex}
\begin{algorithm}
\caption{Backpropagation}
\begin{algorithmic}
\INPUT Computation graph with root $r$
\OUTPUT $\text{grad}(v)=\partial r/\partial v$ for every node $v$
\STATE $v_1,\dots,v_n\gets$ the nodes in topological order (so $v_n=r$)
\FOR{$j=1$ \TO $n$}
    \STATE compute $\text{value}(v_j)$ from its dependencies \COMMENT{forward pass}
    \STATE $\text{grad}(v_j)\gets0$
\ENDFOR
\STATE $\text{grad}(r)\gets1$
\FOR{$j=n$ \TO $1$ \textbf{step} $-1$}
    \FOR{each dependency $u$ of $v_j$}
        \STATE $\text{grad}(u)\gets\text{grad}(u)+\text{grad}(v_j)\cdot\partial f_{v_j}/\partial u$ \COMMENT{backward pass}
    \ENDFOR
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

::: {#thm-backpropagation .theorem name="Correctness and cost of backpropagation"}

If every primitive function is differentiable, backpropagation returns $\text{grad}(v)=\partial\,\text{root}/\partial\,\text{value}(v)$ for every node $v$, where the root is viewed as a function of $\text{value}(v)$ with everything not downstream of $v$ held fixed. It evaluates one local derivative per edge, so for scalar nodes its cost is a constant multiple of the cost of the forward pass.

:::

::: {.proof}

1. Fix a node $v\ne\text{root}$ and let $w_1,\dots,w_m$ be the nodes that have $v$ as a dependency (its out-neighbours). The root depends on $\text{value}(v)$ only through $\text{value}(w_1),\dots,\text{value}(w_m)$. By the chain rule (@thm-chain-rule-several-variables),
$$
\frac{\partial\,\text{root}}{\partial\,v}=\sum_{i=1}^{m}\frac{\partial\,\text{root}}{\partial\,w_i}\cdot\frac{\partial f_{w_i}}{\partial v}.
$$

2. We show by induction along the reverse topological order that when the backward loop reaches $v$, $\text{grad}(v)$ already equals $\partial\,\text{root}/\partial v$. For the root this is the initial value $1$.

3. For $v\ne\text{root}$, each $w_i$ comes after $v$ in topological order, so it is processed before $v$ in the backward loop. By the induction hypothesis $\text{grad}(w_i)=\partial\,\text{root}/\partial w_i$ at that moment, and processing $w_i$ adds exactly the $i$-th term of the sum in step 1 to $\text{grad}(v)$. No other node adds to $\text{grad}(v)$. So when $v$ is reached, $\text{grad}(v)$ equals the sum, which is $\partial\,\text{root}/\partial v$.

4. The forward pass evaluates each $f_v$ once and the backward pass evaluates each partial derivative $\partial f_v/\partial u$ once, one per edge $(u,v)$; for the primitives in use, a partial derivative costs at most a constant times the primitive itself.

:::

**Three patterns** make gradients easy to read off a graph.

1. An *add* node $v=u_1+u_2$ passes $\text{grad}(v)$ unchanged to both inputs.
2. A *max* node $v=\max(u_1,u_2)$ passes $\text{grad}(v)$ to the larger input and $0$ to the other; ReLU is the case $u_2=0$.
3. A *multiply* node $v=u_1u_2$ passes $\text{grad}(v)\,u_2$ to $u_1$ and $\text{grad}(v)\,u_1$ to $u_2$: the inputs are swapped. So scaling the data of a linear classifier by $1000$ scales its weight gradients by $1000$, which calls for a smaller learning rate.

A value used by several nodes gets the sum of their contributions, the $\mathrel{+}=$ of @def-backpropagation. In a hand-written backward pass, split the forward pass into small named steps, keep their values, and go back through them in reverse order.

::: {#fig-backpropagation-3}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (gadd) at (0,0) {add};
\draw[->] (-1.5,0.6) -- (gadd);
\node[tick, above] at (-1.25,0.6) {$2$};
\node[tick, below, text=accent] at (-1.25,0.6) {$3$};
\draw[->] (-1.5,-0.6) -- (gadd);
\node[tick, above] at (-1.25,-0.6) {$-1$};
\node[tick, below, text=accent] at (-1.25,-0.6) {$3$};
\draw[->] (gadd) -- (1.1,0);
\node[tick, below, text=accent] at (0.85,0) {$3$};
\node[box] (gmul) at (3.6,0) {mul};
\draw[->] (2.1,0.6) -- (gmul);
\node[tick, above] at (2.35,0.6) {$2$};
\node[tick, below, text=accent] at (2.35,0.6) {$-3$};
\draw[->] (2.1,-0.6) -- (gmul);
\node[tick, above] at (2.35,-0.6) {$-1$};
\node[tick, below, text=accent] at (2.35,-0.6) {$6$};
\draw[->] (gmul) -- (4.7,0);
\node[tick, below, text=accent] at (4.45,0) {$3$};
\node[box] (gmax) at (7.2,0) {max};
\draw[->] (5.7,0.6) -- (gmax);
\node[tick, above] at (5.95,0.6) {$2$};
\node[tick, below, text=accent] at (5.95,0.6) {$3$};
\draw[->] (5.7,-0.6) -- (gmax);
\node[tick, above] at (5.95,-0.6) {$-1$};
\node[tick, below, text=accent] at (5.95,-0.6) {$0$};
\draw[->] (gmax) -- (8.3,0);
\node[tick, below, text=accent] at (8.05,0) {$3$};
\end{tikzpicture}
\end{center}
```

Gradients (below the wires) through three gates with inputs $2$ and $-1$ and upstream gradient $3$: add copies it, mul swaps the inputs and scales, max routes it to the larger input

:::

In code, nodes hold vectors and matrices, and $\text{grad}(v)$ has the shape of $\text{value}(v)$. The chain rule for such a node is one matrix product.

::: {#prp-vector-jacobian-product .proposition name="Chain rule through a vector layer" related="def-backpropagation"}

Let $\mathbf{y}=f(\mathbf{x})$ with $\mathbf{x}\in\mathbb{R}^n$, $\mathbf{y}\in\mathbb{R}^m$ and $f$ differentiable, and let a scalar $L$ depend on $\mathbf{y}$. The *Jacobian* $J$ of $f$ at $\mathbf{x}$ is the $m\times n$ matrix with $J_{ij}=\partial y_i/\partial x_j$. Then

$$
\text{grad}(\mathbf{x})=J^{\mathsf T}\,\text{grad}(\mathbf{y}).
$$

:::

::: {.proof}

1. The input $x_j$ changes $L$ only through $y_1,\dots,y_m$, so by the chain rule (@thm-chain-rule-several-variables) $\dfrac{\partial L}{\partial x_j}=\displaystyle\sum_{i=1}^{m}\dfrac{\partial L}{\partial y_i}J_{ij}$.
2. That sum is entry $j$ of $J^{\mathsf T}\text{grad}(\mathbf{y})$.

:::

A backward pass needs only this product, never $J$ itself. For an elementwise $f$ the Jacobian is diagonal, so $\text{grad}(\mathbf{x})=f'(\mathbf{x})\odot\text{grad}(\mathbf{y})$. For $\mathbf{y}=W\mathbf{x}$ it is $W$, so $\text{grad}(\mathbf{x})=W^{\mathsf T}\text{grad}(\mathbf{y})$. For matrices:

::: {#prp-matrix-product-gradient .proposition name="Gradient through a matrix product" related="def-backpropagation"}

Let $D=WX$ with $W\in\mathbb{R}^{m\times n}$ and $X\in\mathbb{R}^{n\times p}$, and let a scalar $L$ depend on $D$ with $G=\partial L/\partial D\in\mathbb{R}^{m\times p}$ (the matrix of partial derivatives). Then

$$
\frac{\partial L}{\partial W}=G\,X^{\mathsf T},\qquad \frac{\partial L}{\partial X}=W^{\mathsf T}G .
$$

:::

::: {.proof}

1. Entry $D_{ik}=\sum_jW_{ij}X_{jk}$, so $\partial D_{ik}/\partial W_{ab}=\delta_{ia}X_{bk}$.
2. By the chain rule, $\dfrac{\partial L}{\partial W_{ab}}=\sum_{i,k}G_{ik}\,\delta_{ia}X_{bk}=\sum_kG_{ak}X_{bk}=(GX^{\mathsf T})_{ab}$.
3. Likewise $\partial D_{ik}/\partial X_{ab}=W_{ia}\delta_{kb}$, so $\dfrac{\partial L}{\partial X_{ab}}=\sum_iG_{ib}W_{ia}=(W^{\mathsf T}G)_{ab}$.

:::

A check that needs no derivation: $\partial L/\partial W$ must have the shape of $W$, $m\times n$, and the only product of $G$ ($m\times p$) and $X$ ($n\times p$) with that shape is $GX^{\mathsf T}$.

**Broadcasting.** If an input was broadcast (@def-broadcasting), each of its copies receives a gradient, and by the fork rule they add: sum $\text{grad}$ over the broadcast axes, back to the input's own shape. In $H=Z+\mathbf{b}$ with $Z$ of shape $(N,m)$ and a bias $\mathbf{b}$ of shape $(m,)$, $\text{grad}(\mathbf{b})$ is the vector of column sums of $\text{grad}(H)$, `G.sum(axis=0)` in NumPy.

::: {#exm-backpropagation-2 .example name="Gradient of a least squares objective"}

Let $X$ be an $n\times d$ data matrix, $\mathbf{y}\in\mathbb{R}^n$ the targets and $\mathcal O(\mathbf{w})=\lVert X\mathbf{w}-\mathbf{y}\rVert^2$. Build it as $\mathbf{p}=X\mathbf{w}$ (predictions), $\mathbf{r}=\mathbf{p}-\mathbf{y}$ (residuals), $\mathcal O=\mathbf{r}\cdot\mathbf{r}$. Backward: $\text{grad}(\mathbf{r})=2\mathbf{r}$, $\text{grad}(\mathbf{p})=2\mathbf{r}$ (subtracting a constant has derivative $1$), and $\text{grad}(\mathbf{w})=X^{\mathsf T}(2\mathbf{r})=2X^{\mathsf T}(X\mathbf{w}-\mathbf{y})$. Setting this to zero gives the normal equations of @thm-least-squares-normal-equations.

:::

Libraries such as PyTorch (@sec-ai-deep-learning-pytorch) and JAX build the graph by themselves while the forward pass runs. A value that is detached from the graph, or computed with gradients switched off, is treated as a constant and passes nothing back.
