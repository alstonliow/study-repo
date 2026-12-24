
::: {#prob-accuracy-interval-code .problem .coding origin="self" source="res-stanford-cs224n-assignments-ps4" packages="numpy"}
Write `accuracy_interval(correct, n)` for @prp-accuracy-error. `correct` is the number of correct answers out of `n` problems ($n\ge1$). Return `(p_hat, lo, hi)` where `p_hat = correct / n` and `lo, hi = p_hat -/+ 1.96 * sqrt(p_hat * (1 - p_hat) / n)`, with `lo` clipped below at `0.0` and `hi` clipped above at `1.0`. Also write `wilson_interval(correct, n)`, returning `(lo, hi)` of @def-wilson-interval with `z = 1.96`, and `distinguishable(a, b)`, where `a` and `b` are sequences of `0` and `1` of equal length $n\ge2$ that say which of the same problems each model solved. It is true when the mean of `a - b` differs from `0` by more than `1.96` standard errors (@prp-paired-accuracy-difference).

```{.python .starter}
import numpy as np


def accuracy_interval(correct, n):
    ...


def wilson_interval(correct, n):
    ...


def distinguishable(a, b):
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


def test_wilson():
    lo, hi = wilson_interval(0, 10)
    assert abs(lo) < 1e-9 and abs(hi - 0.2775) < 1e-3
    lo, hi = wilson_interval(70, 100)
    assert abs(lo - 0.6042) < 1e-3 and abs(hi - 0.7811) < 1e-3


def test_distinguishable():
    both, neither = [1] * 70, [0] * 21
    a = both + [0] * 8 + [1] + neither
    b = both + [1] * 8 + [0] + neither
    assert distinguishable(a, b)
    assert distinguishable(b, a)
    c = both + [0] * 5 + [1] * 4 + neither
    d = both + [1] * 5 + [0] * 4 + neither
    assert not distinguishable(c, d)
    assert not distinguishable(a, a)
```
:::
