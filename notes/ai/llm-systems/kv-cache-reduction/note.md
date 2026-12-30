---
title: "Shrinking the KV Cache: MQA, GQA, MLA and Local Attention"
sources: [cs336-10]
requires: [ai/llm-systems/inference-prefill-and-generation]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 10 (architecture changes that reduce the KV cache: grouped-query attention, multi-head latent attention, cross-layer attention, local attention), in our own wording; the size formulas and the Llama 2 13B comparison are our own computation. Accuracy comparisons in the lecture are not reproduced. -->

How can the KV cache be made smaller? Generation is memory-bound (@prp-generation-latency), and the cache grows with the batch and the context. Several architectures shrink it, hoping not to lose accuracy.

::: {#def-gqa .definition name="Multi-query and grouped-query attention"}

A layer has $N$ query heads. In *multi-head attention* (MHA) each has its own key and value head ($K=N$ key–value heads). In *multi-query attention* (MQA) all share one key–value head ($K=1$). In *grouped-query attention* (GQA) the query heads are split into $K$ groups of $N/K$, $1\le K\le N$, and the heads in a group share one key–value head. The queries are unchanged; only the keys and values are shared.

:::

::: {#prp-gqa-cache .proposition name="Cache reduction by GQA"}

By @prp-kv-cache-size the cache of a sequence is proportional to $K$, so GQA with $K$ key–value heads has a cache $N/K$ times smaller than MHA, and a generation step's attention intensity rises from $1$ to $N/K$ (@prp-generation-intensity). The parameters of the key and value projections also shrink by $N/K$.

:::

::: {#exm-gqa-llama .example name="Eight key–value heads"}

For the Llama 2 13B shape of @exm-llama-kv ($L=40$, $N=40$, $H=128$, bfloat16) with $K=8$ the cache is $2\cdot40\cdot8\cdot128\cdot2=163{,}840$ bytes per token instead of $819{,}200$, five times smaller. At $B=64$ and $S=1024$ the cache falls from $53.7$ GB to $10.7$ GB, so a larger batch fits.

:::

::: {#def-mla .definition name="Multi-head latent attention (MLA)"}

*Multi-head latent attention* projects the key and value information of a token, of size $NH$ per layer, down to a *latent* vector of $C\ll NH$ numbers, which is what is cached; keys and values are recomputed from it with up-projection matrices when needed. Because RoPE (@def-rope) does not commute with the up-projection, an extra part of dimension $64$ is cached for the rotary component. In DeepSeek-V2, as quoted in the lecture, $NH=16{,}384$ is reduced to $C=512$, so $576$ numbers per token and layer are cached, against $2\cdot16{,}384$ for MHA.

:::

Other methods reduce the cache along other axes. *Cross-layer attention* shares keys and values between layers, as GQA shares them between heads. *Local attention* lets a token attend only to a window of the last $w$ tokens, so the cache per layer is at most $w$ tokens whatever the context length, and stacking $\ell$ layers lets information travel about $\ell w$ tokens; accuracy can suffer, so models interleave a few global-attention layers with many local ones.

::: {#fig-kv-cache-reduction-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[lab, anchor=east] at (-0.2,0.0) {MHA, $K=40$};
\draw[hl cell] (0,-0.2) rectangle (8.19,0.2);
\node[lab, anchor=east] at (-0.2,-0.6) {GQA, $K=8$};
\draw[hl cell] (0,-0.8) rectangle (1.64,-0.4);
\node[lab, anchor=east] at (-0.2,-1.2) {MQA, $K=1$};
\draw[hl cell] (0,-1.4) rectangle (0.2,-1.0);
\node[lab] at (9.3,0.0) {819 KB};
\node[lab] at (2.8,-0.6) {164 KB};
\node[lab] at (1.3,-1.2) {20 KB};
\end{tikzpicture}
\end{center}
```

Cache per token for the Llama 2 13B shape under MHA, GQA with 8 groups and MQA (bar widths proportional to bytes)

:::
