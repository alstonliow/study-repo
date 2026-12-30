---
title: "Serving: Continuous Batching and Paged Attention"
sources: [cs336-10]
requires: [ai/llm-systems/inference-prefill-and-generation]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 10 (handling dynamic workloads: iteration-level scheduling, selective batching, PagedAttention in vLLM), in our own wording; the fragmentation count and the figure are our own. -->

How does a server batch requests that arrive at different times and have different lengths, without wasting memory? Training sees a dense block of tokens, a batch of sequences of equal length. A server sees a ragged stream: requests arrive at different times, have different prompt lengths, finish after different numbers of tokens, and often share a prefix (a system prompt, or several samples for one prompt). Batching is needed for throughput (@prp-generation-latency), so the system must batch such a stream.

::: {#def-continuous-batching .definition name="Iteration-level scheduling and selective batching"}

*Iteration-level scheduling* (continuous batching) decides the batch after every generation step instead of every request: finished sequences leave at once and waiting requests join at the next step, so no request waits for a whole batch to finish. *Selective batching* handles unequal lengths without padding: the operations that treat tokens independently (projections, feed-forward layers) run on all tokens of all sequences concatenated into one matrix of shape $(\sum_i T_i)\times D$, and attention, which depends on each sequence's own cache, is computed sequence by sequence.

:::

::: {#def-paged-attention .definition name="Paged attention"}

*Paged attention* stores the KV cache of a sequence in fixed-size *blocks* of $b$ tokens (for example $b=16$) that need not be contiguous in memory, and keeps for each sequence a table from its logical blocks to physical ones, as an operating system does with pages. Blocks are allocated as the sequence grows. Sequences that share a prefix point to the same physical blocks; a block shared by several sequences is copied only when one of them writes into it (*copy-on-write*).

:::

::: {#prp-paging-waste .proposition name="Memory waste of paged attention"}

Reserving a contiguous area for the maximum length $M$ wastes $M-n$ token slots for a sequence of current length $n$ (internal fragmentation, plus external fragmentation between areas). With blocks of $b$ tokens the waste is at most $b-1$ slots per sequence, independent of $M$.

:::

::: {.proof}

1. A sequence of $n$ tokens occupies $\lceil n/b\rceil$ blocks, that is $b\lceil n/b\rceil$ slots.

2. The unused part of the last block is $b\lceil n/b\rceil-n\le b-1$.

3. No area is reserved for future tokens, and blocks are interchangeable, so there is no external fragmentation.

:::

For $M=2048$, $n=300$ and $b=16$, contiguous reservation wastes $1748$ slots ($85\%$ of the reservation), paging at most $15$. The saved memory allows a larger batch, hence more throughput, and prefix sharing stores a common system prompt once.

::: {#fig-continuous-batching-and-paged-attention-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab, anchor=east] at (-0.2,0.28) {blocks};
\foreach \i/\s in {0/hl cell,1/hl cell,2/cell frame,3/hl cell,4/cell frame,5/hl cell,6/cell frame}{
  \draw[\s] (\i*0.8,0) rectangle (\i*0.8+0.8,0.56);}
\node[tick] at (0.4,0.28) {A1};
\node[tick] at (1.2,0.28) {A2};
\node[tick] at (2.0,0.28) {--};
\node[tick] at (2.8,0.28) {B2};
\node[tick] at (3.6,0.28) {--};
\node[tick] at (4.4,0.28) {A3};
\node[tick] at (5.2,0.28) {--};
\node[lab, anchor=east] at (-0.2,-1.2) {tables};
\node[box] at (1.2,-1.2) {A: 0, 1, 5};
\node[box] at (4.2,-1.2) {B: 0, 3};
\node[lab] at (2.8,1.0) {block 0 (A1) is shared by A and B (copy-on-write)};
\end{tikzpicture}
\end{center}
```

Two sequences A and B share the prefix block 0; each other block belongs to one sequence and the blocks of A are not contiguous

:::
