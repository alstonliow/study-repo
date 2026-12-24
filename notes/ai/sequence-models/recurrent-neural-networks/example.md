<!-- Added 2026-12-25 (path stage 3): a run with numbers of our own, computed by a script. -->

::: {#exm-recurrent-neural-networks-bptt .example name="Backpropagation through time on a scalar RNN" level="easy"}

*Problem:* The scalar RNN of @exm-rnn-gradient-flow, $h_t=\tanh(w_{hh}h_{t-1}+w_{xh}x_t+b)$, has $w_{hh}=0.5$, $w_{xh}=1$, $b=0$ and $h_0=0$. The inputs are $x=(1,0,0,0)$ and the loss is $L=h_4$. Compute the gradients by @def-bptt.

*Solution:*

1. Forward: $h_1,\dots,h_4$ are $0.7616$, $0.3634$, $0.1797$, $0.08962$.

2. Backward from $t=4$: $d$ is the gradient of $h_t$, and $a=(1-h_t^2)\,d$. Then $0.5\,a$ is passed on to $h_{t-1}$: it is the $d$ of the next row. At $t=4$, $d=\partial L/\partial h_4=1$.

| $t$ | $d$ | $a$ | $a\,h_{t-1}$ |
|---|---|---|---|
| 4 | 1 | 0.992 | 0.1783 |
| 3 | 0.496 | 0.48 | 0.1744 |
| 2 | 0.24 | 0.2083 | 0.1586 |
| 1 | 0.1041 | 0.04374 | 0 |

3. Summing over $t$: $\partial L/\partial w_{hh}=0.5113$ (column $a\,h_{t-1}$) and $\partial L/\partial b=1.724$ (column $a$). Only $x_1$ is not $0$, so $\partial L/\partial w_{xh}=0.04374$, the value of $a$ at $t=1$. The last value passed on, $0.5\cdot0.04374=0.02187$, is $\partial L/\partial h_0$.

4. Each step multiplies the gradient by $(1-h_t^2)\,w_{hh}\le0.5$: after three steps back it has shrunk from $1$ to about $0.1$.

:::
