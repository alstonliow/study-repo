---
title: "Semantic Segmentation"
sources: [cs231na-3]
requires: [ai/convolutional-networks/transfer-learning]
status: draft
---

<!-- Added 2027-01-01. The mean intersection over union and the U-shaped network follow code of Stanford CS231n Assignment 3, in our own words; the transposed convolution proposition, its proof and the numbers are our own. -->
<!-- TODO source: fully convolutional networks (Long, Shelhamer, Darrell 2015), U-Net (Ronneberger, Fischer, Brox 2015) and the Dice loss have no resource yet. -->

A classification network gives one answer for a whole image. How can a network give a class to *every pixel*, for example road, car or sky? The idea is to keep the picture's layout to the end: instead of one vector of $K$ class scores, the network outputs $K$ score maps of the size of the image, and each pixel takes the class whose map is largest there.

For a $2\times2$ image with the classes background ($0$) and object ($1$):

$$
S_0=\begin{pmatrix}2&0\\0&1\end{pmatrix},\quad
S_1=\begin{pmatrix}0&1\\3&1\end{pmatrix}
\ \Rightarrow\
\hat y=\begin{pmatrix}0&1\\1&0\end{pmatrix}.
$$

(In the last pixel the scores are equal, and the smaller class number wins.)

::: {#def-semantic-segmentation .definition name="Semantic segmentation"}

Given an image of height $H$ and width $W$, *semantic segmentation* predicts a class $y_{ij}\in\{0,\dots,K-1\}$ for every pixel. The network outputs scores $S$ of shape $K\times H\times W$, and the prediction is $\hat y_{ij}=\arg\max_cS_{c,i,j}$. The training loss is the cross entropy (@def-cross-entropy-loss) averaged over the pixels,
$$
L=-\frac1{HW}\sum_{i,j}\log p_{ij,\,y_{ij}},
$$
where $p_{ij}=\operatorname{softmax}(S_{:,i,j})$ (@def-softmax).

:::

So training is softmax classification done $HW$ times with shared weights, and $\partial L/\partial S_{c,i,j}=(p_{ij,c}-[y_{ij}=c])/HW$ (@thm-cross-entropy-gradient). Objects of the same class are not told apart: two cars that touch form one region.

A classification network (@def-transfer-learning) shrinks its feature maps by pooling and strides. This lets each unit see a large part of the image, but loses the exact positions. To segment, replace its final fully connected layers by a $1\times1$ convolution with $K$ filters (@def-convolutional-layer), which gives $K$ small score maps, and then make them large again.

::: {#def-upsampling .definition name="Upsampling"}

*Upsampling* by $2$ turns an $h\times w$ map into a $2h\times 2w$ map with fixed weights. *Nearest neighbour* upsampling copies each entry into a $2\times2$ block. *Bilinear* upsampling interpolates linearly, first along rows and then along columns. With pixels taken as small squares (one common convention), a row $(a,b)$ becomes
$$
\Bigl(a,\ \tfrac{3a+b}4,\ \tfrac{a+3b}4,\ b\Bigr).
$$

:::

Upsampling can also be learnt. A convolution is linear, so on the flattened input it is $\mathbf y=M\mathbf x$ for a matrix $M$, and $M$ has fewer rows than columns when the map shrinks. Its transpose maps the small shape back to the large one.

::: {#def-transposed-convolution .definition name="Transposed convolution"}

Let $\mathbf y=M\mathbf x$ be the convolution with an $F\times F$ filter $W$, stride $S$ and padding $P$, one channel in and one out, of an input of side $(h-1)S-2P+F$, so that $\mathbf y$ is $h\times h$. The *transposed convolution* with the same $W,S,P$ is the map $\mathbf z\mapsto M^{\mathsf T}\mathbf z$, where $\mathbf z$ has the shape of $\mathbf y$. The weights $W$ are learnt.

:::

It is not the inverse of the convolution: only the shapes are undone.

::: {#prp-transposed-convolution .proposition name="Transposed convolution adds scaled copies of the filter"}

For an $h\times h$ input $z$ and $P<F$, the transposed convolution is computed as follows. Start with a zero array of side $(h-1)S+F$. For each $(i,j)$, counted from $0$, add $z_{ij}W$ into the window whose top left corner is $(Si,Sj)$. Then remove $P$ rows or columns on each side. The output has side $(h-1)S-2P+F$.

:::

::: {.proof}

1. In $\mathbf y=M\mathbf x$, the row of $M$ for output $(i,j)$ holds the entries of $W$ at the places of its window, which starts at $(Si,Sj)$ in the padded input, and zeros elsewhere.
2. $(M^{\mathsf T}\mathbf z)_m=\sum_nM_{nm}z_n$. So output $n=(i,j)$ adds $z_{ij}W$ into its window.
3. The last window starts at $S(h-1)$ and has side $F$, so the padded array has side $S(h-1)+F$.
4. $M$ has no columns for the padded places, since they are not part of $\mathbf x$. Removing them takes $2P$ from the side.

:::

This is the same computation as the backward pass of a convolutional layer (@prp-conv-backward). @exm-semantic-segmentation-transposed does one by hand. With several channels, each output channel is the sum of such results over the input channels.

Upsampled score maps are blurry at object borders, because pooling has thrown the fine positions away. The early layers of the network still have them.

::: {#def-u-net .definition name="U-Net"}

A *U-Net* has an *encoder*, which halves the resolution several times (by pooling or strided convolution) while raising the number of channels, and a *decoder*, which mirrors it with upsampling or transposed convolutions. Each decoder level receives the encoder features of the same size through a *skip connection*, concatenated along the channels, and convolves the two together. A last $1\times1$ convolution gives the output maps.

:::

::: {#fig-semantic-segmentation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (e1) at (0,0) {$H$};
\node[box] (e2) at (1.2,-1.1) {$H/2$};
\node[hl box] (m) at (2.6,-2.2) {$H/4$};
\node[box] (d2) at (4.0,-1.1) {$H/2$};
\node[box] (d1) at (5.2,0) {$H$};
\draw[map] (e1) -- (e2);
\draw[map] (e2) -- (m);
\draw[map] (m) -- (d2);
\draw[map] (d2) -- (d1);
\draw[map, dashed] (e1) -- (d1);
\draw[map, dashed] (e2) -- (d2);
\node[tick, above] at (2.6,0) {copy};
\node[tick, above] at (2.6,-1.1) {copy};
\end{tikzpicture}
\end{center}
```

A U-Net with two levels. Labels give the height of the feature maps: down on the left, up on the right, and the skip connections (dashed) carry fine detail across.

:::

The same shape serves any task whose output is an image of the input's size, such as predicting the noise in a diffusion model (@def-ddpm). The encoder can be a pretrained backbone (@def-transfer-learning).

How good is a predicted label map? Counting correct pixels is misleading: if $95\%$ of the pixels are background, answering "background" everywhere scores $0.95$. One measures each class by its overlap instead.

::: {#def-mean-iou .definition name="Intersection over union and Dice score"}

For class $c$ let $P_c$ and $G_c$ be the sets of pixels predicted as $c$ and truly $c$. Then
$$
\begin{aligned}
\mathrm{IoU}_c&=\frac{|P_c\cap G_c|}{|P_c\cup G_c|},\\
\mathrm{Dice}_c&=\frac{2\,|P_c\cap G_c|}{|P_c|+|G_c|}.
\end{aligned}
$$
The *mean IoU* is the average of $\mathrm{IoU}_c$ over the classes. A class with $P_c\cup G_c$ empty is left out here; some code counts it as $0$.

:::

Since $|P_c\cup G_c|=|P_c|+|G_c|-|P_c\cap G_c|$, we get $\mathrm{Dice}_c=2\,\mathrm{IoU}_c/(1+\mathrm{IoU}_c)$, so the two rank predictions of one class in the same order.

```{=latex}
\begin{algorithm}
\caption{Mean IoU of one prediction}
\begin{algorithmic}
\INPUT true labels $y$, predicted labels $\hat y$, $K$ classes
\OUTPUT mean IoU
\STATE $I_c\gets0$ and $U_c\gets0$ for all $c$
\FOR{each pixel}
    \IF{$\hat y=y$}
        \STATE $I_y\gets I_y+1$; $U_y\gets U_y+1$
    \ELSE
        \STATE $U_y\gets U_y+1$; $U_{\hat y}\gets U_{\hat y}+1$
    \ENDIF
\ENDFOR
\RETURN mean of $I_c/U_c$ over the $c$ with $U_c>0$
\end{algorithmic}
\end{algorithm}
```

@exm-semantic-segmentation-iou runs it. Counts of pixels cannot be differentiated. The *soft Dice loss* of class $c$ replaces them by probabilities: with $p$ the predicted probability of class $c$ at a pixel and $g\in\{0,1\}$ the truth,
$$
L_c=1-\frac{2\sum pg}{\sum p+\sum g},
$$
with sums over the pixels. It is used instead of the cross entropy, or added to it, when a class covers few pixels.
