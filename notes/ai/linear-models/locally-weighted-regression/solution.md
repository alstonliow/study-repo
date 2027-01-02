<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-1-q2" status="draft"}
**(a)**

1. $\ell$ is strictly concave: $H=X^TDX-\lambda I$ with $D_{ii}\le0$, so $v^THv\le-\lambda\lVert v\rVert^2<0$ for $v\ne0$. It therefore has at most one maximiser, and the penalty makes it have one.

2. Newton-Raphson: start at $\theta=0$ and repeat $\theta\leftarrow\theta-H^{-1}\nabla_\theta\ell(\theta)$ until the gradient is numerically zero. Halving the step while it would lower $\ell$ costs little and prevents overshooting.

3. Predict $y=1$ when $h_\theta(x)>0.5$, that is, when $\theta^Tx>0$.

4. If $\tau$ is so small that every $w^{(i)}$ underflows to $0$, the gradient at $\theta=0$ is already $0$, so $h_\theta(x)=\tfrac12$ and the prediction is $0$.

The problem asks for a MATLAB file; here is the same function in Python.

```{.python}
import numpy as np


def lwlr(X_train, y_train, x, tau, lam=1e-4):
    w = np.exp(-((X_train - x) ** 2).sum(axis=1) / (2 * tau**2))

    def ell(t):
        s = X_train @ t
        losses = y_train * np.logaddexp(0, -s) + (1 - y_train) * np.logaddexp(0, s)
        return -lam / 2 * t @ t - w @ losses

    theta = np.zeros(X_train.shape[1])
    for _ in range(100):
        h = 1 / (1 + np.exp(-(X_train @ theta)))
        grad = X_train.T @ (w * (y_train - h)) - lam * theta
        if np.abs(grad).max() < 1e-10:
            break
        H = -(X_train.T * (w * h * (1 - h))) @ X_train - lam * np.eye(len(theta))
        step = -np.linalg.solve(H, grad)
        t = 1.0
        while ell(theta + t * step) < ell(theta) and t > 1e-8:
            t /= 2
        theta = theta + t * step
    return int(x @ theta > 0)
```

**(b)** The data (69 examples, 2 inputs, 32 with $y=1$) are used as loaded, without a column of ones. The training error counts the examples that are misclassified when their own input is the query; the boundary is the prediction on a grid over $[-1,1]^2$.

| $\tau$ | training error | prediction over the square |
|---|---|---|
| 0.01 | 0/69 | almost everywhere $0$, with small islands of $1$ around positive examples |
| 0.05 | 0/69 | a strongly curved boundary with pockets around single points |
| 0.1 | 0/69 | much the same, a little smoother |
| 0.5 | 15/69 | one smooth, slightly curved boundary |
| 1.0 | 16/69 | closer to a straight line |
| 5.0 | 17/69 | a straight line to the eye |

1. A small $\tau$ lets only the nearest examples count, so the classifier copies local labels: no training error, and a boundary that follows the noise (@def-overfitting). Far from all data there is nothing to fit, which is why at $\tau=0.01$ the background is class $0$.

2. A large $\tau$ makes every $w^{(i)}$ close to $1$, so all queries get almost the same $\theta$, and the boundary becomes straight.

3. So unweighted logistic regression has a linear boundary $\theta^Tx=0$. Fitting it ($w^{(i)}=1$) gives $\theta\approx(2.92,-0.25)$: the line $x_2\approx11.5\,x_1$, nearly vertical through the origin, with $17$ of $69$ examples on the wrong side. With a column of ones added, the line hardly moves ($\theta\approx(0.03,\,2.93,\,-0.26)$).
:::
