---
title: "Sharded Data Parallelism: ZeRO and FSDP"
sources: [cs336a-2]
requires: [ai/llm-systems/collective-communication-and-data-parallelism]
status: draft
---

<!-- 2027-01-01: after Stanford CS336, Assignment 2 handout (optimizer state sharding, fully sharded data parallel, early all-gather, compute dtype), in our own wording; propositions, proofs, counts, figure and numbers are our own. -->
<!-- TODO: add sources for Rajbhandari et al. 2020 (ZeRO) and Zhao et al. 2023 (FSDP); neither is in raw/. -->

Data parallel training (@def-data-parallelism) on $n$ GPUs keeps $n$ copies of the parameters, the gradients and the optimizer state. Which copies can be dropped, and what does that cost in messages?

The idea: cut the parameters into $n$ pieces and give each rank one piece to *own*. A rank keeps only what belongs to its piece, and fetches the rest when it needs it. With $6$ parameters on $3$ ranks, rank $0$ owns entries $1,2$, rank $1$ owns $3,4$ and rank $2$ owns $5,6$.

In the whole note there are $n$ ranks and $N$ parameters, and rank $r$ owns *shard* $r$ of $N/n$ parameters. We write $\theta^r$ for its entries, and likewise $g^r$ for the gradient and $m^r,v^r$ for the two moments of AdamW (@def-adamw).

## Sharding the optimizer state

The moments are read only by the optimizer step. So it is enough that one rank keeps each moment and does that part of the step.

::: {#def-optimizer-state-sharding .definition name="Optimizer state sharding"}

Every rank keeps all parameters, but the moments of its own shard only. One step is:

1. Every rank computes a gradient on its own part of the batch.
2. A reduce-scatter (@def-collective-operations) gives rank $r$ the sum of these gradients on shard $r$. The rank divides it by $n$.
3. Rank $r$ runs the optimizer on shard $r$.
4. An all-gather of the updated shards gives every rank all parameters.

:::

::: {#prp-optimizer-sharding-exact .proposition name="Sharding changes no number"}

Suppose the optimizer updates each parameter from that parameter's own value, gradient and state, and the step number (AdamW and SGD with momentum do). Then optimizer state sharding gives the same parameters as data parallel training after every step, in exact arithmetic.

:::

::: {.proof}

1. After step 2, rank $r$ holds the mean gradient on shard $r$, which is the gradient of the whole batch there (@thm-data-parallel-equivalence).

2. The new value of a parameter depends only on its gradient, its state, its old value and the step number. Rank $r$ has all four for its shard.

3. So rank $r$ computes exactly shard $r$ of the data parallel update, and the all-gather gives every rank all shards.

4. Induction on the steps finishes the proof.

:::

Clipping by the global norm (@def-gradient-clipping) is not of this kind, because the norm involves all entries. Each rank must first add up the squares of its shard and all-reduce that number.

## Sharding everything

The parameters and gradients can be cut too. A layer needs its full weights only while it computes.

::: {#def-fsdp .definition name="Fully sharded data parallel"}

In *fully sharded data parallel* (FSDP) training rank $r$ keeps the parameters, gradients and moments of shard $r$ only; every layer is cut into $n$ pieces. For each layer:

- forward: all-gather its weights, compute, free the other shards;
- backward: all-gather the weights again, compute the gradient, reduce-scatter it, free the rest.

At the end each rank updates its own shard.

:::

::: {#fig-sharded-data-parallelism-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.6cm,y=0.6cm]
\foreach \r/\y in {0/0,1/-1.3,2/-2.6}{
  \node[lab, anchor=east] at (-0.3,\y+0.5) {rank \r};
  \foreach \s in {0,1,2}{ \draw[cell frame] (2*\s,\y) rectangle (2*\s+2,\y+1); }
  \draw[hl cell] (2*\r,\y) rectangle (2*\r+2,\y+1);
  \node[lab] at (2*\r+1,\y+0.5) {shard \r};}
\end{tikzpicture}
\end{center}
```

The parameters cut into three shards. Under FSDP each rank stores only its filled box; the empty boxes are fetched for one layer at a time.

:::

```{=latex}
\begin{algorithm}
\caption{One FSDP step on rank $r$, layers $1,\dots,K$}
\begin{algorithmic}
\INPUT own shards $\theta^r,m^r,v^r$; own part of the batch
\STATE $x\gets$ own part of the batch
\FOR{$l=1$ \TO $K$}
    \STATE $\theta_l\gets$ all-gather($\theta_l^r$)
    \STATE keep $x_l\gets x$; $x\gets f_l(\theta_l,x)$
    \STATE free $\theta_l$
\ENDFOR
\STATE compute the loss and $dx$
\FOR{$l=K$ \textbf{down to} $1$}
    \STATE $\theta_l\gets$ all-gather($\theta_l^r$)
    \STATE $(dx,g_l)\gets$ backward of $f_l$ at $(\theta_l,x_l)$
    \STATE $g_l^r\gets$ reduce-scatter($g_l$)$\,/n$
    \STATE free $\theta_l$ and $g_l$
\ENDFOR
\STATE AdamW step on $(\theta^r,g^r,m^r,v^r)$
\end{algorithmic}
\end{algorithm}
```

The all-gather for the next layer can start while the current one computes. Then time is lost only where a transfer takes longer than the computation it hides behind.

## Memory and messages

::: {#prp-sharded-memory .proposition name="Bytes per rank"}

With all four arrays in float32, one rank stores for parameters, gradients and moments:

| scheme | param. | grad. | moments | total |
|---|---|---|---|---|
| data parallel | $4N$ | $4N$ | $8N$ | $16N$ |
| optimizer sharded | $4N$ | $4N$ | $8N/n$ | $8N+8N/n$ |
| and gradients | $4N$ | $4N/n$ | $8N/n$ | $4N+12N/n$ |
| FSDP | $4N/n$ | $4N/n$ | $8N/n$ | $16N/n$ |

Activations come on top, and in FSDP also the gathered weights and the gradient of the layers at work.

:::

::: {.proof}

Count the four arrays. A float32 number has $4$ bytes, and each moment array is as large as the parameters. A sharded array has $N/n$ entries per rank. The gradient stays full when it is reduce-scattered only at the end of the backward pass, and stays a shard when each layer's gradient is reduce-scattered at once.

:::

The ZeRO paper introduces these savings in three stages: optimizer state, then also gradients, then also parameters.

::: {#prp-sharded-communication .proposition name="Numbers sent per step"}

On ring collectives, each rank sends per step: $2(n-1)N/n$ numbers under data parallelism, the same with optimizer state sharding, and $3(n-1)N/n$ under FSDP.

:::

::: {.proof}

1. By steps 3 and 4 of the proof of @prp-all-reduce, a reduce-scatter or an all-gather of $N$ numbers sends $(n-1)N/n$ numbers per rank.

2. Data parallel training does one all-reduce, which is one of each. Optimizer sharding does one reduce-scatter (of gradients) and one all-gather (of parameters).

3. FSDP does two all-gathers of the weights and one reduce-scatter of the gradients.

:::

So FSDP sends $1.5$ times as many numbers. The bytes depend on the format of each message: weights can be converted to bfloat16 before they are gathered, while the master copy stays in float32. A small run, and the sizes for a real model, are in @exm-sharded-data-parallelism-three-ranks.
