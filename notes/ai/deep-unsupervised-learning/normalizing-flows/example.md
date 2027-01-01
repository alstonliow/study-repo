<!-- Added 2027-01-01: own example, every number computed by script and the gradient checked by finite differences. -->

::: {#exm-normalizing-flows-coupling .example name="One coupling layer in the plane"}

*Problem:* One layer (@def-coupling-layer) in $\mathbb R^2$ has $x_1=z_1$ and $x_2=e^{s}z_2+m$, with $s=\tanh(pz_1+q)$ and $m=rz_1+t$. Start at $(p,q,r,t)=(0.5,0,1,0)$. For the data $(1,2)$ and $(-1,0)$ compute the loss, one gradient step with rate $0.1$, and the sample made from $\mathbf z=(1,-1)$.

*Solution:*

1. Invert: $z_1=x_1$ and $z_2=(x_2-m)e^{-s}$. The loss of one point is $\tfrac12(z_1^2+z_2^2)+\log2\pi+s$.

| $\mathbf x$ | $s$ | $m$ | $z_2$ | loss |
|--|--|--|--|--|
| (1, 2) | 0.4621 | 1 | 0.6299 | 2.998 |
| (−1, 0) | −0.4621 | −1 | 1.587 | 3.136 |

The mean loss is $3.067$.

2. For one point, $\partial\ell/\partial s=1-z_2^2$ and $\partial\ell/\partial m=-z_2e^{-s}$.

| $\mathbf x$ | $\partial\ell/\partial s$ | $\partial\ell/\partial m$ |
|--|--|--|
| (1, 2) | 0.6032 | −0.3968 |
| (−1, 0) | −1.520 | −2.520 |

3. By the chain rule the derivatives in $(p,q,r,t)$ are the means over the two points of $\ell_s(1-s^2)x_1$, $\ell_s(1-s^2)$, $\ell_mx_1$ and $\ell_m$, where $\ell_s$, $\ell_m$ are the columns above. The result is $(0.8349,-0.3605,1.062,-1.458)$.

4. One step gives $(p,q,r,t)=(0.4165,0.0360,0.8938,0.1458)$ and the mean loss $2.756$.

5. Sampling with the starting parameters: $x_1=1$, $s=\tanh0.5=0.4621$, $m=1$, so $x_2=e^{0.4621}(-1)+1=-0.5874$.

:::
