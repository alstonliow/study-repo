<!-- 2027-01-01: our own ranking, computed by a script. -->

::: {#exm-retrieval-evaluation-five-ranks .example name="Average precision of five results" level="easy"}

*Problem:* A query has $U=3$ relevant documents. The five results are, in order: relevant, not, relevant, not, not. Compute precision, recall and average precision.

*Solution:*

1. Count the relevant results $r_k$ among the first $k$; then precision is $r_k/k$ and recall $r_k/3$.

| $k$ | relevant | $r_k$ | precision | recall |
|---|---|---|---|---|
| 1 | yes | 1 | 1 | 0.3333 |
| 2 | no | 1 | 0.5 | 0.3333 |
| 3 | yes | 2 | 0.6667 | 0.6667 |
| 4 | no | 2 | 0.5 | 0.6667 |
| 5 | no | 2 | 0.4 | 0.6667 |

2. The sum of the precisions at the relevant ranks is $1+0.6667=1.6667$.

3. Divided by the $m=2$ retrieved relevant documents, $\operatorname{AP}=0.8333$. Divided by $U=3$, it is $0.5556$.

4. The interpolated precision at recall $2/3$ is the largest precision at any recall of at least $2/3$, here $0.6667$.

:::
