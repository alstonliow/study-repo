---
title: "Inference: KV Cache, Prefill and Generation"
sources: [cs336-10]
requires: [ai/llm-systems/gpu-memory-and-arithmetic-intensity]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 10 (inference: workload, KV cache, arithmetic intensity of prefill and generation, latency and throughput), in our own wording; the formulas are derived here and the Llama 2 13B numbers were recomputed by a short program with our own assumptions (H100 bandwidth 3.35 TB/s, sequence length 1024, overheads ignored). -->

Inference runs a trained model to produce text, for users, for evaluation, for test-time compute and for sampling in reinforcement learning. Training is paid once; inference is paid on every request, so its cost matters. Three metrics are used: *time to first token* (TTFT), *latency* in seconds per generated token, and *throughput* in tokens per second over all requests.

::: {#def-kv-cache .definition name="KV cache, prefill and generation"}

Generating token $T+1$ needs the keys and values of all earlier tokens at every layer. Recomputing them for each new token costs $O(T^3)$ FLOPs in all, so they are stored: the *KV cache* holds, for every sequence, token, layer and key–value head, a key and a value vector of dimension $H$. Inference has two phases. In *prefill* the prompt of $S$ tokens is encoded in parallel, as in training, and fills the cache; in *generation* one new token per step is computed, reading the whole cache.

:::

::: {#prp-kv-cache-size .proposition name="Size of the KV cache"}

For a model with $L$ layers and $K$ key–value heads of dimension $H$, storing numbers of $b$ bytes, a sequence of $S$ tokens needs $2LKHb\,S$ bytes of cache (the factor $2$ is for keys and values).

:::

::: {#exm-llama-kv .example name="Llama 2 13B"}

With $L=40$, $K=40$ heads of dimension $H=128$ and bfloat16 ($b=2$), the cache takes $2\cdot40\cdot40\cdot128\cdot2=819{,}200$ bytes, $0.8$ MB, per token. A sequence of $1024$ tokens uses $0.84$ GB, about $3\%$ of the $26$ GB of the parameters (13 billion numbers in bfloat16).

:::

::: {#prp-generation-intensity .proposition name="Intensity of prefill and generation"}

Consider a batch of $B$ sequences. In the feed-forward layers every sequence uses the same weights, so one generation step is a product of a $B\times D$ matrix with the weights and has intensity $\approx B$ (@prp-matmul-intensity); in prefill the matrix has $B\,S$ rows and intensity $\approx BS$. In attention, each sequence reads its own cache of $S$ tokens and does $4SNH$ FLOPs in a layer for the $N$ query heads against $2SKHb$ bytes, so the intensity is about $N/K$ (equal to $1$ for $K=N$), whatever the batch size.

:::

::: {.proof}

1. For the feed-forward weights the matrix product of @prp-matmul-intensity has $B$ rows in generation (one token per sequence) and $BS$ rows in prefill, giving $I\approx B$ and $I\approx BS$.

2. In attention, one new query per head meets $S$ cached keys and $S$ cached values: $2SH$ FLOPs for $QK^{\mathsf T}$ and $2SH$ for the weighted sum per query head, $4SNH$ for $N$ heads.

3. The cache read is $2\cdot S\cdot K\cdot H\cdot b$ bytes, for $b=2$ equal to $4SKH$, and nothing in it is shared between sequences, so the batch size cancels: $I=4SNH/(4SKH)=N/K$.

:::

So prefill is compute-bound once $BS$ is large, but generation is memory-bound: its feed-forward layers need hundreds of concurrent requests to reach the ridge point, and attention cannot be helped by batching.

::: {#prp-generation-latency .proposition name="Latency and throughput of generation"}

If every step must read all the parameters ($P$ bytes) and the cache of every sequence ($B\,S\,c$ bytes, with $c$ the cache bytes per token), and memory bandwidth is $\beta$, a step takes at least
$$
t\ \ge\ \frac{P+B\,S\,c}{\beta},\qquad\text{so throughput}\le\frac{B}{t}\ \text{tokens/s.}
$$
Larger $B$ raises throughput (the parameters are read once for all sequences) and worsens latency, up to the memory capacity $P+BSc\le$ HBM size.

:::

::: {#exm-llama-latency .example name="Latency against throughput"}

Take Llama 2 13B ($P=26$ GB, $c=0.82$ MB) on an H100 ($\beta=3.35$ TB/s) with $S=1024$. At $B=1$ a step takes $\ge8.0$ ms, giving $125$ tokens/s. At $B=64$ the memory use is $79.7$ GB, just within $80$ GB, a step takes $\ge23.8$ ms (worse latency) and the throughput is up to $2{,}690$ tokens/s. At $B=256$ the memory would be $241$ GB and it no longer fits; the throughput bound would only reach $3{,}560$ tokens/s, with sharply diminishing gains. Running $M$ copies of the model on $M$ devices multiplies the throughput by $M$ without changing the latency.

:::

::: {#fig-inference-prefill-and-generation-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (0,0.9) rectangle (2.6,1.3);
\draw[hl cell] (2.6,0.9) rectangle (2.684,1.3);
\node[lab, anchor=east] at (-0.2,1.1) {$B=1$};
\draw[cell frame] (0,0.3) rectangle (2.6,0.7);
\draw[hl cell] (2.6,0.3) rectangle (7.97,0.7);
\node[lab, anchor=east] at (-0.2,0.5) {$B=64$};
\node[lab] at (1.3,1.55) {parameters, 26 GB};
\node[lab] at (4.8,0.0) {KV cache, 53.7 GB};
\draw[faint] (8.0,0.2) -- (8.0,1.4);
\node[lab] at (8.0,1.6) {80 GB};
\end{tikzpicture}
\end{center}
```

Memory in generation at sequence length $1024$ (Llama 2 13B): at $B=1$ the parameters dominate, at $B=64$ the cache is twice as large and the total reaches the 80 GB limit. Widths are proportional to gigabytes

:::
