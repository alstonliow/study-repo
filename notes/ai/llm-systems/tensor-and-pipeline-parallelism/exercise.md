::: {#prob-tensor-parallel-mlp-code .problem .coding origin="adapted" source="res-cs336-assignments-ps2" packages="numpy"}
Implement the tensor-parallel feed-forward block of @def-tensor-parallelism in NumPy as `tensor_parallel_mlp(X, W1, W2, n)`.

- `X` has shape `(B, D)`, `W1` shape `(D, F)` and `W2` shape `(F, D)`, with `F` divisible by `n`.
- Give "rank" $r$ the $r$-th block of $F/n$ columns of `W1` and the matching block of rows of `W2`. Each rank computes $\operatorname{ReLU}(XW_1^{(r)})\,W_2^{(r)}$ using only its own blocks; return the sum of the $n$ results (the all-reduce).

```{.python .starter}
import numpy as np


def tensor_parallel_mlp(X, W1, W2, n):
    """Sum over n shards of relu(X W1_shard) W2_shard."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(4)
X = rng.normal(size=(3, 5))
W1 = rng.normal(size=(5, 8))
W2 = rng.normal(size=(8, 5))
full = np.maximum(X @ W1, 0) @ W2


def test_matches_unsharded_computation():
    for n in (1, 2, 4, 8):
        assert np.allclose(tensor_parallel_mlp(X, W1, W2, n), full)


def test_shards_only_use_their_own_blocks():
    n = 2
    W1_zeroed = W1.copy()
    W1_zeroed[:, 4:] = 0.0          # second shard of W1 removed
    W2_zeroed = W2.copy()
    W2_zeroed[4:, :] = 0.0          # and of W2
    one_shard = np.maximum(X @ W1[:, :4], 0) @ W2[:4]
    assert np.allclose(tensor_parallel_mlp(X, W1_zeroed, W2_zeroed, n), one_shard)
```
:::

::: {.problem #prob-cs336a-2-q25 origin="external" source="cs336a-2-q25"}
*Setting, from Section 8.4 of the handout* (the FFN layer is in @prob-cs336a-2-q23, and FSDP in @prob-cs336a-2-q24):

In practice, FSDP is often combined with a parallelism strategy called tensor parallelism (TP). In TP, we shard either the input or output dimension of each weight matrix across devices. Input dimension sharding is often called “row parallel,” while output dimension sharding is often called “column parallel.”

Specifically, suppose we want to shard the matmul $xW$, for $x$ with shape $(B,D)$ and $W$ with shape $(D,D_{FF})$. In column parallel we have shards $W^{(i)}$ of shape $\bigl(D,\frac{D_{FF}}{N_{TP}}\bigr)$, and we have
$$
xW=\text{all-gather}\Bigl(\bigl\{xW^{(i)}\bigr\}_{i=0}^{N_{TP}-1}\Bigr).\qquad(45)
$$
On the other hand, for row parallel, we have shards $W^{(i)}$ of shape $\bigl(\frac{D}{N_{TP}},D_{FF}\bigr)$, and each device also narrows the input $x$ into a slice $x^{(i)}$ with shape $\bigl(B,\frac{D}{N_{TP}}\bigr)$ before doing the matmul. Then, we have
$$
xW=\text{all-reduce}\Bigl(\bigl\{x^{(i)}W^{(i)}\bigr\}_{i=0}^{N_{TP}-1}\Bigr).\qquad(46)
$$
To parallelize our FFN, we'll use a specific tensor parallel configuration where $W_1$ and $W_2$ are column parallel (output-dimension-sharded), while $W_3$ is row parallel (input-dimension-sharded). Since the row parallel weight only requires a slice of the input, this configuration lets us skip the all-gather after the column parallel weights. This strategy gives the following forward pass, given input $x$ of size $(B,D)$:
$$\begin{aligned}
x_1^{(i)}&=xW_1^{(i)}&&(47)\\
x_2^{(i)}&=xW_2^{(i)}&&(48)\\
z^{(i)}&=f\bigl(x_1^{(i)}\bigr)*x_2^{(i)}&&(49)\\
y^{(i)}&=z^{(i)}W_3^{(i)}&&(50)\\
y&=\text{all-reduce}\Bigl(\bigl\{y^{(i)}\bigr\}_{i=0}^{N_{TP}-1}\Bigr),&&(51)
\end{aligned}$$
where $W_1^{(i)}$ and $W_2^{(i)}$ have shape $\bigl(D,\frac{D_{FF}}{N_{TP}}\bigr)$, and $W_3^{(i)}$ has shape $\bigl(\frac{D_{FF}}{N_{TP}},D\bigr)$.

*The problem:*

Under the same setting as the DP and FSDP calculations, let's calculate when TP becomes communication bottlenecked.

(a) Given input $dy$ of size $(B,D)$ write out the backward pass of the tensor parallel strategy described above (where $W_1^{(i)}$ and $W_2^{(i)}$ have shape $\bigl(D,\frac{D_{FF}}{N_{TP}}\bigr)$, and $W_3^{(i)}$ has shape $\bigl(\frac{D_{FF}}{N_{TP}},D\bigr)$).

*Deliverable:* A series of equations describing the backward pass, in terms of $dy$, sharded weights $\bigl(W_1^{(i)},W_2^{(i)},W_3^{(i)}\bigr)$, activations saved from the forward pass $\bigl(x,x_1^{(i)},x_2^{(i)},z^{(i)},y^{(i)}\bigr)$, communication primitives, and any intermediate variables you'd like to define. The equations should produce each device's gradients $dW_1^{(i)}$, $dW_2^{(i)}$, $dW_3^{(i)}$, and the backward pass output $dx$. Feel free to reference the non-sharded backward pass in Section 8.2 and modify it.

(b) How many FLOPs are required to compute the forward pass, with $N_{TP}$ TP? What about the backward pass?

*Deliverable:* Two answers in terms of $B$, $D$, $D_{FF}$, and $N_{TP}$, along with two one-sentence justifications.

(c) How much communication time is required in the forward pass, with $N_{TP}$ TP? What about the backward pass?

*Deliverable:* Two answers in terms of a subset of $B$, $D$, $D_{FF}$, $N_{TP}$, and $W$, along with two one-sentence justifications.

(d) Fixing the other parameters, how large can $N_{TP}$ become before the backward pass is communication bottlenecked? What about the forward pass?

*Deliverable:* Two inequalities with $N_{TP}$ on one side, and an expression in terms of a subset of $B$, $D$, $D_{FF}$, $C$, and $W$ on the other, along with two one-sentence justifications.
:::

::: {.problem #prob-cs336a-2-q26 origin="external" source="cs336a-2-q26"}
*Setting, from Section 8.5 of the handout* (it continues @prob-cs336a-2-q24 and @prob-cs336a-2-q25):

We're finally ready to combine parallelism strategies! In this section, we'll look at how to optimally combine FSDP and TP. Hint: in the previous sections, you should have found that your batch size and model size parameters limit how many devices you can scale to, where making everything larger allows you to keep scaling devices without being communication bottlenecked. Unfortunately, scaling batch size past a certain point starts to degrade performance because gradients noise shrinks significantly, losing the implicit regularization properties of SGD; this point is often called the “critical batch size.” And scaling laws often tell us how large we want the model to be (that will be your job in the next assignment!).

In this section, we'll consider a simplified setting where someone comes to you with all of the problem parameters (batch size, model size, bandwidth, accelerator speed). Your job will be to choose a configuration of FSDP and TP that scales to as many devices as possible, while remaining compute-bound rather than communication-bound.

Let's first walk through the mechanics of combining FSDP with TP. Each device will have a TP rank $i=0,\dots,N_{TP}-1$ and an FSDP rank $j=0,\dots,N_{FSDP}-1$, forming a 2D grid with $N=N_{TP}N_{FSDP}$ devices total. Following TP, we'll first shard $W_1$ and $W_2$ along the output dimension, and $W_3$ along the input dimension. As a result, we'll have to insert a TP-style all-reduce on the activations. Next, applying FSDP, we'll shard the batch dimension of the inputs, and we'll also further shard each weight matrix along whichever dimension wasn't sharded by TP. Then, we'll have to insert FSDP-style all-gathers on the weights before doing our TP-style forward/backward passes, and reduce-scatters on the weight gradients after our TP-style backward pass.

The result is that each device $(i,j)$ holds the weight shards $W_1^{(i,j)}$ and $W_2^{(i,j)}$ with shape $\bigl(\frac{D}{N_{FSDP}},\frac{D_{FF}}{N_{TP}}\bigr)$, and $W_3^{(i,j)}$ with shape $\bigl(\frac{D_{FF}}{N_{TP}},\frac{D}{N_{FSDP}}\bigr)$. We can then write out the forward pass as the following, given batch-sharded input $x^{(j)}$ of size $\bigl(\frac{B}{N_{FSDP}},D\bigr)$:
$$\begin{aligned}
W_1^{(i)}&=\text{all-gather}\Bigl(\bigl\{W_1^{(i,j)}\bigr\}_{j=0}^{N_{FSDP}-1}\Bigr)&&(52)\\
W_2^{(i)}&=\text{all-gather}\Bigl(\bigl\{W_2^{(i,j)}\bigr\}_{j=0}^{N_{FSDP}-1}\Bigr)&&(53)\\
W_3^{(i)}&=\text{all-gather}\Bigl(\bigl\{W_3^{(i,j)}\bigr\}_{j=0}^{N_{FSDP}-1}\Bigr)&&(54)\\
x_1^{(i,j)}&=x^{(j)}W_1^{(i)}&&(55)\\
x_2^{(i,j)}&=x^{(j)}W_2^{(i)}&&(56)\\
z^{(i,j)}&=f\bigl(x_1^{(i,j)}\bigr)*x_2^{(i,j)}&&(57)\\
y^{(i,j)}&=z^{(i,j)}W_3^{(i)}&&(58)\\
y^{(j)}&=\text{all-reduce}\Bigl(\bigl\{y^{(i,j)}\bigr\}_{i=0}^{N_{TP}-1}\Bigr),&&(59)
\end{aligned}$$
ending up with batch-sharded output $y^{(j)}$ of size $\bigl(\frac{B}{N_{FSDP}},D\bigr)$. We'll omit the backward pass for brevity in this section, and just focus on the forward pass. But at this point, you should have all the information you need to write it out yourself.

*The problem:*

Under the same setting as the calculations so far, let's calculate when 2D parallelism becomes bottlenecked.

(a) How many FLOPs are required to compute the forward pass, with $N_{FSDP}$ FSDP + $N_{TP}$ TP?

*Deliverable:* An answer in terms of $B$, $D$, $D_{FF}$, $N_{FSDP}$, and $N_{TP}$, along with a one-sentence justification.

(b) How much communication time is required in the forward pass, with $N_{FSDP}$ FSDP + $N_{TP}$ TP? Assume that the communication along each axis can be overlapped (in other words, the collectives along the FSDP axis can be overlapped with the collectives along the TP axis).

*Deliverable:* An answer in terms of a subset of $B$, $D$, $D_{FF}$, $N_{FSDP}$, $N_{TP}$, and $W$, along with a one-sentence justification. Hint: The answer should be expressed as a max between two quantities (the FSDP and TP collective costs), since the two can be overlapped.

(c) Under the optimal setting of $N_{TP}$ and $N_{FSDP}$, how large can $N=N_{TP}N_{FSDP}$ become before the forward pass is communication bottlenecked?

*Deliverable:* An inequality with $N$ on one side, and an expression in terms of a subset of $B$, $D$, $D_{FF}$, $C$, and $W$ on the other, along with a few sentences and equations as justification.

(d) Now suppose the FSDP-axis and TP-axis collectives cannot be overlapped because they share the same network resources. Under the optimal setting of $N_{TP}$ and $N_{FSDP}$, how large can $N=N_{TP}N_{FSDP}$ become before the forward pass is communication bottlenecked? Don't worry about truncating $N_{TP}$ and $N_{FSDP}$ to be integers.

*Deliverable:* An inequality with $N$ on one side, and an expression in terms of a subset of $B$, $D$, $D_{FF}$, $C$, and $W$ on the other, along with a few sentences and equations as justification.
:::
