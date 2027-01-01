<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-generative-adversarial-networks-step .example name="One step of each player on the line"}

*Problem:* Let $G(z)=az+b$ and let the discriminator have the logit $s(x)=wx+c$. Start at $a=1$, $b=0$, $w=1$, $c=0$. The real batch is $(2,3)$ and the noise batch is $(-1,1)$. Take one plain gradient step of @def-gan-training for each player with rate $0.5$, using the same noise twice.

*Solution:*

1. Discriminator step. The generated points are $(-1,1)$.

| point | $x$ | $D=\sigma(s)$ |
|--|--|--|
| real | 2, 3 | 0.8808, 0.9526 |
| generated | −1, 1 | 0.2689, 0.7311 |

The loss is $L_D=0.9010$.

2. The gradient of $L_D$ is the mean of $-(1-D)(x,1)$ over the real points plus the mean of $D\,(x,1)$ over the generated ones. It is $(0.04072,0.4167)$ in $(w,c)$.

3. The new values are $w=0.9796$, $c=-0.2083$, and $L_D=0.8203$.

4. Generator step, with the new discriminator. At the two generated points $D=(0.2336,0.6838)$ and $L_G=0.9171$.

5. By the chain rule, $\partial L_G/\partial a$ and $\partial L_G/\partial b$ are the means of $-(1-D)\,w\,z$ and $-(1-D)\,w$. They give $(0.2205,-0.5303)$.

6. The new values are $a=0.8897$, $b=0.2651$, and $L_G=0.7598$.

7. Compare the minimax loss, the mean of $\log(1-D)$, at the same point. Its gradient is the mean of $-D\,w\,(z,1)$, equal to $(-0.2205,-0.4494)$. In $a$ the two losses push in opposite directions.

8. A check of @thm-gan-optimal-discriminator on three points: let $p_{\text{data}}=(0.5,0.5,0)$ and $p_g=(0,0.5,0.5)$. Then $D^*=(1,0.5,0)$ and $V=-0.6931$. The Jensen–Shannon divergence is $0.3466=(V+\log4)/2$.

:::
