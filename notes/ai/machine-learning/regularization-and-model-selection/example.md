<!-- Added 2026-12-24: our own run on the data of exm-ridge-one-feature, computed with a script in exact fractions. -->

::: {#exm-regularization-and-model-selection-leave-one-out .example name="Choosing lambda by leave-one-out"}

*Problem:* the data $(1,1)$, $(2,2)$, $(3,2)$, ridge regression with one feature and no intercept, $\theta_\lambda=\sum x_iy_i/(\sum x_i^2+\lambda)$. Choose $\lambda\in\{0,1,10\}$ by leave-one-out cross validation, with squared error.

*Solution:*

1. With three examples there are three folds: each leaves one example $(x_k,y_k)$ out, fits $\theta$ on the other two and measures $(\theta x_k-y_k)^2$.

2. The two sums over the training examples are $\sum x_iy_i=10,\,7,\,5$ and $\sum x_i^2=13,\,10,\,5$ when example $1$, $2$ or $3$ is left out.

| left out | $\theta_0$ | error | $\theta_1$ | error | $\theta_{10}$ | error |
|---|---|---|---|---|---|---|
| (1,1) | 10/13 | 9/169 | 5/7 | 4/49 | 10/23 | 169/529 |
| (2,2) | 7/10 | 9/25 | 7/11 | 64/121 | 7/20 | 169/100 |
| (3,2) | 1 | 1 | 5/6 | 1/4 | 1/3 | 1 |
| mean error | | 0.4711 | | 0.2869 | | 1.003 |

3. The smallest mean error is at $\lambda=1$. Fitted on all three examples, $\theta_1=11/15\approx0.7333$.

:::
