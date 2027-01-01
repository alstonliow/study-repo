<!-- 2027-01-01: our own vectors, computed by a script. -->

::: {#exm-dense-retrieval-two-scores .example name="Dot-product and maximum-similarity scores" level="easy"}

*Problem:* (a) A bi-encoder gives the queries $q_1=(1,0)$, $q_2=(0,1)$ and the passages $d_1=(2,1)$, $d_2=(0,1)$, where $d_i$ is the relevant passage of $q_i$ and the other one is the negative. (b) ColBERT gives a query the token vectors $(1,0)$, $(0,1)$. The relevant passage $A$ has the token vectors $(0.6,0.8)$, $(0.8,0.6)$, $(1,0)$ and the non-relevant passage $B$ has $(0.7071,0.7071)$, $(-0.7071,0.7071)$. Compute the scores and losses.

*Solution:*

1. Each bi-encoder score is a dot product. The loss of a query is $-\log$ of the softmax probability of its relevant passage (natural logarithm).

| query | $d_1$ | $d_2$ | $P$(relevant) | loss |
|---|---|---|---|---|
| $q_1$ | 2 | 0 | 0.8808 | 0.1269 |
| $q_2$ | 1 | 1 | 0.5 | 0.6931 |

2. The mean loss is $0.4100$.

3. For ColBERT take, for each query token, the largest dot product over the passage tokens, and add.

| passage | token $(1,0)$ | token $(0,1)$ | score |
|---|---|---|---|
| $A$ | 1 | 0.8 | 1.8 |
| $B$ | 0.7071 | 0.7071 | 1.4142 |

4. With $s^+=1.8$ and $s^-=1.4142$ the probability of $A$ is $0.5953$, and the loss is $0.5187$.

:::
