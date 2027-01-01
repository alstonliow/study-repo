---
title: "Tensor and Pipeline Parallelism"
sources: [cs336-8]
requires: [ai/llm-systems/collective-communication-and-data-parallelism]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 8 (tensor parallelism and pipeline parallelism on a deep MLP, pipeline bubbles), in our own wording; the column/row split proof and the bubble count are our own. Only the strategies are described; overlap of communication and computation is not covered. -->

How can a model that is too large for one device be trained on several? Data parallelism (@def-data-parallelism) copies the model. When the model is too large, it is split: by width (tensor parallelism here, or expert parallelism in a mixture of experts, @def-mixture-of-experts) or by depth (pipeline parallelism). Each choice trades memory for communication.

::: {#def-tensor-parallelism .definition name="Tensor parallelism"}

In *tensor parallelism* each rank holds a slice of every layer's weight matrices and all ranks process the same input. For the feed-forward block $Y=\phi(XW_1)\,W_2$ with $W_1\in\mathbb R^{D\times F}$ and $W_2\in\mathbb R^{F\times D}$, split $W_1=[W_1^{(1)}\ \cdots\ W_1^{(n)}]$ into $n$ blocks of columns and $W_2$ into $n$ blocks of rows $W_2^{(1)},\dots,W_2^{(n)}$. Rank $r$ computes $Y_r=\phi\bigl(XW_1^{(r)}\bigr)W_2^{(r)}$ and the outputs are summed by an all-reduce.

:::

::: {#prp-tensor-parallel-mlp .proposition name="The split gives the exact output"}

For an elementwise $\phi$, $\sum_{r=1}^nY_r=\phi(XW_1)\,W_2$, with a single all-reduce of a $B\times D$ matrix per block in the forward pass. The backward pass communicates too; it is not derived here.

:::

::: {.proof}

1. Columns of $W_1$ give columns of $XW_1$: $XW_1=[XW_1^{(1)}\ \cdots\ XW_1^{(n)}]$.

2. Because $\phi$ acts on each entry, $\phi(XW_1)=[\phi(XW_1^{(1)})\ \cdots\ \phi(XW_1^{(n)})]$, and no communication is needed to apply it.

3. A product of a column-blocked matrix with a row-blocked one is the sum of the block products: $\phi(XW_1)W_2=\sum_r\phi(XW_1^{(r)})W_2^{(r)}$.

4. The sum over ranks is an all-reduce. The attention heads are split in the same way, with the output projection split by rows.

:::

Two ranks with small matrices, to compare with a program, are @exm-tensor-and-pipeline-parallelism-two-ranks.

Each rank stores $1/n$ of the weights and does $1/n$ of the FLOPs, at the price of an all-reduce of the activations in every layer, so tensor parallelism is used inside a node, over fast NVLink.

::: {#def-pipeline-parallelism .definition name="Pipeline parallelism"}

In *pipeline parallelism* the layers are divided into $p$ consecutive *stages*, one per rank, and the batch is split into $m$ *microbatches*. A microbatch's activations pass from stage to stage; while stage $2$ works on microbatch $1$, stage $1$ starts microbatch $2$.

:::

::: {#prp-pipeline-bubble .proposition name="The pipeline bubble"}

If every stage takes one time unit per microbatch, a forward pass over $m$ microbatches through $p$ stages takes $m+p-1$ units, while each stage is busy for only $m$ of them. The fraction of idle time (the *bubble*) is
$$
\frac{p-1}{m+p-1},
$$
which decreases as $m$ grows.

:::

::: {.proof}

1. Microbatch $j$ ($j=1,\dots,m$) finishes stage $s$ at time $j+s-1$, because it waits for stage $s-1$ to finish it and for stage $s$ to finish microbatch $j-1$.

2. The last microbatch leaves the last stage at time $m+p-1$.

3. Each stage works on $m$ time units out of $m+p-1$, so the idle fraction is $(p-1)/(m+p-1)$.

:::

The time table of three stages and four microbatches is @exm-tensor-and-pipeline-parallelism-schedule.

For $p=4$ stages and $m=8$ microbatches the bubble is $3/11=27\%$; with $m=32$ it is $3/35=9\%$. Pipeline parallelism needs only point-to-point transfers of activations between neighbouring stages, so it is used across nodes.

What the splits save is memory per rank. With $N$ parameters, training with AdamW in float32 needs $16N$ bytes for parameters, gradients and moments (@prp-training-memory). Each rank holds all $16N$ under data parallelism, about $16N/n$ under tensor parallelism and $16N/p$ under pipeline parallelism with equal stages.

Take $L=12$, $d=768$, $d_{\text{ff}}=2048$ and $V=32{,}000$, so $N=134{,}105{,}856$ (@prp-transformer-flops), with $32$ sequences of $512$ tokens, bfloat16 activations and $4$ ranks. Data parallelism keeps $2.15$ GB per rank and sends $805$ MB per step (@prp-all-reduce on $536$ MB of float32 gradients).

Tensor parallelism keeps about $0.54$ GB per rank. One all-reduce of activations has $32\cdot512$ rows of $d$ numbers, $25.2$ MB, and costs $37.7$ MB per rank. With two sublayers and $12$ layers the forward pass alone has $24$ of them, $0.91$ GB per step, and the backward pass adds more.

::: {#fig-tensor-and-pipeline-parallelism-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab, anchor=east] at (-0.1,0.28) {stage 1};
\draw[hl cell] (0.0,0.0) rectangle (0.7,0.56);
\node[tick] at (0.35,0.28) {1};
\draw[hl cell] (0.7,0.0) rectangle (1.4,0.56);
\node[tick] at (1.05,0.28) {2};
\draw[hl cell] (1.4,0.0) rectangle (2.1,0.56);
\node[tick] at (1.75,0.28) {3};
\draw[hl cell] (2.1,0.0) rectangle (2.8,0.56);
\node[tick] at (2.45,0.28) {4};
\draw[cell frame] (2.8,0.0) rectangle (3.5,0.56);
\draw[cell frame] (3.5,0.0) rectangle (4.2,0.56);
\node[lab, anchor=east] at (-0.1,-0.32) {stage 2};
\draw[cell frame] (0.0,-0.6) rectangle (0.7,-0.04);
\draw[hl cell] (0.7,-0.6) rectangle (1.4,-0.04);
\node[tick] at (1.05,-0.32) {1};
\draw[hl cell] (1.4,-0.6) rectangle (2.1,-0.04);
\node[tick] at (1.75,-0.32) {2};
\draw[hl cell] (2.1,-0.6) rectangle (2.8,-0.04);
\node[tick] at (2.45,-0.32) {3};
\draw[hl cell] (2.8,-0.6) rectangle (3.5,-0.04);
\node[tick] at (3.15,-0.32) {4};
\draw[cell frame] (3.5,-0.6) rectangle (4.2,-0.04);
\node[lab, anchor=east] at (-0.1,-0.92) {stage 3};
\draw[cell frame] (0.0,-1.2) rectangle (0.7,-0.64);
\draw[cell frame] (0.7,-1.2) rectangle (1.4,-0.64);
\draw[hl cell] (1.4,-1.2) rectangle (2.1,-0.64);
\node[tick] at (1.75,-0.92) {1};
\draw[hl cell] (2.1,-1.2) rectangle (2.8,-0.64);
\node[tick] at (2.45,-0.92) {2};
\draw[hl cell] (2.8,-1.2) rectangle (3.5,-0.64);
\node[tick] at (3.15,-0.92) {3};
\draw[hl cell] (3.5,-1.2) rectangle (4.2,-0.64);
\node[tick] at (3.85,-0.92) {4};
\end{tikzpicture}
\end{center}
```

Forward schedule of a pipeline with $p=3$ stages and $m=4$ microbatches over $m+p-1=6$ time units; shaded cells show the microbatch being processed, empty cells are the bubble ($2/6$ of the time)

:::
