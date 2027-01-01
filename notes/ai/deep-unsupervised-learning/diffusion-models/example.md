<!-- Added 2027-01-01: our own numbers, computed in Python. -->

::: {#exm-diffusion-models-run .example name="DDPM with four steps on two points" level="medium"}

*Problem:* Take $T=4$ and $\beta=(0.1,0.2,0.3,0.4)$, and one-dimensional data equal to $+1$ or $-1$ with equal chance. Compute a forward jump and its posterior, one training step of $\varepsilon_\theta(x,t)=ax+b$, and a sampling run with the exact noise predictor.

*Solution:*

1. The schedule. $\beta_T$ is small here, so $x_4$ is not yet close to pure noise.

| $t$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $\bar\alpha_t$ | 0.9 | 0.72 | 0.504 | 0.3024 |
| $\tilde\beta_t$ | 0 | 0.07143 | 0.1694 | 0.2844 |

2. Forward jump (@prp-diffusion-marginal) with $x_0=1$, $\varepsilon=0.5$, $t=3$: $x_3=\sqrt{0.504}+0.5\sqrt{0.496}=1.062$.

3. Posterior (@prp-diffusion-posterior): the coefficients are $0.5132$ for $x_0$ and $0.4723$ for $x_3$, so $\tilde\mu_3=1.015$. The formula with $\varepsilon$ gives the same $1.015$.

4. Training step (@def-ddpm) from $a=0.5$, $b=0$ on the batch $(x_0,t,\varepsilon)=(1,2,0.5)$, $(-1,4,1)$:

| sample | 1 | 2 |
|---|---|---|
| $x_t$ | 1.113 | 0.2853 |
| prediction $ax_t+b$ | 0.5566 | 0.1427 |
| difference $r$ | 0.05655 | $-0.8573$ |

5. The loss is the mean of $r^2$: $0.3691$. Its derivatives are $\text{mean}(2rx_t)=-0.1817$ and $\text{mean}(2r)=-0.8008$. A step of size $0.1$ gives $a=0.5182$, $b=0.08008$ and loss $0.3104$.

6. The exact predictor is the one with the smallest expected squared error: the mean of $\varepsilon$ given $x_t=x$, that is $(x-\sqrt{\bar\alpha_t}\,\mathbb E[x_0\mid x])/\sqrt{1-\bar\alpha_t}$. Here the mean of $x_0$ is $\tanh\bigl(\sqrt{\bar\alpha_t}\,x/(1-\bar\alpha_t)\bigr)$, so

$$
\varepsilon(x,t)=\frac{x-\sqrt{\bar\alpha_t}\tanh\bigl(\sqrt{\bar\alpha_t}\,x/(1-\bar\alpha_t)\bigr)}{\sqrt{1-\bar\alpha_t}}.
$$

7. Sampling from $x_4=0.8$ with the noises $z$ given. Each row computes the mean of the reverse step and adds $\sqrt{\tilde\beta_t}\,z$.

| $t$ | $x_t$ | $\varepsilon$ | mean | $z$ | $x_{t-1}$ |
|---|---|---|---|---|---|
| 4 | 0.8 | 0.5901 | 0.6679 | 0.5 | 0.9346 |
| 3 | 0.9346 | 0.4489 | 0.8885 | $-1$ | 0.4770 |
| 2 | 0.4770 | $-0.5335$ | 0.7587 | 0.3 | 0.8389 |
| 1 | 0.8389 | $-0.3473$ | 1.000 | 0 | 1.000 |

8. The run ends at the data point $+1$.

:::
