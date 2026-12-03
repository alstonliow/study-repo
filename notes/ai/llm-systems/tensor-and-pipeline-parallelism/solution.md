<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-tensor-parallel-mlp-code" status="draft"}
```{.python}
import numpy as np


def tensor_parallel_mlp(X, W1, W2, n):
    F = W1.shape[1]
    width = F // n
    out = np.zeros((X.shape[0], W2.shape[1]))
    for r in range(n):
        cols = slice(r * width, (r + 1) * width)
        out += np.maximum(X @ W1[:, cols], 0) @ W2[cols, :]
    return out
```
:::
