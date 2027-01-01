<!-- 2027-01-01: our own numbers, computed by a script, gradient checked by finite differences. -->

::: {#exm-mixture-of-experts-four-tokens .example name="Routing four tokens to three experts" level="medium"}

*Problem:* Take $E=3$, $k=2$, $\alpha=1$, the tokens $(1,0)$, $(0,1)$, $(1,1)$, $(2,-1)$, and
$$
W_g=\begin{pmatrix}1&0&0\\0&1&-1\end{pmatrix}.
$$
The experts are $f_e(x)=xW_e$, where $W_1=I$, $W_2$ has rows $(2,0),(0,0)$ and $W_3$ has rows $(0,1),(1,0)$. Route the batch, compute $L_{\text{bal}}$ and its gradient, then apply capacity $C=2$.

*Solution:*

1. *Router* (@def-topk-routing). Experts are listed in order of $p$; ties go to the smaller number.

    | $t$ | $z=xW_g$ | $p$ | chosen |
    |---|---|---|---|
    | 1 | $1,0,0$ | $.5761,.2119,.2119$ | 1, 2 |
    | 2 | $0,1,-1$ | $.2447,.6652,.0900$ | 2, 1 |
    | 3 | $1,1,-1$ | $.4683,.4683,.0634$ | 1, 2 |
    | 4 | $2,-1,1$ | $.7054,.0351,.2595$ | 1, 3 |

2. *Outputs without a capacity limit.* Gates and expert outputs are in the order of the chosen experts.

    | $t$ | gates | expert outputs | $y_t$ |
    |---|---|---|---|
    | 1 | $.7311,.2689$ | $(1,0),(2,0)$ | $1.269,\ 0$ |
    | 2 | $.7311,.2689$ | $(0,0),(0,1)$ | $0,\ .2689$ |
    | 3 | $.5,.5$ | $(1,1),(2,0)$ | $1.5,\ .5$ |
    | 4 | $.7311,.2689$ | $(2,-1),(-1,2)$ | $1.193,\ -.1932$ |

3. *Balance term.* First choices are experts $1,2,1,1$, so $s=(.75,.25,0)$. The column means of $p$ are $P=(.4986,.3452,.1562)$. Then $L_{\text{bal}}=3\sum_es_eP_e=1.381$.

4. *Gradient* (@prp-balance-gradient), with $\alpha E/M=3/4$.

    | $t$ | $\partial L_{\text{bal}}/\partial z_t$ |
    |---|---|
    | 1 | $.1145,\ -.0374,\ -.0771$ |
    | 2 | $.0734,\ -.0498,\ -.0236$ |
    | 3 | $.0989,\ -.0767,\ -.0223$ |
    | 4 | $.1123,\ -.0076,\ -.1047$ |

5. *Capacity* $C=2$. Without a limit the experts would get $4,3,1$ tokens. In token order, experts $1$ and $2$ take tokens $1$ and $2$ and are then full.

    | $t$ | kept by | $y_t$ |
    |---|---|---|
    | 1 | 1, 2 | $1.269,\ 0$ |
    | 2 | 2, 1 | $0,\ .2689$ |
    | 3 | none | $0,\ 0$ |
    | 4 | 3 only | $-.2689,\ .5379$ |

:::
