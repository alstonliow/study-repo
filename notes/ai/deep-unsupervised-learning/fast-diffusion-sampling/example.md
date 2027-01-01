<!-- Added 2027-01-01: our own numbers, computed in Python. -->

::: {#exm-fast-diffusion-sampling-run .example name="DDIM and guidance on two points" level="medium"}

*Problem:* Data are $+1$ or $-1$ with equal chance, $\beta=(0.1,0.2,0.3,0.4)$, so $\bar\alpha=(0.9,0.72,0.504,0.3024)$. With the exact predictor, run DDIM from $x_4=0.8$ along the times $4,2,0$, and guide the first step towards $+1$.

*Solution:*

1. The exact predictor is

$$
\varepsilon(x,t)=\frac{x-\sqrt{\bar\alpha_t}\tanh\bigl(\sqrt{\bar\alpha_t}\,x/(1-\bar\alpha_t)\bigr)}{\sqrt{1-\bar\alpha_t}}.
$$

2. DDIM (@def-ddim) with $\eta=0$:

| step | $\varepsilon$ | $\hat x_0$ | new $x$ |
|---|---|---|---|
| $4\to2$ | 0.5901 | 0.5585 | 0.7862 |
| $2\to0$ | $-0.09077$ | 0.9831 | 0.9831 |

3. The same first step with $\eta=1$ and $z=0.5$: $\sigma=0.4825$, the coefficient of $\varepsilon$ is $c=0.2173$, and the new $x$ is $0.8433$.

4. Guidance (@def-classifier-free-guidance) at $x=0.8$, $t=4$. Given the condition "$+1$" the noise is $\varepsilon_c=(x-\sqrt{\bar\alpha_4})/\sqrt{1-\bar\alpha_4}=0.2994$; without it, $\varepsilon_\varnothing=0.5901$.

| $w$ | $\tilde\varepsilon$ | $\hat x_0$ |
|---|---|---|
| 0 | 0.2994 | 1.000 |
| 1 | 0.008738 | 1.442 |
| 3 | $-0.5726$ | 2.325 |

5. With $w>0$ the estimate $\hat x_0$ leaves the range of the data. This is why implementations clip it.

:::
