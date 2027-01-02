<!-- Solutions marked status="draft" were written by Claude in our own words,
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs229hw-3-q4" status="draft"}
The function of the problem, in Python; with `plot=True` it draws the assignments and centroids after every iteration.

```{.python}
import matplotlib.pyplot as plt
import numpy as np


def k_means(X, k, seed=0, plot=False):
    rng = np.random.default_rng(seed)
    centers = X[rng.choice(len(X), k, replace=False)].copy()
    clusters = None
    while True:
        new = ((X[:, None, :] - centers[None]) ** 2).sum(axis=2).argmin(axis=1)
        if clusters is not None and (new == clusters).all():
            return clusters, centers
        clusters = new
        for j in range(k):
            if (clusters == j).any():
                centers[j] = X[clusters == j].mean(axis=0)
        if plot:
            plt.figure()
            plt.scatter(*X.T, c=clusters, s=2)
            plt.plot(*centers.T, "kx")
            plt.show()
```

Results on the $5000$ points of `X.dat`, each $k$ run from $50$ random initialisations. $J$ is the sum of squared distances to the assigned centroids.

1. **$k=3$** (2 to 19 iterations). $43$ runs reach $J=168.3$, with centroids near $(-0.62,0.00)$, $(0.13,0.28)$ and $(0.46,-0.28)$ and clusters of $1609$, $1667$ and $1724$ points: the three visible groups. The other $7$ runs stop at $J=499.4$, where two centroids cut the left group in half and one covers the two groups on the right.

2. **$k=4$** (6 to 29 iterations). There are three different end states, each splitting one of the three groups: $J=134.8$ ($14$ runs, the group at $(0.13,0.28)$ split), $J=144.6$ ($20$ runs, the left group) and $J=145.5$ ($16$ runs, the lower right group).

3. So k-means finds a local minimum that depends on the start: run it several times and keep the smallest $J$. $J$ falls from $k=3$ to $k=4$ simply because there are more centroids, so it cannot be used to choose $k$.
:::
