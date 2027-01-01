::: {#prob-ring-all-reduce-code .problem .coding origin="adapted" source="res-cs336-assignments-ps2" packages="numpy"}
Simulate the ring all-reduce of @prp-all-reduce in NumPy as `ring_all_reduce(vectors)`.

- `vectors` is a list of $n$ one-dimensional arrays, one per rank, all of the same length divisible by $n$. Cut each into $n$ equal pieces.
- Run a ring reduce-scatter ($n-1$ steps, in which every rank sends one piece to its right neighbour, who adds it to its own copy) and then a ring all-gather ($n-1$ steps, in which finished pieces travel round the ring).
- Return `(results, sent)`: the list of the $n$ final arrays (each equal to the sum of all the inputs) and the number of array elements each rank sent in total.

```{.python .starter}
import numpy as np


def ring_all_reduce(vectors):
    """Return (list of n summed arrays, elements sent per rank)."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(3)


def test_every_rank_gets_the_sum():
    vs = [rng.normal(size=12) for _ in range(4)]
    results, _ = ring_all_reduce(vs)
    total = sum(vs)
    assert len(results) == 4
    for r in results:
        assert np.allclose(r, total)


def test_communication_volume():
    n, S = 4, 12
    _, sent = ring_all_reduce([rng.normal(size=S) for _ in range(n)])
    assert sent == 2 * (n - 1) * S // n


def test_inputs_are_not_modified_and_single_rank():
    v = rng.normal(size=6)
    copy = v.copy()
    results, sent = ring_all_reduce([v])
    assert np.allclose(results[0], copy) and np.allclose(v, copy) and sent == 0
    vs = [np.arange(6.0), np.ones(6), -np.arange(6.0)]
    before = [x.copy() for x in vs]
    ring_all_reduce(vs)
    assert all(np.array_equal(a, b) for a, b in zip(vs, before))
```
:::

::: {.problem #prob-cs336a-2-q22 origin="external" source="cs336a-2-q22"}
*Setting, from Section 8.1 of the handout:*

Our first step will be to understand the communication primitives. In our simplified setting, suppose we have $N$ devices numbered $0,\dots,N-1$, and each pair of devices is connected by a link. We'll also assume each device has $W$ egress (i.e. outgoing) bandwidth; in other words, each device can send data to another device at a rate of $W$ bytes per second. How might we implement gather and reduce?

One common way to implement the all-gather operation is the **ring all-gather**. Recall that in an all-gather, each device $i$ starts with a chunk $x_i$ of size $\frac SN$, and ends up with the entire $x=[x_0,\dots,x_{N-1}]$ of size $S$ (in bytes). In a ring all-gather, we arrange the devices in a circle. In each step, each device sends its current chunk to the next device to its right, and stores the chunk it received from the device to its left. This process repeats, where each device passes the chunk it just received to the right, and receives a new chunk from the left. After $N-1$ steps, each device has the entire tensor.

In our idealized setting, each device simultaneously transmits a chunk of size $\frac SN$ in each step, with egress bandwidth $W$, and there are $N-1$ steps, so the ring all-gather takes $\frac{N-1}{N}\frac SW$ seconds.

Next, let's analyze the **ring reduce-scatter**. In a reduce-scatter, each device $i$ starts with a full tensor $x^{(i)}$ of size $S$. We then want to compute the reduction $y=\sum_{i=0}^{N-1}x^{(i)}$, but where each device $i$ ends up with just a chunk $y_i$ of size $\frac SN$. Like the ring all-gather, we'll start by arranging the devices in a circle. Each device will first divide its tensor $x^{(i)}$ into $N$ chunks $\bigl[x_0^{(i)},\dots,x_{N-1}^{(i)}\bigr]$, each of size $\frac SN$. We'll then pass chunks around just like the ring all-gather, except before passing the chunk on, each device adds its contribution to the chunk (which stores a partial sum). Specifically:

For step $t=1,\dots,N-1$, device $i$ does the following:

- If $t=1$, initialize $y\leftarrow x^{(i)}$, which stores the partial sum so far
- Send chunk $y_{(i-t)\bmod N}$ to device $(i+1)\bmod N$
- Receive chunk $z_{(i-t-1)\bmod N}$ from device $(i-1)\bmod N$
- Update your copy of the partial sum: $y_{(i-t-1)\bmod N}\leftarrow y_{(i-t-1)\bmod N}+z_{(i-t-1)\bmod N}$

After $N-1$ steps, device $i$ then has the full sum for chunk $y_i$, so ring reduce-scatter takes $\frac{N-1}{N}\frac SW$ seconds, just like ring all-gather.

Finally, let's implement ring all-reduce. In an all-reduce, each device $i$ starts with a full tensor $x^{(i)}$ of size $S$, and ends up with the reduction $y=\sum_{i=0}^{N-1}x^{(i)}$. We'll implement all-reduce as a **ring reduce-scatter** followed by a **ring all-gather**, so the ring all-reduce takes $2\frac{N-1}{N}\frac SW$ seconds.

*The problem:*

Instead of implementing all-reduce as a ring reduce-scatter followed by a ring all-gather, let's use the following algorithm:

For step $t=1,\dots,N-1$, device $i$ does the following:

- If $t=1$, initialize $y\leftarrow x^{(i)}$, which stores the partial sum so far
- Send $x^{((i-t+1)\bmod N)}$ to device $(i+1)\bmod N$
- Receive $x^{((i-t)\bmod N)}$ from device $(i-1)\bmod N$
- Update your copy of the partial sum: $y\leftarrow y+x^{((i-t)\bmod N)}$

In the same setting as above ($W$ egress bandwidth per device, each $x^{(i)}$ is of size $S$), how long does this algorithm take?

*Deliverable:* An answer in terms of $S$, $N$, and $W$, along with a one-sentence justification.
:::

::: {.problem #prob-cs336a-2-q23 origin="external" source="cs336a-2-q23"}
*Setting, from Section 8.2 of the handout:*

Given our communication primitives, we are ready to analyze parallelism strategies. We'll analyze the parallelization of a single FFN layer. Recall that given input $x$, our forward pass is given by the following:
$$\begin{aligned}
x_1&=xW_1&&(20)\\
x_2&=xW_2&&(21)\\
z&=f(x_1)*x_2&&(22)\\
y&=zW_3,&&(23)
\end{aligned}$$
where $x$ has shape $(B,D)$, $W_1$ and $W_2$ have shape $(D,D_{FF})$, and $W_3$ has shape $(D_{FF},D)$. $f$ is our elementwise activation function (e.g. SiLU), and $*$ represents elementwise multiplication.

It will also be useful to explicitly write out the backward pass. Recall that given $dy$ with shape $(B,D)$, the backward pass is given by the following:
$$\begin{aligned}
dz&=dy\,W_3^{\top}&&(24)\\
dx_2&=dz*f(x_1)&&(25)\\
dx_1&=dz*f'(x_1)*x_2&&(26)\\
dx&=dx_1W_1^{\top}+dx_2W_2^{\top}&&(27)\\
dW_3&=z^{\top}dy&&(28)\\
dW_2&=x^{\top}dx_2&&(29)\\
dW_1&=x^{\top}dx_1,&&(30)
\end{aligned}$$
where $*$ represents elementwise multiplication.

Recall that in data parallelism with $N_{DP}$ devices, we shard our input $x$ into shards $x^{(i)}$ of size $\bigl(\frac{B}{N_{DP}},D\bigr)$. The forward pass proceeds as usual without any collectives, producing activations $y^{(i)}$ of size $\bigl(\frac{B}{N_{DP}},D\bigr)$. In the backward pass, proceeding as usual with the batch-sharded activations, device $i$ ends up with gradients
$$\begin{aligned}
dW_3^{(i)}&=z^{(i)\top}dy^{(i)}&&(31)\\
dW_2^{(i)}&=x^{(i)\top}dx_2^{(i)}&&(32)\\
dW_1^{(i)}&=x^{(i)\top}dx_1^{(i)},&&(33)
\end{aligned}$$
where instead of summing over all $B$ outer products, we only have the partial sum over the $\frac{B}{N_{DP}}$ outer products for our shard of the input. Then, we need to do an all-reduce across devices to get the full gradients $dW_3$, $dW_2$, and $dW_1$.

*The problem:*

We now have everything we need to calculate when data parallelism becomes communication bottlenecked. Let $C$ (in FLOP/s) denote the device accelerator speed, and $W$ (in bytes per second) denote each device's egress bandwidth. We can then compute the computation time and communication time. Because computation and communication can be overlapped, we are bottlenecked when communication time becomes larger than computation time. We'll assume that all weights and activations are in FP16 (i.e. two bytes).

(a) How many FLOPs are required to compute the backward pass, with $N_{DP}$ data parallelism? You can ignore all non-matmul operations. Recall that a matmul $(A,B)(B,C)\to(A,C)$ takes $2ABC$ flops.

*Deliverable:* An answer in terms of $B$, $D$, $D_{FF}$, and $N_{DP}$, along with a one-sentence justification.

(b) How much communication time is required in the backward pass, with $N_{DP}$ data parallelism?

*Deliverable:* An answer in terms of a subset of $B$, $D$, $D_{FF}$, $N_{DP}$, and $W$, along with a one-sentence justification.

(c) Fixing the other parameters, how large can $N_{DP}$ become before we're communication bottlenecked?

*Deliverable:* An inequality with $N_{DP}$ on one side, and an expression in terms of a subset of $B$, $D$, $D_{FF}$, $C$, and $W$ on the other, along with a one-sentence justification.
:::
