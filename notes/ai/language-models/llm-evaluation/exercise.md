
::: {#prob-accuracy-interval-code .problem .coding origin="self" source="res-stanford-cs224n-assignments-ps4" packages="numpy"}
Write `accuracy_interval(correct, n)` for @prp-accuracy-error. `correct` is the number of correct answers out of `n` problems ($n\ge1$). Return `(p_hat, lo, hi)` where `p_hat = correct / n` and `lo, hi = p_hat -/+ 1.96 * sqrt(p_hat * (1 - p_hat) / n)`, with `lo` clipped below at `0.0` and `hi` clipped above at `1.0`. Also write `distinguishable(c1, c2, n)`, which is true when the two intervals of two models with `c1` and `c2` correct answers on the same `n` problems do not overlap.

```{.python .starter}
import numpy as np


def accuracy_interval(correct, n):
    ...


def distinguishable(c1, c2, n):
    ...
```

```{.python .tests}
import numpy as np


def test_hundred_problems():
    p, lo, hi = accuracy_interval(70, 100)
    assert p == 0.7
    assert abs(lo - 0.6102) < 1e-3 and abs(hi - 0.7898) < 1e-3


def test_clipping():
    assert accuracy_interval(0, 10) == (0.0, 0.0, 0.0)
    p, lo, hi = accuracy_interval(29, 30)
    assert hi == 1.0 and lo < p


def test_distinguishable():
    assert not distinguishable(70, 75, 100)
    assert distinguishable(30, 80, 100)
```
:::
