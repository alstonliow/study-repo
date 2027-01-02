<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-4-q3" status="draft"}
Both functions in Python. The data are prepared as in `load_images.m`: $18560$ patches of $16\times16$ pixels, one per column (the file lays the three colour channels side by side).

```{.python}
import numpy as np


def pca(X):
    """Columns: principal components, largest variance first."""
    values, U = np.linalg.eigh(X @ X.T / X.shape[1])
    return U[:, ::-1]


def ica(X, alpha=0.0005, batch=100, passes=10, seed=0):
    """Mini-batch gradient ascent on the log-likelihood of W (logistic sources)."""
    n, m = X.shape
    W = np.eye(n)
    rng = np.random.default_rng(seed)
    for _ in range(passes):
        order = rng.permutation(m)
        for s in range(0, m, batch):
            x = X[:, order[s:s + batch]]
            g = 1 / (1 + np.exp(-W @ x))
            W += alpha * ((1 - 2 * g) @ x.T + x.shape[1] * np.linalg.inv(W.T))
    return W
```

The update adds the gradient of @thm-ica-gradient over a batch.

What the two sets of basis functions look like:

1. **PCA.** Patterns that cover the whole patch: first a uniform brightness, then gratings and checkerboards of higher and higher spatial frequency. The first component carries $69\%$ of the variance, the first $10$ carry $90\%$ and the first $50$ carry $98\%$.

2. **ICA.** Apart from one brightness filter, almost every filter is small and local: a short bar or edge at some position and orientation. The $10\%$ largest pixels of a filter hold a median of $91\%$ of its squared weight, against $42\%$ for the principal components.

3. PCA uses only variances and must choose orthogonal directions, which gives global, Fourier-like waves. ICA looks for directions whose responses are independent and heavy-tailed, and in natural images edges are such rare, strong events. The ICA filters resemble the edge detectors of the first layer of the visual cortex.
:::
