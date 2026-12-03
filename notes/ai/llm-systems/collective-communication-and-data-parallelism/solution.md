<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-ring-all-reduce-code" status="draft"}
```{.python}
import numpy as np


def ring_all_reduce(vectors):
    n = len(vectors)
    data = [np.array(v, dtype=np.float64).reshape(n, -1) for v in vectors]
    size = data[0].shape[1]
    sent = 0
    # reduce-scatter: in step s, rank r sends piece (r - s) mod n to rank r + 1
    for s in range(n - 1):
        msgs = [(r, (r - s) % n, data[r][(r - s) % n].copy()) for r in range(n)]
        for r, piece, payload in msgs:
            data[(r + 1) % n][piece] += payload
            sent += size
    # now rank r holds the finished piece (r + 1) mod n; all-gather it round the ring
    for s in range(n - 1):
        msgs = [(r, (r + 1 - s) % n, data[r][(r + 1 - s) % n].copy()) for r in range(n)]
        for r, piece, payload in msgs:
            data[(r + 1) % n][piece] = payload
            sent += size
    return [d.reshape(-1) for d in data], sent // n
```
:::
