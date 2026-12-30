---
title: "GPU Memory, Arithmetic Intensity, Fusion and Tiling"
sources: [cs336-6]
requires: [ai/language-models/transformer-resource-accounting]
status: draft
---

<!-- Added 2026-12-03 from Stanford CS336 (Spring 2025), Lecture 6 (GPU execution model, benchmarking and profiling, kernel fusion, tiling), in our own wording; the intensity formulas, the break-even batch size, the traffic count for fusion and tiling, and the figure are our own. -->

Why can two programs that do the same arithmetic differ many times in speed, and how does one write the faster one? FLOP counts (@prp-transformer-flops) say how much arithmetic a model needs, not how long it takes. On a GPU the arithmetic units are fast and the data are far away, so time is often set by how much data moves.

::: {#def-gpu-hierarchy .definition name="GPU compute and memory hierarchy"}

A GPU has many *streaming multiprocessors* (SMs; 108 on an A100), each with arithmetic units and a small fast memory (L1 cache and *shared memory*, on the order of 100 KB), a larger L2 cache shared by all SMs (tens of MB), and a large, slower *high-bandwidth memory* (HBM, tens of GB). A program runs a function $f(i)$ for $i=0,\dots,N-1$: each index is a *thread*; threads are grouped into *thread blocks*, each scheduled on one SM, whose threads share that SM's shared memory and can synchronise with each other; all blocks form the *grid*. Blocks run on the SMs in waves, so the number of blocks should be a large multiple of the number of SMs, or the last wave leaves SMs idle.

:::

A laptop has the same shape with smaller numbers: a few CPU cores or GPU units, small fast caches, and a main memory much slower than the arithmetic. What follows therefore also holds for a program run on it.

::: {#def-arithmetic-intensity .definition name="Arithmetic intensity and the roofline"}

The *arithmetic intensity* of a computation is $I=\text{FLOPs}/\text{bytes moved between HBM and the SMs}$. If the hardware has peak speed $P$ (FLOP/s) and memory bandwidth $\beta$ (bytes/s), the speed attained is at most
$$
\min\bigl(P,\;I\,\beta\bigr).
$$
The computation is *compute-bound* if $I>P/\beta$, the *ridge point*, and *memory-bound* otherwise.

:::

::: {#exm-h100-ridge .example name="The ridge point of an H100"}

An H100 delivers about $989$ teraFLOP/s in bfloat16 (dense) and has an HBM bandwidth of about $3.35$ TB/s, so its ridge point is $989/3.35\approx295$ FLOPs per byte. An operation that does fewer than $295$ FLOPs per byte moved leaves the arithmetic units idle.

:::

::: {#prp-matmul-intensity .proposition name="Intensity of a matrix product"}

Multiplying $X\in\mathbb R^{B\times D}$ by $W\in\mathbb R^{D\times F}$ in bfloat16 (2 bytes per number), reading $X$ and $W$ once and writing $Y\in\mathbb R^{B\times F}$ once, has intensity
$$
I=\frac{2BDF}{2\,(BD+DF+BF)}=\frac{BDF}{BD+DF+BF}\ \approx\ B\qquad\text{when }B\ll D,F.
$$
It is compute-bound on an H100 only if $I>295$, that is, for $B$ of the order of $300$: with $D=F=8192$ the break-even is $B\approx318$. With $B=1$ (a matrix–vector product) $I\approx1$.

:::

::: {.proof}

1. The product takes $2BDF$ FLOPs (@prp-matmul-flops).

2. It moves $BD+DF+BF$ numbers of 2 bytes each.

3. Dividing gives the first expression. If $B\ll D,F$ then $BD$ and $BF$ are small against $DF$, so $I\approx BDF/DF=B$.

4. For $D=F$ the condition $I=295.2$ reads $B\,D^2/(2BD+D^2)=295.2$; solving for $B$ at $D=8192$ gives $B=318$.

:::

The batch size decides how much of the H100 is used. With $D=F=8192$, the sizes $B=1,32,318,1024$ give $I\approx1,\ 32,\ 295,\ 819$, so the speed is at most $3.35$, $106$, $989$ and $989$ teraFLOP/s.

Elementwise operations (GeLU, adding vectors) do a constant number of FLOPs per number moved, so they are memory-bound at any size; only large matrix products are compute-bound.

::: {#prp-fusion .proposition name="Kernel fusion"}

Let $k$ elementwise operations be applied in sequence to a vector of $n$ numbers. Run as $k$ separate kernels, each reads its input from HBM and writes its output back: $2kn$ numbers move. Fused into one kernel, which keeps intermediate values in registers, only $2n$ numbers move. Memory-bound operations speed up by about the factor $k$.

:::

::: {.proof}

1. Each unfused kernel reads $n$ numbers and writes $n$ numbers, $2n$ per kernel and $2kn$ for $k$ kernels.

2. The fused kernel reads the original input once and writes the final output once: $2n$.

3. The FLOPs are the same, so for a memory-bound sequence the time ratio equals the traffic ratio $k$.

:::

This is why PyTorch's built-in GeLU, one kernel, beats the same function written as a chain of tensor operations, each a kernel; compilers such as `torch.compile` and Triton fuse automatically.

::: {#prp-tiling .proposition name="Tiling reduces matrix-product traffic"}

Computing $C=AB$ for $n\times n$ matrices, with every output entry computed by its own thread reading a row of $A$ and a column of $B$ from HBM, reads $2n^3$ numbers. If instead a thread block computes a $t\times t$ tile of $C$, loading $t\times t$ tiles of $A$ and $B$ into shared memory in turn, the reads from HBM are $2n^3/t$.

:::

::: {.proof}

1. There are $(n/t)^2$ output tiles.

2. Each needs $n/t$ pairs of input tiles, each pair of $2t^2$ numbers: $2t^2\cdot n/t=2tn$ per output tile.

3. The total is $(n/t)^2\cdot2tn=2n^3/t$. Every loaded number is then reused $t$ times from fast shared memory.

:::

The same idea as a program. The three outer loops walk over tiles and the three inner loops multiply one pair of tiles; indices start at $0$, and the `min` handles an $n$ that $t$ does not divide.

```{=latex}
\begin{algorithm}
\caption{Tiled matrix product}
\begin{algorithmic}
\INPUT $n\times n$ matrices $A,B$; tile size $t\ge1$
\OUTPUT $C=AB$
\STATE $C\gets$ zero matrix
\FOR{$i_0=0,t,2t,\dots$ with $i_0<n$}
    \FOR{$j_0=0,t,2t,\dots$ with $j_0<n$}
        \FOR{$k_0=0,t,2t,\dots$ with $k_0<n$}
            \FOR{$i=i_0$ \TO $\min(i_0+t,n)-1$}
                \FOR{$j=j_0$ \TO $\min(j_0+t,n)-1$}
                    \STATE $s\gets C_{ij}$
                    \FOR{$k=k_0$ \TO $\min(k_0+t,n)-1$}
                        \STATE $s\gets s+A_{ik}B_{kj}$
                    \ENDFOR
                    \STATE $C_{ij}\gets s$
                \ENDFOR
            \ENDFOR
        \ENDFOR
    \ENDFOR
\ENDFOR
\end{algorithmic}
\end{algorithm}
```

Each $C_{ij}$ adds the same terms in the same order as the plain triple loop, which is the test of the program (in floating point, as long as the compiler does not reorder the sums). On a CPU the cache plays the part of shared memory: choose $t$ so that three $t\times t$ tiles fit in it, $12t^2$ bytes in float32. A run, tile by tile, is @exm-gpu-memory-and-arithmetic-intensity-tiled-run.

::: {#fig-gpu-memory-and-arithmetic-intensity-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[map] (0,0) -- (7.0,0);
\draw[map] (0,0) -- (0,3.2);
\draw[hl] (0,0) -- (3.0,2.6);
\draw[hl] (3.0,2.6) -- (6.8,2.6);
\draw[faint] (3.0,0) -- (3.0,2.6);
\node[lab] at (3.0,-0.35) {ridge $P/\beta\approx295$};
\node[lab] at (7.4,-0.35) {intensity $I$};
\node[lab] at (-0.2,3.45) {FLOP/s};
\node[lab] at (1.0,2.2) {memory-bound};
\node[lab] at (5.0,3.0) {compute-bound: peak $P$};
\node[lab] at (0.45,0.39) {$\bullet$}; \node[lab, anchor=west] at (0.6,0.25) {GeLU};
\node[lab] at (1.0,0.87) {$\bullet$}; \node[lab, anchor=west] at (1.15,0.75) {matmul, $B=1$};
\node[lab] at (5.5,2.6) {$\bullet$}; \node[lab] at (5.5,2.25) {large matmul};
\end{tikzpicture}
\end{center}
```

The roofline of @def-arithmetic-intensity: speed grows linearly with intensity up to the ridge point, then stays at the peak; elementwise operations and small-batch matrix products sit on the sloped part

:::
