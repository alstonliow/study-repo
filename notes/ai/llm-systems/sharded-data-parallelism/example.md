<!-- 2027-01-01: our own numbers, computed by a script. -->

::: {#exm-sharded-data-parallelism-three-ranks .example name="Two sharded steps on three ranks" level="easy"}

*Problem:* Run optimizer state sharding (@def-optimizer-state-sharding) on $n=3$ ranks from $\theta=(1,2,3,4,5,6)$. The optimizer is SGD with momentum, $m\gets0.5\,m+g$ and $\theta\gets\theta-0.1\,m$, starting with $m=0$. The local gradients of the first step are $g_0=(3,0,-3,6,0,3)$, $g_1=(0,3,3,0,-6,0)$ and $g_2=(3,3,0,-3,3,6)$.

*Solution:* Ranks $0,1,2$ own entries $1,2$, entries $3,4$ and entries $5,6$.

1. Reduce-scatter, division by $3$, then each rank updates its shard.

    | rank | sum | mean | new $m$ | new shard |
    |---|---|---|---|---|
    | 0 | $6,6$ | $2,2$ | $2,2$ | $0.8,\ 1.8$ |
    | 1 | $0,3$ | $0,1$ | $0,1$ | $3.0,\ 3.9$ |
    | 2 | $-3,9$ | $-1,3$ | $-1,3$ | $5.1,\ 5.7$ |

2. The all-gather gives every rank $\theta=(0.8,1.8,3.0,3.9,5.1,5.7)$.

3. In the second step every entry of the local gradients is $1$ on rank $0$, $2$ on rank $1$ and $3$ on rank $2$. The mean is $2$ in every entry. The moments become $m=(3,3,2,2.5,1.5,3.5)$, each rank holding its two.

4. After the all-gather $\theta=(0.5,1.5,2.8,3.65,4.95,5.35)$.

5. Per step each rank sends $4$ numbers in the reduce-scatter and $4$ in the all-gather, as in data parallel training. FSDP would send $4+4+4=12$.

*A real size.* Take $N=134{,}105{,}856$ and $n=4$, with $1$ GB $=10^9$ bytes. The four rows of @prp-sharded-memory are $2.146$, $1.341$, $0.939$ and $0.536$ GB.

Data parallel training in float32 sends $\frac32N\cdot4$ bytes, $0.805$ GB per step. FSDP with bfloat16 weights ($2$ bytes, gathered twice) and float32 gradients ($4$ bytes) sends $\frac34N\,(2+2+4)$ bytes, also $0.805$ GB. They are equal only because of these formats.

:::
