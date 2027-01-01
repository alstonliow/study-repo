<!-- Added 2027-01-01: our own numbers, computed in Python (numpy). -->

::: {#exm-score-based-sde-run .example name="Reverse VP SDE for two points" level="medium"}

*Problem:* Data are $\pm1$ with equal chance. Take the VP SDE (@prp-ve-vp-sde) with $\beta(t)=0.1+19.9t$ on $[0,1]$, our choice. Sample with the exact score and compare the reverse SDE, the probability flow ODE and a corrector.

*Solution:*

1. Here $B(t)=0.1t+9.95t^2$. By @prp-vp-kernel, $x_t$ given $x_0=\pm1$ is Gaussian with mean $\pm\mu$ and variance $v$, where $\mu=e^{-B/2}$ and $v=1-e^{-B}$. The score of the mixture is $s(x,t)=\bigl(\mu\tanh(\mu x/v)-x\bigr)/v$.

2. The reverse scheme (@thm-reverse-sde), with drift $d=\beta x/2+\beta s$, is $x\gets x+dh+\sqrt{\beta h}\,z$. Four steps of $h=0.25$ from $x=0.8$:

| $t$ | $\beta$ | $s$ | $d$ | $z$ | new $x$ |
|---|---|---|---|---|---|
| 1 | 20 | $-0.8000$ | $-8.000$ | 0.5 | $-0.08197$ |
| 0.75 | 15.025 | 0.08197 | 0.6158 | $-1$ | $-1.866$ |
| 0.5 | 10.05 | 1.869 | 9.407 | 0.3 | 0.9610 |
| 0.25 | 5.075 | $-0.6538$ | $-0.8796$ | 0 | 0.7411 |

3. Four steps are far too coarse. Now run @def-predictor-corrector with $M=0$, $t_{\min}=0.001$ and $20000$ chains. The random numbers come from numpy's `default_rng(0)`: first the $20000$ starts, then $20000$ values of $z$ at each step but the last. A good sampler gives $\lvert x\rvert$ near $1$ (other random numbers give slightly different figures):

| steps | mean of $\lvert x\rvert$ | std of $\lvert x\rvert$ |
|---|---|---|
| 4 | 0.6720 | 0.5813 |
| 100 | 1.000 | 0.0286 |
| 1000 | 0.9999 | 0.0076 |

4. One step of each kind from $x=0.8$ at $t=0.5$ with $h=0.05$, where $s=-0.7956$:
   - reverse SDE with $z=0.5$: $x=0.9557$;
   - probability flow ODE (@thm-probability-flow-ode), $x\gets x+(\beta x/2+\beta s/2)h$: $x=0.8011$;
   - corrector (@def-predictor-corrector) after the first of these, at $t=0.45$, where the score at $0.9557$ is $-0.9430$, with $\epsilon=0.02$ and $z=-0.4$: $x=0.8897$.

:::
