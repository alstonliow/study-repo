<!-- Added 2027-01-01: our own numbers, computed in Python. -->

::: {#exm-flow-matching-run .example name="One training step and four sampling steps" level="medium"}

*Problem:* (a) Take the model $v(x,t)=ax+ct$ with $a=1$, $c=0$ and the pairs $(x_0,x_1,t)=(0.5,1,0.5)$ and $(-1,-1,0.8)$. Do one gradient step of size $0.1$. (b) For data $\pm1$ with equal chance, sample from $x_0=0.5$ with the exact velocity in $4$ steps.

*Solution:*

1. Points, targets and predictions (@def-conditional-flow-matching):

| pair | 1 | 2 |
|---|---|---|
| $x_t=(1-t)x_0+tx_1$ | 0.75 | $-1$ |
| target $x_1-x_0$ | 0.5 | 0 |
| prediction $ax_t+ct$ | 0.75 | $-1$ |
| residual $r$ | 0.25 | $-1$ |

2. The loss is the mean of $r^2$: $0.53125$. Then $\partial L/\partial a=\text{mean}(2rx_t)=1.1875$ and $\partial L/\partial c=\text{mean}(2rt)=-0.675$.
3. The step gives $a=0.8812$, $c=0.0675$ and loss $0.3611$.
4. For sampling, $\mathbb E[x_1\mid x_t=x]=\tanh\bigl(tx/(1-t)^2\bigr)$, so $u_t(x)=\bigl(\tanh(tx/(1-t)^2)-x\bigr)/(1-t)$.
5. Euler steps with $h=0.25$:

| $t$ | $x$ | $\mathbb E[x_1\mid x]$ | $u$ | next $x$ |
|---|---|---|---|---|
| 0 | 0.5 | 0 | $-0.5$ | 0.375 |
| 0.25 | 0.375 | 0.1651 | $-0.2798$ | 0.3050 |
| 0.5 | 0.3050 | 0.5442 | 0.4783 | 0.4246 |
| 0.75 | 0.4246 | 0.9999 | 2.301 | 0.9999 |

6. The velocity first pulls towards the mean of the data, $0$, and later commits to $+1$.

:::
