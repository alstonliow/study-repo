<!-- Added 2026-12-25 (path stage 3): a run with numbers of our own, computed by a script. -->

::: {#exm-neural-networks-backward-pass .example name="One forward and backward pass" level="easy"}

*Problem:* A network with two inputs, two hidden ReLU units and two classes (@prp-mlp-backward) has

$$
\begin{gathered}
W_1=\begin{pmatrix}1&-1\\0&1\end{pmatrix},\ \mathbf{b}_1=\begin{pmatrix}1\\-1\end{pmatrix},\\
W_2=\begin{pmatrix}1&1\\0&-1\end{pmatrix},\ \mathbf{b}_2=\begin{pmatrix}0\\1\end{pmatrix}.
\end{gathered}
$$

The minibatch has two examples: $(1,2)$ of class 2 and $(2,-1)$ of class 1. Compute the loss and all gradients, then take one gradient step with $\eta=1$.

*Solution:*

1. Forward, one row per example: $Z_1=XW_1^{\mathsf T}+\mathbf{1}\mathbf{b}_1^{\mathsf T}$, $H_1=\max(Z_1,0)$, $Z_2=H_1W_2^{\mathsf T}+\mathbf{1}\mathbf{b}_2^{\mathsf T}$, then the softmax of each row.

2. The loss $J$ is the mean of the two losses, $(1.313+0.04859)/2=0.6809$.

3. Backward: $G_2=(P-Y)/2$; then $G_2W_2$ is multiplied by the mask $[Z_1>0]$. The first entry of $Z_1$ is exactly $0$, and its mask is $0$ (tie rule).

| quantity | example 1 | example 2 |
|---|---|---|
| input | (1, 2) | (2, −1) |
| row of $Z_1$ | (0, 1) | (4, −2) |
| row of $H_1$ | (0, 1) | (4, 0) |
| row of $Z_2$ | (1, 0) | (4, 1) |
| row of $P$ | (0.7311, 0.2689) | (0.9526, 0.04743) |
| loss | 1.313 | 0.04859 |
| row of $G_2$ | (0.3655, −0.3655) | (−0.02371, 0.02371) |
| row of $G_2W_2$ | (0.3655, 0.7311) | (−0.02371, −0.04743) |
| row of $G_1$ | (0, 0.7311) | (−0.02371, 0) |

4. The gradients are $G_\ell^{\mathsf T}H_{\ell-1}$ and the column sums of $G_\ell$:

$$
\begin{aligned}
dW_2&=\begin{pmatrix}-0.09485&0.3655\\0.09485&-0.3655\end{pmatrix},\\
d\mathbf{b}_2&=\begin{pmatrix}0.3418\\-0.3418\end{pmatrix},\\
dW_1&=\begin{pmatrix}-0.04743&0.02371\\0.7311&1.462\end{pmatrix},\\
d\mathbf{b}_1&=\begin{pmatrix}-0.02371\\0.7311\end{pmatrix}.
\end{aligned}
$$

5. After the step $\theta\gets\theta-d\theta$:

$$
\begin{aligned}
W_1&=\begin{pmatrix}1.047&-1.024\\-0.7311&-0.4621\end{pmatrix},\\
\mathbf{b}_1&=\begin{pmatrix}1.024\\-1.731\end{pmatrix},\\
W_2&=\begin{pmatrix}1.095&0.6345\\-0.09485&-0.6345\end{pmatrix},\\
\mathbf{b}_2&=\begin{pmatrix}-0.3418\\1.342\end{pmatrix}.
\end{aligned}
$$

The loss on the same minibatch is now $J=0.1065$.

:::
