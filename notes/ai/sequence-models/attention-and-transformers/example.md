<!-- Added 2026-12-29 (path stage 7), our own numbers, computed by a program written from the note. -->

::: {#exm-attention-and-transformers-heads .example name="Two heads with numbers" level="easy"}

*Problem:* Compute causal attention (@def-multi-head-attention) with $d=4$ and two heads for the three rows $(1,0,0,1)$, $(0,1,1,0)$, $(1,1,0,0)$. Let $W_Q=W_K=W_V=I$, cut into two heads of width $2$, and let $W_O$ exchange the coordinates 2 and 3.

*Solution:*

1. Head 1 gets the coordinates 1 and 2 of every row, head 2 the coordinates 3 and 4. The scores are divided by $\sqrt2$, not by $\sqrt4$.

2. *Head 1* has the rows $(1,0),(0,1),(1,1)$.

    | row | weights | output |
    |---|---|---|
    | 1 | $1,\ 0,\ 0$ | $1,\ 0$ |
    | 2 | $0.3302,\ 0.6698,\ 0$ | $0.3302,\ 0.6698$ |
    | 3 | $0.2483,\ 0.2483,\ 0.5035$ | $0.7517,\ 0.7517$ |

3. *Head 2* has the rows $(0,1),(1,0),(0,0)$. The query of row 3 is $0$, so all its scores are equal.

    | row | weights | output |
    |---|---|---|
    | 1 | $1,\ 0,\ 0$ | $0,\ 1$ |
    | 2 | $0.3302,\ 0.6698,\ 0$ | $0.6698,\ 0.3302$ |
    | 3 | $\frac13,\ \frac13,\ \frac13$ | $0.3333,\ 0.3333$ |

4. Join the outputs and exchange the coordinates 2 and 3. The result has the rows $(1,0,0,1)$, $(0.3302,0.6698,0.6698,0.3302)$ and $(0.7517,0.3333,0.7517,0.3333)$.

5. One head of width $4$ would give something else, for example $(0.2689,0.7311,0.7311,0.2689)$ in row 2.

:::
