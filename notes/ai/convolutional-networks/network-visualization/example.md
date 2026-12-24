<!-- Added 2026-12-25 (path stage 3): a run with numbers of our own, computed by a script. -->

::: {#exm-network-visualization-saliency .example name="Saliency and class visualization on a tiny network" level="easy"}

*Problem:* A network with two classes is small enough to follow by hand: an image $I$ of shape $3\times1\times2$ (channels, height, width), flattened channel by channel, goes through $\mathbf{z}=W_1I+\mathbf{b}_1$ and $\mathbf{s}=W_2\max(\mathbf{z},0)$, with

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

and pixel values lie in $[0,1]$. Compute the saliency map for class 1, then two steps of class visualization for class 1 from $I$, with $\alpha=0.1$ and $\lambda=0.5$.

*Solution:*

1. Forward: $\mathbf{z}=(1.92,0.5,-1.68)$, $\mathbf{s}=(1.42,1)$.

2. Backward from $s_1$ (not from the probability): the gradient of $\mathbf{z}$ is the first row of $W_2$ times the mask $[\mathbf{z}>0]$, that is $(1,-1,0)$, and $\nabla_Is_1=W_1^{\mathsf T}(1,-1,0)^{\mathsf T}$:

$$
\nabla_Is_1=\begin{pmatrix}2&-2\\3&1\\-1&-1\end{pmatrix}.
$$

3. The saliency of a pixel is the largest absolute value over the three channels: $M=(3,\;2)$.

4. Class visualization repeats $I\gets I+\alpha(\nabla_Is_1-2\lambda I)$, here $I+0.1\,(\nabla_Is_1-I)$, then clips to $[0,1]$. In the tables an entry is (channel, pixel), *grad* is $\nabla_Is_1$, *new* is the value before clipping and *clip* the value after it. Step 2 starts from the *clip* column of step 1.

**Step 1**, with $\mathbf{z}=(1.92,0.5,-1.68)$:

| entry | grad | new | clip |
|---|---|---|---|
| (1, 1) | 2 | 1.01 | 1 |
| (1, 2) | −2 | −0.02 | 0 |
| (2, 1) | 3 | 0.66 | 0.66 |
| (2, 2) | 1 | 0.118 | 0.118 |
| (3, 1) | −1 | 0.17 | 0.17 |
| (3, 2) | −1 | 0.44 | 0.44 |

After the step $s_1=2.288$.

**Step 2**, with $\mathbf{z}=(2.288,-0.9,-1.102)$:

| entry | grad | new | clip |
|---|---|---|---|
| (1, 1) | 2 | 1.1 | 1 |
| (1, 2) | −1 | −0.1 | 0 |
| (2, 1) | 0 | 0.594 | 0.594 |
| (2, 2) | 1 | 0.2062 | 0.2062 |
| (3, 1) | 1 | 0.253 | 0.253 |
| (3, 2) | 0 | 0.396 | 0.396 |

After the step $s_1=2.459$.

5. The score rose from $1.42$ to $2.459$, and the penalized objective $s_1-\lambda\lVert I\rVert^2$ from $0.690$ to $1.452$ and then $1.651$. The gradient changed between the steps because a hidden unit switched off: $z_2$ became negative.

:::
