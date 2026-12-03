<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-group-advantages-code" status="draft"}
```{.python}
import numpy as np


def group_advantages(rewards, group_size, eps=1e-6):
    r = np.asarray(rewards, dtype=np.float64).reshape(-1, group_size)
    mu = r.mean(axis=1, keepdims=True)
    sigma = r.std(axis=1, keepdims=True)
    return ((r - mu) / (sigma + eps)).reshape(-1)
```
:::

::: {.solution for="prob-clipped-policy-loss-code" status="draft"}
```{.python}
import numpy as np


def clipped_pg_loss(logp, logp_old, adv, eps):
    w = np.exp(logp - logp_old)
    A = adv[:, None]
    obj = np.minimum(A * w, A * np.clip(w, 1 - eps, 1 + eps))
    return float(-obj.mean(axis=1).mean())
```
:::
