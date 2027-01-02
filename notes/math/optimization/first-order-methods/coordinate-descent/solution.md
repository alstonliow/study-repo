<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-3-q3" status="draft"}
**(a)** Assume $X_i\ne0$ and let $\rho=X_i^T(\vec y-X\bar\theta)$.

1. For a fixed sign $s_i$, the derivative of the objective with respect to $\theta_i$ is
$$X_i^T(X\bar\theta+X_i\theta_i-\vec y)+\lambda s_i=\lVert X_i\rVert^2\theta_i-\rho+\lambda s_i .$$

2. Setting it to $0$ and clipping to the allowed half-line (the objective is a parabola in $\theta_i$):
$$\theta_i^{+}=\max\Big(0,\frac{\rho-\lambda}{\lVert X_i\rVert^2}\Big)\ (s_i=1),\qquad\theta_i^{-}=\min\Big(0,\frac{\rho+\lambda}{\lVert X_i\rVert^2}\Big)\ (s_i=-1).$$

3. Compare them. If $\rho>\lambda$, then $\theta_i^{+}>0$ and $\theta_i^{-}=0$; as $0$ is also allowed for $s_i=1$, $\theta_i^{+}$ is at least as good. If $\rho<-\lambda$, then $\theta_i^{-}$ wins in the same way. Otherwise both are $0$.

4. So the update is the soft threshold of @def-lasso-coordinate-descent:
$$\theta_i=\frac{\mathrm{sign}(\rho)\,\max(\lvert\rho\rvert-\lambda,0)}{\lVert X_i\rVert^2}.$$

**(b)** The residual $\vec y-X\theta$ is updated instead of recomputed, so one sweep costs $O(mn)$.

```{.python}
import numpy as np


def l1ls(X, y, lam, tol=1e-5):
    theta = np.zeros(X.shape[1])
    r = y.copy()                      # y - X theta
    sq = (X**2).sum(axis=0)
    while True:
        old = theta.copy()
        for i in range(X.shape[1]):
            rho = X[:, i] @ r + sq[i] * theta[i]
            new = np.sign(rho) * max(abs(rho) - lam, 0) / sq[i]
            r -= X[:, i] * (new - theta[i])
            theta[i] = new
        if np.linalg.norm(theta - old) < tol:
            return theta
```

**(c)** The data have $m=20$ examples and $n=100$ features, and `theta_true` is non-zero only in features 1 to 5.

| $\lambda$ | non-zero entries | $\lVert\theta-\theta_{\text{true}}\rVert$ |
|---|---|---|
| 0.001 | 22 | 0.068 |
| 0.01 | 19 | 0.067 |
| 0.05 | 17 | 0.066 |
| 0.1 | 14 | 0.072 |
| 0.5 | 6 | 0.176 |
| 1 | 5 | 0.332 |
| 2 | 5 | 0.649 |
| 5 | 3 | 1.435 |
| 10 | 2 | 1.682 |

1. Although there are five times as many features as examples, the five largest entries belong to features 1 to 5 for every $\lambda$ from $0.001$ to $2$, and at $\lambda=1$ and $2$ they are the only non-zero ones.

2. A larger $\lambda$ gives fewer features but shrinks the kept coefficients towards $0$, so the error grows; at $\lambda=5$ and $10$ true features are lost.

3. For feature selection: choose $\lambda$ by cross-validation, keep the features with non-zero coefficients, and fit ordinary least squares on those alone to remove the shrinkage.
:::
