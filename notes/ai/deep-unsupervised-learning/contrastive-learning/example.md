<!-- Added 2027-01-01: runs with numbers of our own, computed by a script. -->

::: {#exm-contrastive-learning-simclr .example name="The SimCLR loss for two images" level="easy"}

*Problem:* Two images give four projections (@def-simclr), with views $k$ and $k+2$ from image $k$:

$$
\begin{aligned}
\mathbf z_1&=(1,0),&\mathbf z_2&=(0,1),\\
\mathbf z_3&=(0.8,0.6),&\mathbf z_4&=(-0.6,0.8).
\end{aligned}
$$

Compute the loss $L$ with $\tau=0.5$.

*Solution:*

1. All four vectors have length 1, so the cosine similarities are inner products: $\mathbf z_1\cdot\mathbf z_2=0$, $\mathbf z_1\cdot\mathbf z_3=0.8$, $\mathbf z_1\cdot\mathbf z_4=-0.6$, $\mathbf z_2\cdot\mathbf z_3=0.6$, $\mathbf z_2\cdot\mathbf z_4=0.8$, $\mathbf z_3\cdot\mathbf z_4=0$.
2. The entries $e^{s_{ik}}$, with $s_{ik}$ the similarity divided by $0.5$, are below. The diagonal is left out.

| $i$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | — | 1 | 4.953 | 0.3012 |
| 2 | 1 | — | 3.32 | 4.953 |
| 3 | 4.953 | 3.32 | — | 1 |
| 4 | 0.3012 | 4.953 | 1 | — |

3. For each positive pair $(i,j)$, the denominator is the sum of row $i$, and $\ell=-\log$ of entry over sum.

| $(i,j)$ | entry | row sum | $\ell(i,j)$ |
|---|---|---|---|
| (1, 3) | 4.953 | 6.254 | 0.2333 |
| (2, 4) | 4.953 | 9.273 | 0.6271 |
| (3, 1) | 4.953 | 9.273 | 0.6271 |
| (4, 2) | 4.953 | 6.254 | 0.2333 |

4. $L$ is the mean of the four values, $0.4302$. The bound of @prp-nt-xent-batch-size for $N=2$ is $\log(1+2e^{-4})=0.03598$.

:::

::: {#exm-contrastive-learning-clip .example name="The CLIP loss for three pairs" level="easy"}

*Problem:* Three image–caption pairs have the unit embeddings (@def-clip)

$$
\begin{aligned}
\mathbf u_1,\mathbf u_2,\mathbf u_3&=(1,0),\ (0,1),\ (-1,0),\\
\mathbf v_1,\mathbf v_2,\mathbf v_3&=(0.8,0.6),\ (0,1),\ (-0.6,0.8).
\end{aligned}
$$

Compute the loss $L$ with $\tau=0.5$.

*Solution:*

1. $S_{ij}=\mathbf u_i\cdot\mathbf v_j/0.5$:

$$
S=\begin{pmatrix}1.6&0&-1.2\\1.2&2&1.6\\-1.6&0&1.2\end{pmatrix}.
$$

2. A softmax of each row classifies the captions for an image, and a softmax of each column classifies the images for a caption. Only the diagonal entries of the two results enter the loss.

| $i$ | row prob. | loss | column prob. | loss |
|---|---|---|---|---|
| 1 | 0.7919 | 0.2333 | 0.5844 | 0.5371 |
| 2 | 0.4718 | 0.7513 | 0.787 | 0.2395 |
| 3 | 0.7342 | 0.309 | 0.3872 | 0.9488 |

3. $L$ is the mean of the six losses, $0.5032$.

:::

::: {#exm-contrastive-learning-dino .example name="One DINO loss and centre update" level="easy"}

*Problem:* With $K=3$ outputs (@def-dino), the student's logits on one view are $\mathbf a_s=(0.2,0.1,0)$ and the teacher's logits on another view are $\mathbf a_t=(0.3,0.1,0.05)$. The centre is $\mathbf c=(0.1,0.1,0.05)$, $\tau_s=0.1$, $\tau_t=0.05$ and $m=0.9$. The batch is this one view. Compute the loss, its gradient in $\mathbf a_s$ and the new centre.

*Solution:*

1. Teacher: $(\mathbf a_t-\mathbf c)/\tau_t=(4,0,0)$, so $P_t=(0.9647,\,0.01767,\,0.01767)$.
2. Student: $\mathbf a_s/\tau_s=(2,1,0)$, so $P_s=(0.6652,\,0.2447,\,0.09003)$.
3. The loss is $-\sum_kP_{t,k}\log P_{s,k}=0.4606$.
4. $P_t$ is a constant, so the gradient is $(P_s-P_t)/\tau_s=(-2.994,\,2.271,\,0.7236)$ (@thm-cross-entropy-gradient, with the factor $1/\tau_s$ from the chain rule).
5. The new centre is $0.9\,\mathbf c+0.1\,\mathbf a_t=(0.12,\,0.1,\,0.05)$. It is used from the next step on.

:::
