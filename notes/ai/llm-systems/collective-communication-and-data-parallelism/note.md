---
title: "Collective Communication and Data Parallelism"
sources: [cs336-8]
requires: [ai/llm-systems/gpu-memory-and-arithmetic-intensity]
status: draft
---

<!-- 2026-12-29: HBM bandwidth set to 3.35 TB/s as in the other notes on the H100 (lecture 8 writes 3.9). The ring indices are our own. -->

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 8 (collective operations, NCCL and torch.distributed, data parallelism on a deep MLP), in our own wording; the ring all-reduce cost and the equivalence theorem with proofs are our own. -->

How do several GPUs train one model, and how much must they send each other? A model or batch that does not fit on one GPU is spread over several. As on one GPU (@def-arithmetic-intensity), moving data is what costs; now the slow link is between GPUs (NVLink inside a node, about $900$ GB/s per H100, against $3.35$ TB/s for HBM; much slower across nodes), and the remedy is to replicate or shard data so that little has to be communicated.

::: {#def-collective-operations .definition name="Collective operations"}

A *collective operation* is a communication pattern over all $n$ *ranks* (devices; $n$ is the *world size*) that the programmer states at once, instead of managing individual messages. Each rank starts with a tensor $x_r$.

- *Broadcast*: one rank sends its tensor to all. *Scatter*: one rank splits its tensor into $n$ pieces and sends piece $r$ to rank $r$. *Gather*: the inverse of scatter. 
- *Reduce*: the elementwise sum (or another associative, commutative operation) $\sum_rx_r$ is delivered to one rank.
- *All-gather*: every rank ends with the concatenation of all the $x_r$.
- *Reduce-scatter*: the sum $\sum_rx_r$ is computed and split, so rank $r$ ends with piece $r$ of it.
- *All-reduce*: every rank ends with the full sum $\sum_rx_r$.

:::

::: {#prp-all-reduce .proposition name="All-reduce is reduce-scatter followed by all-gather"}

An all-reduce of tensors of $S$ bytes equals a reduce-scatter followed by an all-gather. On a ring of $n$ ranks, in which each rank sends only to its neighbour, each of the two phases takes $n-1$ steps of $S/n$ bytes, so every rank sends
$$
2\,\frac{n-1}{n}\,S\quad\text{bytes in all},
$$
less than $2S$ and almost independent of $n$.

:::

::: {.proof}

1. After a reduce-scatter, rank $r$ holds piece $r$ of the sum; an all-gather of the pieces gives every rank the whole sum. This is the definition of the all-reduce.

2. Number the ranks and pieces $0,\dots,n-1$, all indices mod $n$; rank $r$ sends to rank $r+1$. Each piece has $S/n$ bytes.

3. Reduce-scatter: in step $t=1,\dots,n-1$ rank $r$ sends its current piece $r-t+1$, and the receiver adds it to its own copy. After the last step rank $r$ holds the full sum of piece $r+1$. Renumbering the pieces gives the convention of @def-collective-operations.

4. All-gather: in step $t=1,\dots,n-1$ rank $r$ sends piece $r-t+2$, and the receiver overwrites its own copy. So the finished pieces travel round the ring and arrive everywhere.

5. Each of the $2(n-1)$ steps sends $S/n$ bytes per rank, in total $2(n-1)S/n$.

:::

A run on three ranks, message by message, is @exm-collective-communication-and-data-parallelism-ring.

::: {#def-data-parallelism .definition name="Data parallelism"}

In *data parallel* training every rank holds a full copy of the parameters and optimizer state, processes its own slice of the batch, computes the gradient on its slice, and the gradients are averaged by an all-reduce before every rank applies the same optimizer step.

:::

::: {#thm-data-parallel-equivalence .theorem name="Data parallel training equals large-batch training"}

Let a batch of $nm$ examples be split into $n$ slices of $m$ examples and let the loss be the mean of the per-example losses $\ell_j$. If rank $r$ computes $g_r=\frac1m\sum_{j\in\text{slice }r}\nabla\ell_j(\theta)$, then $\frac1n\sum_{r}g_r=\frac1{nm}\sum_{j}\nabla\ell_j(\theta)$, the gradient of the whole batch. Hence if all ranks start with the same parameters and use the same deterministic optimizer, they keep identical parameters at every step.

:::

::: {.proof}

1. Every example is in exactly one slice, so $\frac1n\sum_rg_r=\frac1{nm}\sum_{r}\sum_{j\in r}\nabla\ell_j$ is the full-batch mean gradient.

2. After the all-reduce (summing, then dividing by $n$) every rank holds this same gradient, so the same update is applied to the same parameters, and by induction on the steps the parameters stay equal.

3. The local losses differ between ranks; only the gradients are synchronised.

:::

Data parallelism needs one all-reduce of the $N$ gradient numbers per step, $2\frac{n-1}nS$ bytes per rank, with $S$ the gradient size, which can overlap with the backward pass. It divides the activations of a batch by $n$, but each rank still stores all parameters, gradients and optimizer state (@prp-training-memory). Dropping these copies is sharded data parallelism (@def-optimizer-state-sharding, @def-fsdp). Splitting the model itself is the subject of @def-tensor-parallelism and @def-pipeline-parallelism.

::: {#fig-collective-communication-and-data-parallelism-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \r/\x in {0/0,1/4.4,2/8.8}{
  \node[box] (g\r) at (\x,0) {$g_\r$};
  \node[hl box] (s\r) at (\x,-1.7) {$\frac13(g_0+g_1+g_2)$};
  \draw[map] (g\r) -- (s\r);}
\node[lab] at (11.6,-0.85) {all-reduce};
\node[lab, anchor=east] at (-1.2,0) {local};
\node[lab, anchor=east] at (-1.2,-1.7) {after};
\end{tikzpicture}
\end{center}
```

Three ranks start with different gradients of their own slices and end with the same averaged gradient

:::
