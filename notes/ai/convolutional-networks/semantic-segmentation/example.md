<!-- Added 2027-01-01: runs with numbers of our own, computed by a script. -->

::: {#exm-semantic-segmentation-iou .example name="Mean IoU of a small prediction" level="easy"}

*Problem:* The true labels $G$ and the predicted labels $P$ of a $4\times4$ image with three classes are

$$
G=\begin{pmatrix}0&0&0&0\\0&1&1&0\\0&1&1&0\\0&0&2&2\end{pmatrix},\quad
P=\begin{pmatrix}0&0&0&0\\0&1&1&1\\0&0&1&0\\0&0&2&0\end{pmatrix}.
$$

Compute the IoU and Dice score of each class, the mean IoU and the pixel accuracy (@def-mean-iou).

*Solution:*

1. Count for each class the predicted pixels $|P_c|$, the true pixels $|G_c|$, and the pixels in both. The union is $|P_c|+|G_c|$ minus that.

| $c$ | pred. | true | both | union |
|---|---|---|---|---|
| 0 | 11 | 10 | 9 | 12 |
| 1 | 4 | 4 | 3 | 5 |
| 2 | 1 | 2 | 1 | 2 |

2. Divide.

| $c$ | IoU | Dice |
|---|---|---|
| 0 | 0.75 | 0.8571 |
| 1 | 0.6 | 0.75 |
| 2 | 0.5 | 0.6667 |

3. The mean IoU is $(0.75+0.6+0.5)/3=0.6167$.
4. $13$ of the $16$ pixels are right, so the pixel accuracy is $0.8125$. It is higher because the large class $0$ is the easy one.

:::

::: {#exm-semantic-segmentation-transposed .example name="A transposed convolution by hand" level="easy"}

*Problem:* Apply the transposed convolution (@def-transposed-convolution) with stride $S=2$ and padding $P=0$, and then with $P=1$, to

$$
z=\begin{pmatrix}1&2\\3&0\end{pmatrix},\qquad
W=\begin{pmatrix}1&0&-1\\0&2&0\\1&0&1\end{pmatrix}.
$$

*Solution:*

1. By @prp-transposed-convolution, the array has side $(2-1)\cdot2+3=5$.
2. Add $z_{00}W=W$ at corner $(0,0)$, then $2W$ at $(0,2)$, then $3W$ at $(2,0)$. The last entry $z_{11}=0$ adds nothing. Where windows overlap, the entries add.
3. The result for $P=0$ is

$$
\begin{pmatrix}1&0&1&0&-2\\0&2&0&4&0\\4&0&0&0&2\\0&6&0&0&0\\3&0&3&0&0\end{pmatrix}.
$$

4. For $P=1$, remove the outer ring. The side is $5-2=3$:

$$
\begin{pmatrix}2&0&4\\0&0&0\\6&0&0\end{pmatrix}.
$$

:::
