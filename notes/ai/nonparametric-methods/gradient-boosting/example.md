<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-gradient-boosting-logistic .example name="Two rounds with the logistic loss"}

*Problem:* the points $x=1,\dots,6$ have the labels $-,-,+,-,+,+$. Do two rounds of gradient boosting with stumps, the logistic loss and $\nu=1$.

*Solution:*

1. *Start.* There are three labels of each kind, so $f_0=\log(3/3)=0$ and $p_i=\frac12$. The mean loss is $\log2\approx0.693$.

2. *Round 1, residuals.* $r=(-\frac12,-\frac12,\frac12,-\frac12,\frac12,\frac12)$. The thresholds $1.5,\dots,5.5$ leave the squared errors $1.2,\,0.75,\,1.33,\,0.75,\,1.2$. Take $2.5$, the first of the two best.

3. *Round 1, leaves.* On the left $\gamma=\dfrac{-\frac12-\frac12}{\frac14+\frac14}=-2$, on the right $\gamma=\dfrac{\frac12-\frac12+\frac12+\frac12}{4\cdot\frac14}=1$. So $f_1=(-2,-2,1,1,1,1)$, and the mean loss is $0.418$.

4. *Round 2, residuals.* $\sigma(-2)=0.119$ and $\sigma(1)=0.731$, so $r=(-0.119,-0.119,0.269,-0.731,0.269,0.269)$. The best threshold is now $4.5$, with squared error $0.51$.

5. *Round 2, leaves.* On the left $\gamma=\dfrac{-0.119-0.119+0.269-0.731}{2\cdot0.105+2\cdot0.197}=\dfrac{-0.700}{0.603}\approx-1.161$, on the right $\gamma=\dfrac{2\cdot0.269}{2\cdot0.197}\approx1.368$.

6. So $f_2=(-3.16,-3.16,-0.16,-0.16,2.37,2.37)$ and the mean loss is $0.276$. Only $x=3$ is still on the wrong side of $0$.

The leaf means of the residuals would have been $-0.5$ and $0.25$ in round 1. They point in the right direction, but the steps are too short.

:::
