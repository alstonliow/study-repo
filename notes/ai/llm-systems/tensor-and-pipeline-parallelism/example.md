<!-- 2027-01-01: our own matrices, computed by a script. -->

::: {#exm-tensor-and-pipeline-parallelism-two-ranks .example name="A tensor-parallel block on two ranks" level="easy"}

*Problem:* Compute $\operatorname{ReLU}(XW_1)W_2$ on $n=2$ ranks (@def-tensor-parallelism), with
$$\begin{gathered}
X=\begin{pmatrix}1&2\\0&-1\end{pmatrix},\quad
W_1=\begin{pmatrix}1&0&-1&2\\0&1&1&-1\end{pmatrix},\\[1ex]
W_2^{\top}=\begin{pmatrix}1&2&0&1\\0&1&1&-1\end{pmatrix}.
\end{gathered}$$

*Solution:* Matrices are written row by row, rows separated by a semicolon.

1. Rank $0$ takes columns $1,2$ of $W_1$ and rows $1,2$ of $W_2$. Rank $1$ takes columns $3,4$ and rows $3,4$.

2. Each rank computes alone.

    | rank | $XW_1^{(r)}$ | after ReLU | $Y_r$ |
    |---|---|---|---|
    | 0 | $1,2;\ 0,-1$ | $1,2;\ 0,0$ | $5,2;\ 0,0$ |
    | 1 | $1,0;\ -1,1$ | $1,0;\ 0,1$ | $0,1;\ 1,-1$ |

3. The all-reduce adds the two outputs: $Y=(5,3;\ 1,-1)$, on both ranks.

4. The unsplit product $\operatorname{ReLU}(XW_1)W_2$ gives the same matrix.

:::

::: {#exm-tensor-and-pipeline-parallelism-schedule .example name="The time table of a pipeline" level="easy"}

*Problem:* Run a forward pass with $p=3$ stages and $m=4$ microbatches, one time unit per stage and microbatch (@prp-pipeline-bubble).

*Solution:*

1. A stage takes the next microbatch as soon as it is free and the stage before has finished that microbatch.

2. The cells give the microbatch a stage works on; a dash means idle.

    | time | stage 1 | stage 2 | stage 3 |
    |---|---|---|---|
    | 1 | 1 | - | - |
    | 2 | 2 | 1 | - |
    | 3 | 3 | 2 | 1 |
    | 4 | 4 | 3 | 2 |
    | 5 | - | 4 | 3 |
    | 6 | - | - | 4 |

3. There are $m+p-1=6$ time units. Each stage is idle in $2$ of them, the fraction $2/6$.

:::
