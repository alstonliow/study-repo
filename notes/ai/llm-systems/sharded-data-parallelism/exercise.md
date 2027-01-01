::: {.problem #prob-cs336a-2-q24 origin="external" source="cs336a-2-q24"}
*Setting, from Section 8.3 of the handout* (the FFN layer and data parallelism are set out in @prob-cs336a-2-q23):

Next, let's analyze FSDP. Recall that just like DP, FSDP shards the batch dimension of the inputs and activations. In addition, to save on memory, we also shard the optimizer states, gradients, and weights. We can shard the weights along either dimension, producing shards $W_1^{(i)}$, $W_2^{(i)}$, and $W_3^{(i)}$ on device $i$, each of size $\frac{DD_{FF}}{N_{FSDP}}$.

In the forward pass, we will just do the data parallel forward pass on the batch-sharded input. But to do so, recall that we need to first all-gather the weight shards across devices:
$$\begin{aligned}
W_1&=\text{all-gather}\Bigl(\bigl\{W_1^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(34)\\
W_2&=\text{all-gather}\Bigl(\bigl\{W_2^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(35)\\
W_3&=\text{all-gather}\Bigl(\bigl\{W_3^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(36)\\
&\text{(do batch-sharded forward pass)}&&(37)
\end{aligned}$$
Note that we have some freedom in when we want to do the all-gather: we just need an all-gathered weight before it's used, and we should then discard it to keep memory costs low. For simplicity, in this section we just list the three all-gathers together.

Like the forward, in the backward pass we need to first all-gather the weight shards across devices. We can then do the data parallel backward pass, except we no longer need to do an all-reduce because each device only needs the gradient for its shard. Therefore, we do a reduce-scatter instead:
$$\begin{aligned}
W_1&=\text{all-gather}\Bigl(\bigl\{W_1^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(38)\\
W_2&=\text{all-gather}\Bigl(\bigl\{W_2^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(39)\\
W_3&=\text{all-gather}\Bigl(\bigl\{W_3^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(40)\\
&\text{(do batch-sharded backward pass)}&&(41)\\
dW_1^{(i)}&=\text{reduce-scatter}\Bigl(\bigl\{dW_1^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(42)\\
dW_2^{(i)}&=\text{reduce-scatter}\Bigl(\bigl\{dW_2^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(43)\\
dW_3^{(i)}&=\text{reduce-scatter}\Bigl(\bigl\{dW_3^{(i)}\bigr\}_{i=0}^{N_{FSDP}-1}\Bigr)&&(44)
\end{aligned}$$
Note that the sharding notation (superscript $(i)$) is overloaded: the inputs to the reduce-scatter are partial sums on the full weights, while the outputs are full sums on the sharded weights.

*The problem:*

Under the same setting as the data parallel calculations, let's calculate when FSDP becomes communication bottlenecked.

(a) How many FLOPs are required to compute the backward pass, with $N_{FSDP}$ FSDP? What about the forward pass?

*Deliverable:* Two answers in terms of $B$, $D$, $D_{FF}$, and $N_{FSDP}$, along with two one-sentence justifications.

(b) How much communication time is required in the backward pass, with $N_{FSDP}$ FSDP? What about the forward pass?

*Deliverable:* Two answers in terms of a subset of $B$, $D$, $D_{FF}$, $N_{FSDP}$, and $W$, along with two one-sentence justifications.

(c) Fixing the other parameters, how large can $N_{FSDP}$ become before the backward pass is communication bottlenecked? What about the forward pass?

*Deliverable:* Two inequalities with $N_{FSDP}$ on one side, and an expression in terms of a subset of $B$, $D$, $D_{FF}$, $C$, and $W$ on the other, along with two one-sentence justifications.
:::
