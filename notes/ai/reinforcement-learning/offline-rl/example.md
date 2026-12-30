<!-- Added 2026-12-30: our own numbers, computed by script. -->

::: {#exm-offline-rl-expectile-cql .example name="Expectiles and the CQL penalty in one state" level="medium"}

*Problem:* One state has four actions with current values $Q=(1,2,6,10)$. The data contain $a_1,a_2,a_3$ once each and never $a_4$. Compute the expectiles that IQL would fit, its policy weights for $\lambda=1$, and one gradient step on the CQL penalty.

*Solution:*

1. The largest value over all actions is $10$, over the actions in the data $6$.

2. By @prp-expectile the expectile $m$ of $\{1,2,6\}$ solves $\tau\sum(x-m)_+=(1-\tau)\sum(m-x)_+$. For $\tau=0.9$ and $2\le m\le6$ this is $0.9(6-m)=0.1\bigl((m-1)+(m-2)\bigr)$, so $m=57/11$.

| $\tau$ | 0.5 | 0.7 | 0.9 | 0.99 |
|---|---|---|---|---|
| $V$ | 3 | 3.923 | 5.182 | 5.911 |

As $\tau$ grows, $V$ approaches $6$, the best value in the data, and never $10$.

3. To fit $V$ by gradient descent, start at $V=0$ with $\tau=0.9$. All three errors $Q-V$ are positive, so the derivative of the mean loss is $-2\cdot0.9\cdot(1+2+6)/3=-5.4$. A step of size $0.1$ gives $V=0.54$.

4. With $V=57/11$ the weights $e^{Q-V}$ for $a_1,a_2,a_3$ are $0.01527$, $0.04151$ and $2.266$. Divided by their sum they are $0.006573$, $0.01787$ and $0.9756$. In one state with a table as policy, these are the fitted probabilities; $a_4$ gets $0$. The normalised weights do not depend on $V$.

5. For CQL, $\log\sum_ae^{Q(a)}\approx10.02$. The three penalties are $9.019$, $8.019$ and $4.019$, with mean $7.019$.

6. The derivative of the mean penalty in $Q(a)$ is $p(a)$ minus the share of $a$ in the data, with $p=\operatorname{softmax}Q$. A step of size $1$ on the penalty alone gives:

| | $a_1$ | $a_2$ | $a_3$ | $a_4$ |
|---|---|---|---|---|
| $p(a)$ | 0.0001 | 0.0003 | 0.0180 | 0.9816 |
| share | 1/3 | 1/3 | 1/3 | 0 |
| derivative | $-0.3332$ | $-0.3330$ | $-0.3154$ | $0.9816$ |
| new $Q$ | 1.333 | 2.333 | 6.315 | 9.018 |

7. The unseen action $a_4$ goes down and the three seen actions go up. The mean penalty falls from $7.019$ to $5.758$.

:::
