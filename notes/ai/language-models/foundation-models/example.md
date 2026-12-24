<!-- Added 2026-12-25 (learning path, AI stage 5): a run with numbers of our own, computed by a script; our own wording, no course source. -->

::: {#exm-foundation-models-lora-step .example name="Two LoRA steps on one layer" level="easy"}

*Problem:* Train the layer $\mathbf{h}=W_0\mathbf{x}+\frac\alpha rBA\mathbf{x}$ of @def-lora on one input, with loss $L=\frac12\|\mathbf{h}-\mathbf{t}\|^2$, so that $g=\mathbf{h}-\mathbf{t}$. Take $r=1$, $\alpha=2$, $\eta=0.1$, $\mathbf{x}=(1,2,1)^{\mathsf T}$, $\mathbf{t}=(1,4)^{\mathsf T}$ and
$$
W_0=\begin{pmatrix}1&0&-1\\0&2&1\end{pmatrix},\qquad A=\begin{pmatrix}1&0.5&-0.5\end{pmatrix},\qquad B=\begin{pmatrix}0\\0\end{pmatrix}.
$$

*Solution:*

1. Here $s=\alpha/r=2$ and $W_0\mathbf{x}=(0,5)^{\mathsf T}$. Each step computes $u=A\mathbf{x}$, $\mathbf{h}=W_0\mathbf{x}+sBu$ and $g$, then $\partial L/\partial B=s\,g\,u$ and $\partial L/\partial A=s\,(B^{\mathsf T}g)\,\mathbf{x}^{\mathsf T}$, both from the old $A$ and $B$, and subtracts $\eta$ times them.
2. Two updates, then the loss after them. Vectors are written as rows.

| | step 1 | step 2 | after step 2 |
|:--|:--|:--|:--|
| $A$ | $(1,0.5,-0.5)$ | $(1,0.5,-0.5)$ | $(1.012,0.524,-0.488)$ |
| $B$ | $(0,0)$ | $(0.3,-0.3)$ | $(0.33,-0.33)$ |
| $u$ | $1.5$ | $1.5$ | $1.572$ |
| $\mathbf{h}$ | $(0,5)$ | $(0.9,4.1)$ | $(1.03752,3.96248)$ |
| $g$ | $(-1,1)$ | $(-0.1,0.1)$ | $(0.03752,-0.03752)$ |
| $L$ | $1$ | $0.01$ | $0.001408$ |
| $\partial L/\partial B$ | $(-3,3)$ | $(-0.3,0.3)$ | |
| $B^{\mathsf T}g$ | $0$ | $-0.06$ | |
| $\partial L/\partial A$ | $(0,0,0)$ | $(-0.12,-0.24,-0.12)$ | |

3. Merging gives the same output without $A$ and $B$:
$$
W_0+sBA=\begin{pmatrix}1.66792&0.34584&-1.32208\\-0.66792&1.65416&1.32208\end{pmatrix},
$$
and this matrix times $\mathbf{x}$ is $(1.03752,3.96248)^{\mathsf T}$.

:::
