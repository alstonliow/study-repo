<!-- Added 2026-12-28: our own numbers, computed by a script. The regression data are those of the boosting example. -->

::: {#exm-cart-regression .example name="A regression tree on six points"}

*Problem:* grow a regression tree of depth $2$ for $x=1,\dots,6$ with $y=1,2,2,5,6,6$.

*Solution:*

1. The sum is $s=22$, the sum of squares is $106$, and $\operatorname{SSE}=106-\frac{22^2}6\approx25.33$.

2. Move the threshold from left to right and update $s_L$:

   | $t$ | $n_L$ | $s_L$ | score $\frac{s_L^2}{n_L}+\frac{s_R^2}{n_R}$ | cost $106-$ score |
   |---|---|---|---|---|
   | $1.5$ | $1$ | $1$ | $1+88.2=89.2$ | $16.8$ |
   | $2.5$ | $2$ | $3$ | $4.5+90.25=94.75$ | $11.25$ |
   | $3.5$ | $3$ | $5$ | $8.33+96.33=104.67$ | $1.33$ |
   | $4.5$ | $4$ | $10$ | $25+72=97$ | $9$ |
   | $5.5$ | $5$ | $16$ | $51.2+36=87.2$ | $18.8$ |

   The best split is $t=3.5$.

3. *Left node*, $y=1,2,2$: $t=1.5$ gives $1+8=9$, the whole sum of squares, so its cost is $0$; $t=2.5$ gives $4.5+4=8.5$. Take $t=1.5$, with leaves $1$ and $2$.

4. *Right node*, $y=5,6,6$: $t=4.5$ gives $25+72=97$, again the whole sum of squares. The leaves are $5$ and $6$.

The tree reproduces the training data. With depth $1$ the leaves would be $\frac53$ and $\frac{17}3$, with cost $1.33$.

:::

::: {#exm-cart-classification .example name="A classification tree with the Gini index"}

*Problem:* the same $x$, now with the classes $1,1,0,0,1,0$. Grow a classification tree.

*Solution:*

1. For two classes a side with $a$ and $b$ examples costs $\frac{2ab}{a+b}$. The root costs $\frac{2\cdot3\cdot3}6=3$.

2. First split:

   | $t$ | classes on the left | classes on the right | cost |
   |---|---|---|---|
   | $1.5$ | $1$ | $1,0,0,1,0$ | $0+2.4=2.4$ |
   | $2.5$ | $1,1$ | $0,0,1,0$ | $0+1.5=1.5$ |
   | $3.5$ | $1,1,0$ | $0,1,0$ | $1.33+1.33=2.67$ |
   | $4.5$ | $1,1,0,0$ | $1,0$ | $2+1=3$ |
   | $5.5$ | $1,1,0,0,1$ | $0$ | $2.4+0=2.4$ |

   The best split is $t=2.5$. Its left side is pure: a leaf of class $1$.

3. On the right, the classes $0,0,1,0$ belong to $x=3,4,5,6$. The thresholds $3.5,4.5,5.5$ cost $1.33,1,1.33$. Take $4.5$; the left side is a leaf of class $0$.

4. The classes $1,0$ of $x=5,6$ are split at $5.5$.

So the prediction is $1$ for $x\le2.5$ and for $4.5<x\le5.5$, and $0$ elsewhere. The sum of squared errors of the numbers $1,1,0,0,1,0$ is half of each of these costs (@prp-cart-split), so a regression tree on them makes the same splits.

:::
