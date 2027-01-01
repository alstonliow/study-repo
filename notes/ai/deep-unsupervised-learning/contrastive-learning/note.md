---
title: "Self-Supervised and Contrastive Representation Learning"
sources: [cs231na-3]
requires: [ai/convolutional-networks/transfer-learning, ai/sequence-models/vision-transformers]
aliases: [ai/unsupervised-learning/contrastive-learning]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-21 from Stanford CS231n Assignment 3 (self-supervised learning with SimCLR; CLIP and DINO: contrastive image–text training, zero-shot classification, retrieval, self-distillation), in our own wording; the two propositions and their proofs are our own. This note also fills the representation-learning chapter that the CS229 integration left to the deep learning courses. -->

<!-- Repaired 2027-01-01: the weighted nearest-neighbour check and the CIFAR encoder from the evaluation and model code of Assignment 3, in our own words; DINO written out with its formulas; runs in example.md; the remark written as prose. -->

Labels are expensive; images and text are not. *Self-supervised learning* trains a network on a task built from unlabelled data alone, and keeps the network as a feature extractor for other tasks (@def-transfer-learning). *Contrastive* methods build the task from pairs: two views that belong together (a *positive pair*) should get similar representations, and views that do not (*negatives*) dissimilar ones.

::: {#def-cosine-similarity .definition name="Cosine similarity and temperature"}

The *cosine similarity* of nonzero vectors is $\operatorname{sim}(\mathbf{u},\mathbf{v})=\mathbf{u}\cdot\mathbf{v}/(\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert)\in[-1,1]$. Contrastive losses divide similarities by a *temperature* $\tau>0$ before a softmax (@def-softmax); a small $\tau$ makes the softmax sharper.

:::

::: {#def-simclr .definition name="SimCLR and the NT-Xent loss"}

*SimCLR* takes a minibatch of $N$ images, applies two random augmentations (random resized crop, horizontal flip, colour jitter, random greyscale) to each, and obtains $2N$ views $\tilde{\mathbf{x}}_1,\dots,\tilde{\mathbf{x}}_{2N}$, numbered so that views $k$ and $k+N$ come from the same image. An encoder $f$ gives representations $\mathbf{h}_k=f(\tilde{\mathbf{x}}_k)$ and a small MLP *projection head* $g$ gives $\mathbf{z}_k=g(\mathbf{h}_k)$. With $s_{ik}=\operatorname{sim}(\mathbf{z}_i,\mathbf{z}_k)/\tau$, the loss of the ordered positive pair $(i,j)$ is

$$
\ell(i,j)=-\log\frac{e^{s_{ij}}}{\sum_{k\ne i}e^{s_{ik}}},\qquad L=\frac{1}{2N}\sum_{k=1}^{N}\bigl(\ell(k,k+N)+\ell(k+N,k)\bigr).
$$

After training, $g$ is discarded and $f$ is the feature extractor. @exm-contrastive-learning-simclr computes $L$ for two images.

:::

::: {#fig-contrastive-learning-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[faint] (0.0,0.0) rectangle (0.5,0.5);
\node[lab,tick] at (0.25,0.25) {$-\infty$};
\draw[cell frame] (0.5,0.0) rectangle (1.0,0.5);
\draw[cell frame] (1.0,0.0) rectangle (1.5,0.5);
\draw[hl cell] (1.5,0.0) rectangle (2.0,0.5);
\draw[cell frame] (2.0,0.0) rectangle (2.5,0.5);
\draw[cell frame] (2.5,0.0) rectangle (3.0,0.5);
\node[lab,tick,anchor=east] at (-0.05,0.25) {$1$};
\node[lab,tick,anchor=south] at (0.25,0.52) {$1$};
\draw[cell frame] (0.0,-0.5) rectangle (0.5,0.0);
\draw[faint] (0.5,-0.5) rectangle (1.0,0.0);
\node[lab,tick] at (0.75,-0.25) {$-\infty$};
\draw[cell frame] (1.0,-0.5) rectangle (1.5,0.0);
\draw[cell frame] (1.5,-0.5) rectangle (2.0,0.0);
\draw[hl cell] (2.0,-0.5) rectangle (2.5,0.0);
\draw[cell frame] (2.5,-0.5) rectangle (3.0,0.0);
\node[lab,tick,anchor=east] at (-0.05,-0.25) {$2$};
\node[lab,tick,anchor=south] at (0.75,0.52) {$2$};
\draw[cell frame] (0.0,-1.0) rectangle (0.5,-0.5);
\draw[cell frame] (0.5,-1.0) rectangle (1.0,-0.5);
\draw[faint] (1.0,-1.0) rectangle (1.5,-0.5);
\node[lab,tick] at (1.25,-0.75) {$-\infty$};
\draw[cell frame] (1.5,-1.0) rectangle (2.0,-0.5);
\draw[cell frame] (2.0,-1.0) rectangle (2.5,-0.5);
\draw[hl cell] (2.5,-1.0) rectangle (3.0,-0.5);
\node[lab,tick,anchor=east] at (-0.05,-0.75) {$3$};
\node[lab,tick,anchor=south] at (1.25,0.52) {$3$};
\draw[hl cell] (0.0,-1.5) rectangle (0.5,-1.0);
\draw[cell frame] (0.5,-1.5) rectangle (1.0,-1.0);
\draw[cell frame] (1.0,-1.5) rectangle (1.5,-1.0);
\draw[faint] (1.5,-1.5) rectangle (2.0,-1.0);
\node[lab,tick] at (1.75,-1.25) {$-\infty$};
\draw[cell frame] (2.0,-1.5) rectangle (2.5,-1.0);
\draw[cell frame] (2.5,-1.5) rectangle (3.0,-1.0);
\node[lab,tick,anchor=east] at (-0.05,-1.25) {$4$};
\node[lab,tick,anchor=south] at (1.75,0.52) {$4$};
\draw[cell frame] (0.0,-2.0) rectangle (0.5,-1.5);
\draw[hl cell] (0.5,-2.0) rectangle (1.0,-1.5);
\draw[cell frame] (1.0,-2.0) rectangle (1.5,-1.5);
\draw[cell frame] (1.5,-2.0) rectangle (2.0,-1.5);
\draw[faint] (2.0,-2.0) rectangle (2.5,-1.5);
\node[lab,tick] at (2.25,-1.75) {$-\infty$};
\draw[cell frame] (2.5,-2.0) rectangle (3.0,-1.5);
\node[lab,tick,anchor=east] at (-0.05,-1.75) {$5$};
\node[lab,tick,anchor=south] at (2.25,0.52) {$5$};
\draw[cell frame] (0.0,-2.5) rectangle (0.5,-2.0);
\draw[cell frame] (0.5,-2.5) rectangle (1.0,-2.0);
\draw[hl cell] (1.0,-2.5) rectangle (1.5,-2.0);
\draw[cell frame] (1.5,-2.5) rectangle (2.0,-2.0);
\draw[cell frame] (2.0,-2.5) rectangle (2.5,-2.0);
\draw[faint] (2.5,-2.5) rectangle (3.0,-2.0);
\node[lab,tick] at (2.75,-2.25) {$-\infty$};
\node[lab,tick,anchor=east] at (-0.05,-2.25) {$6$};
\node[lab,tick,anchor=south] at (2.75,0.52) {$6$};
\end{tikzpicture}
\end{center}
```

The similarity matrix of one SimCLR step with $N=3$ images, six views. Row $i$ is a softmax classification whose correct class is the other view of the same image (highlighted, column $i\pm3$); the diagonal is excluded.

:::

Each $\ell(i,j)$ is a cross entropy loss (@def-cross-entropy-loss) for a $(2N-1)$-way classification: among all other views in the batch, pick the one that came from the same image. The augmentations decide what the representation must ignore (position, scale, colour), and the negatives keep it from mapping everything to one point.

```{=latex}
\begin{algorithm}
\caption{One SimCLR training step}
\begin{algorithmic}
\INPUT minibatch of $N$ images, augmentation distribution, encoder $f$, head $g$, temperature $\tau$
\OUTPUT updated $f$ and $g$
\FOR{each image $\mathbf{x}_k$, $k=1,\dots,N$}
    \STATE draw two augmentations; $\tilde{\mathbf{x}}_k,\tilde{\mathbf{x}}_{k+N}\gets$ the two views of $\mathbf{x}_k$
\ENDFOR
\STATE $\mathbf{z}_i\gets g(f(\tilde{\mathbf{x}}_i))$ for $i=1,\dots,2N$
\STATE $S_{ik}\gets\operatorname{sim}(\mathbf{z}_i,\mathbf{z}_k)/\tau$ for all $i,k$; set $S_{ii}\gets-\infty$
\STATE $L\gets$ mean over $i$ of the cross entropy of row $i$ of $S$ with target column $i\pm N$
\STATE take a gradient step on $L$ in the parameters of $f$ and $g$
\end{algorithmic}
\end{algorithm}
```

::: {#prp-nt-xent-batch-size .proposition name="The best possible loss depends on the batch size"}

For every choice of the $\mathbf{z}_k$, $\ell(i,j)\ge\log\bigl(1+(2N-2)e^{-2/\tau}\bigr)$.

:::

::: {.proof}

1. Cosine similarities lie in $[-1,1]$, so $e^{s_{ij}}\le e^{1/\tau}$ and each of the $2N-2$ negative terms satisfies $e^{s_{ik}}\ge e^{-1/\tau}$.
2. Hence $\dfrac{e^{s_{ij}}}{e^{s_{ij}}+\sum_{k\ne i,j}e^{s_{ik}}}\le\dfrac{e^{1/\tau}}{e^{1/\tau}+(2N-2)e^{-1/\tau}}$, since $a/(a+b)$ increases in $a$ and decreases in $b$.
3. Taking $-\log$ gives $\ell(i,j)\ge\log\bigl(1+(2N-2)e^{-2/\tau}\bigr)$.

:::

SimCLR is trained with batches of thousands of images.

A quick check of $f$ without training anything more is *weighted nearest neighbours* (@def-k-nearest-neighbors). Take the $k$ labelled training codes most similar to a test code. Give class $c$ the score $\sum e^{\operatorname{sim}/\tau}$, summed over those of the $k$ with label $c$, and predict the class with the largest score. For $32\times32$ images, CS231n takes a ResNet-50 as $f$ with a $3\times3$ first convolution and no max pooling, so that the small image is not shrunk too early.

::: {#def-clip .definition name="CLIP"}

*CLIP* trains an image encoder $f$ (a ViT or ResNet) and a text encoder $g$ (a transformer) on $N$ image–caption pairs per minibatch. With normalized embeddings $\mathbf{u}_i=f(\text{image}_i)/\lVert f(\text{image}_i)\rVert$ and $\mathbf{v}_j=g(\text{text}_j)/\lVert g(\text{text}_j)\rVert$ and the $N\times N$ matrix $S_{ij}=\mathbf{u}_i\cdot\mathbf{v}_j/\tau$, the loss is the average of two cross entropy losses: each row of $S$ should classify its image's own caption, and each column its caption's own image,

$$
L=\frac{1}{2N}\sum_{i=1}^{N}\Bigl(-\log\operatorname{softmax}(S_{i,:})_i-\log\operatorname{softmax}(S_{:,i})_i\Bigr).
$$

@exm-contrastive-learning-clip computes it for three pairs.

:::

::: {#def-zero-shot-classification .definition name="Zero-shot classification"}

Given class names $c_1,\dots,c_K$, a *zero-shot classifier* built from CLIP embeds a text for each class (for example "a photo of a $c_k$") as $\mathbf{v}_k$, and assigns an image with embedding $\mathbf{u}$ to $\arg\max_k\mathbf{u}\cdot\mathbf{v}_k$. *Text-to-image retrieval* ranks images by the same similarity with a query text.

:::

No image of the target classes is needed to build the classifier, which makes CLIP features useful for any label set.

CLIP and SimCLR need negatives. DINO learns without them: one network learns to predict what a slowly changing copy of itself says about another view of the same image.

::: {#def-dino .definition name="DINO: self-distillation without labels"}

*DINO* has a *student* with weights $\theta_s$ and a *teacher* with weights $\theta_t$, of the same architecture. They give logits $\mathbf a_s(\mathbf x),\mathbf a_t(\mathbf x)\in\mathbb R^K$. With temperatures $\tau_s>\tau_t$ (the teacher's output is sharper) and a *centre* $\mathbf c\in\mathbb R^K$, set
$$
\begin{aligned}
P_s&=\operatorname{softmax}\bigl(\mathbf a_s(\mathbf x'')/\tau_s\bigr),\\
P_t&=\operatorname{softmax}\bigl((\mathbf a_t(\mathbf x')-\mathbf c)/\tau_t\bigr).
\end{aligned}
$$

The loss for two *different* views $\mathbf x'\ne\mathbf x''$ of one image is the cross entropy (@def-cross-entropy) $-\sum_kP_{t,k}\log P_{s,k}$. The teacher sees only large crops, the student also small ones; the loss is averaged over all such pairs $(\mathbf x',\mathbf x'')$. The usual start is $\theta_t=\theta_s$ and $\mathbf c=\mathbf 0$.

1. $\theta_s$ takes a gradient step on the loss; no gradient goes through $P_t$.
2. $\theta_t\gets\lambda\theta_t+(1-\lambda)\theta_s$, with $\lambda$ near $1$.
3. $\mathbf c\gets m\mathbf c+(1-m)\,\operatorname{mean}_{\text{batch}}\mathbf a_t(\mathbf x')$, a running mean of the teacher's logits.

:::

<!-- TODO source: the DINO formulas (loss, centring, teacher update) follow Caron et al., "Emerging Properties in Self-Supervised Vision Transformers", 2021; not in raw/ and no resource yet. Added 2027-01-01 in our own words. -->

@exm-contrastive-learning-dino computes one loss.

Without negatives, a trivial solution maps every image to the same output. DINO avoids it by combining centring, which pushes the teacher away from always choosing one dimension, with sharpening, which pushes it away from the uniform output; the moving-average teacher makes the targets change slowly.
