<!-- Added 2026-12-25 (path stage 3): a run with numbers of our own, computed by a script. -->

::: {#exm-adversarial-examples-fgsm .example name="One FGSM step flips the class" level="easy"}

*Problem:* In a network with two classes, an image $I$ of shape $3\times1\times2$ (channels, height, width), flattened channel by channel, goes through $\mathbf{z}=W_1I+\mathbf{b}_1$ and $\mathbf{s}=W_2\max(\mathbf{z},0)$, with

$$
\begin{aligned}
\text{rows of }W_1:\ &(2,-1,0,1,1,0),\\
&(0,1,-3,0,2,1),\\
&(-1,0,1,1,0,-2),\\
\mathbf{b}_1&=(0,\,0.3,\,0)^{\mathsf T},\\
W_2&=\begin{pmatrix}1&-1&2\\0&2&-1\end{pmatrix}.
\end{aligned}
$$

The pixels, one row per channel, are

$$
I=\begin{pmatrix}0.9&0.2\\0.4&0.02\\0.3&0.6\end{pmatrix}
$$

with values in $[0,1]$. The true class is 1. Take one FGSM step with $\varepsilon=0.05$ (@def-fgsm).

*Solution:*

1. Forward: $\mathbf{z}=(1.92,0.5,-1.68)$, $\mathbf{s}=(1.42,1)$, $\mathbf{p}=(0.6035,0.3965)$. The network is right, and the loss is $J=-\log0.6035=0.505$.

2. Backward to the input: $\partial J/\partial\mathbf{s}=\mathbf{p}-\mathbf{e}_1=(-0.3965,0.3965)$; multiplying by $W_2^{\mathsf T}$ and the mask $[\mathbf{z}>0]$ gives $\partial J/\partial\mathbf{z}=(-0.3965,1.19,0)$; multiplying by $W_1^{\mathsf T}$ gives

$$
\nabla_IJ=\begin{pmatrix}-0.793&1.586\\-3.569&-0.3965\\1.983&1.19\end{pmatrix}.
$$

3. Add $\varepsilon\operatorname{sign}(\nabla_IJ)$ and clip to $[0,1]$. The pixel $0.02-0.05$ is clipped to $0$:

$$
I'=\begin{pmatrix}0.85&0.25\\0.35&0\\0.35&0.65\end{pmatrix}.
$$

4. Forward again: $\mathbf{z}=(1.8,0.85,-1.8)$, $\mathbf{s}=(0.95,1.7)$, $\mathbf{p}=(0.3208,0.6792)$. The prediction is now class 2, and the loss rose to $1.137$, although no pixel moved by more than $0.05$.

:::
