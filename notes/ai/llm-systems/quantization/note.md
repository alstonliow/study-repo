---
title: "Quantization for Inference"
sources: [cs336-10]
requires: [ai/llm-systems/inference-prefill-and-generation]
status: draft
---

<!-- 2026-12-29: the 16 to 3 bits figure is in lecture 10; the remark on the factor 4 is our own arithmetic, the paper was not checked. The Llama latency numbers are our own. -->

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 10 (reducing precision, post-training quantization, outliers and LLM.int8(), activation-aware quantization, pruning), in our own wording; the error bound and the numerical example are our own. -->

How many bits does a stored number need? Since generation is memory-bound, fewer bits make it faster, if accuracy survives. Training keeps float32 for parameters and optimizer states; inference defaults to bfloat16 (2 bytes), and can go to 8 bits (fp8 or int8, 1 byte) or 4 bits (int4, half a byte).

::: {#def-absmax-quantization .definition name="Absmax integer quantization"}

To store a vector $x\in\mathbb R^n$ in int8, let $s=127/\max_i|x_i|$ be the *scale* and store $q_i=\operatorname{round}(s\,x_i)\in\{-127,\dots,127\}$ together with $s$. The dequantized value is $\hat x_i=q_i/s$. If $x=0$, store zeros.

:::

::: {#prp-quantization-error .proposition name="Quantization error"}

Every entry satisfies $|x_i-\hat x_i|\le\dfrac1{2s}=\dfrac{\max_j|x_j|}{254}$. The error scales with the largest entry, so one large entry makes all the others coarse.

:::

::: {.proof}

1. Rounding changes $s\,x_i$ by at most $\tfrac12$.

2. Dividing by $s$ gives $|x_i-\hat x_i|\le\tfrac1{2s}$, and $1/s=\max|x_j|/127$.

:::

::: {#exm-quantization-outlier .example name="An outlier"}

For $x=(0.1,-0.5,2.0,-1.27)$ the scale is $s=63.5$ and the integers are $(6,-32,127,-81)$, with dequantized values $(0.094,-0.504,2.0,-1.276)$: the error is at most $0.008$. Adding an entry $60$ gives $s=2.12$ and integers $(0,-1,4,-3,127)$, which dequantize to $(0,-0.47,1.89,-1.42,60)$: the entry $0.1$ is lost and the entry $-1.27$ has error $0.15$.

:::

Large language models develop such outlier coordinates in their activations. *LLM.int8()* treats the few outlier coordinates separately, computing them in 16 bits and the rest in int8 (it works but is slower than 16-bit). *Activation-aware* methods keep the $0.1$ to $1\%$ of weights that matter most for the activations in higher precision. The lecture reports $4\times$ less memory and a $3.2\times$ speedup. *Post-training quantization* chooses scales on sample data; *quantization-aware training* trains with quantization but does not scale up well.

The gain shows in memory and in the latency bound of @prp-generation-latency. For Llama 2 13B at $B=1$, $S=1024$ (@exm-llama-latency), weights in $16$, $8$ and $4$ bits take $26$, $13$ and $6.5$ GB, and a token takes at least $8.0$, $4.1$ and $2.2$ ms (the cache is unchanged).

Another lossy shortcut, *pruning*, removes the least important layers, heads or hidden dimensions, found on a small calibration set, and repairs the smaller model by distillation from the original. Replacing attention by state-space or linear-attention layers, whose state has a fixed size instead of a cache that grows with the context, is a more radical change in the same spirit as @def-gqa.

::: {#fig-quantization-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[map] (-2.4,0) -- (2.6,0);
\foreach \x in {-2.0,-1.5,-1.0,-0.5,0,0.5,1.0,1.5,2.0}{\draw (\x,-0.1) -- (\x,0.1);}
\node[lab] at (-1.0,0.35) {$\bullet$}; \node[lab] at (0.1,0.35) {$\bullet$}; \node[lab] at (1.3,0.35) {$\bullet$};

\node[lab] at (0,-0.5) {absmax grid: step $1/s$, error $\le 1/(2s)$};
\end{tikzpicture}
\end{center}
```

Values (dots) are rounded to the nearest point of an evenly spaced grid whose step is set by the largest entry

:::
