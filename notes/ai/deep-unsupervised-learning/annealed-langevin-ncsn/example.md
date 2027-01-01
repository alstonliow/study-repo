<!-- Added 2027-01-01: own example, every number computed by script. -->

::: {#exm-annealed-langevin-ncsn-dsm .example name="A training step and four sampling steps"}

*Problem:* The data are the two points $-1$ and $1$.

1. Train $s(y)=\theta y$ at the level $\sigma=0.5$ with the loss of @def-ncsn for one level. Start at $\theta=-1$, use the noise $z=(1,-0.5)$ for the two points, and take one gradient step with rate $0.5$.
2. Run @def-annealed-langevin with the exact score, levels $\sigma=(1,0.5)$, $\varepsilon=0.1$, $T=2$, start $x=0.5$ and noise $z=(0.3,-1.2,0.8,0.5)$.

*Solution:*

1. The noisy points are $y=x+\sigma z$. The residual is $\sigma s(y)+z$.

| $x$ | $z$ | $y$ | $s(y)$ | residual |
|--|--|--|--|--|
| −1 | 1 | −0.5 | 0.5 | 1.25 |
| 1 | −0.5 | 0.75 | −0.75 | −0.875 |

2. The loss is the mean of half the squared residuals, $0.5820$. Its derivative in $\theta$ is the mean of residual times $\sigma y$, which is $-0.3203$.

3. The step gives $\theta=-0.8398$, and the loss on the same noise is $0.5320$.

4. For sampling, the noisy density is $q_\sigma=\tfrac12\mathcal N(-1,\sigma^2)+\tfrac12\mathcal N(1,\sigma^2)$. The ratio of its two parts at $x$ is $e^{2x/\sigma^2}$, so by @prp-score-ignores-weights the weights are $r_{\pm}=(1\pm\tanh(x/\sigma^2))/2$. The score is therefore

$$
\nabla\log q_\sigma(x)=\frac{\tanh(x/\sigma^2)-x}{\sigma^2}.
$$

5. The step sizes are $\alpha=\varepsilon\sigma^2/0.5^2$. Each row computes the new $x$ as $x+\tfrac\alpha2s+\sqrt\alpha\,z$.

| $\sigma$ | $\alpha$ | $x$ | $s$ | $\alpha s/2$ | $\sqrt\alpha\,z$ | new $x$ |
|--|--|--|--|--|--|--|
| 1 | 0.4 | 0.5 | −0.0379 | −0.0076 | 0.1897 | 0.6822 |
| 1 | 0.4 | 0.6822 | −0.0892 | −0.0178 | −0.7589 | −0.0946 |
| 0.5 | 0.1 | −0.0946 | −1.067 | −0.0534 | 0.2530 | 0.1050 |
| 0.5 | 0.1 | 0.1050 | 1.168 | 0.0584 | 0.1581 | 0.3215 |

:::
