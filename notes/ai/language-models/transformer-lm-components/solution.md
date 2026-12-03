<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-rmsnorm-code" status="draft"}
```{.python}
import numpy as np


def rmsnorm(x, g, eps=1e-5):
    x = np.asarray(x, dtype=np.float64)
    rms = np.sqrt((x ** 2).mean(axis=-1, keepdims=True) + eps)
    return x / rms * g
```
:::

::: {.solution for="prob-swiglu-code" status="draft"}
```{.python}
import numpy as np


def swiglu(x, W1, W2, W3):
    x = np.asarray(x, dtype=np.float64)
    a = x @ W1.T
    silu = a * 0.5 * (1.0 + np.tanh(a / 2.0))
    return (silu * (x @ W3.T)) @ W2.T
```
:::

::: {.solution for="prob-rope-code" status="draft"}
```{.python}
import numpy as np


def rope(x, positions, theta=10000.0):
    x = np.asarray(x, dtype=np.float64)
    n, d = x.shape
    freqs = theta ** (-np.arange(0, d, 2) / d)
    angles = np.asarray(positions, dtype=np.float64)[:, None] * freqs[None, :]
    cos, sin = np.cos(angles), np.sin(angles)
    out = np.empty_like(x)
    out[:, 0::2] = x[:, 0::2] * cos - x[:, 1::2] * sin
    out[:, 1::2] = x[:, 0::2] * sin + x[:, 1::2] * cos
    return out
```
:::
