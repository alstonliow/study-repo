::: {#prob-rmsnorm-code .problem .coding origin="adapted" source="res-cs336-assignments-ps1" packages="numpy"}
Implement root mean square layer normalization (@def-rmsnorm) in NumPy as `rmsnorm(x, g, eps=1e-5)`.

- `x` has shape `(..., d)` and `g` shape `(d,)`; normalize over the last axis and return an array of the shape of `x`.
- Divide by $\sqrt{\tfrac1d\sum_jx_j^2+\varepsilon}$ and multiply by the gain `g`. There is no mean subtraction and no bias.

```{.python .starter}
import numpy as np


def rmsnorm(x, g, eps=1e-5):
    """x / sqrt(mean(x^2) + eps) * g over the last axis."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(0)


def test_unit_rms_with_unit_gain():
    x = rng.normal(size=(3, 5, 8))
    y = rmsnorm(x, np.ones(8), eps=0.0)
    assert y.shape == x.shape
    assert np.allclose(np.sqrt((y ** 2).mean(axis=-1)), 1.0)


def test_scale_invariance_without_eps():
    x = rng.normal(size=(4, 6))
    g = rng.normal(size=6)
    assert np.allclose(rmsnorm(7.5 * x, g, eps=0.0), rmsnorm(x, g, eps=0.0))


def test_gain_and_known_value():
    y = rmsnorm(np.array([3.0, 4.0]), np.array([1.0, 2.0]), eps=0.0)
    rms = np.sqrt((9 + 16) / 2)
    assert np.allclose(y, [3 / rms, 8 / rms])


def test_eps_keeps_zero_finite():
    y = rmsnorm(np.zeros(4), np.ones(4))
    assert np.all(np.isfinite(y)) and np.allclose(y, 0.0)
```
:::

::: {#prob-swiglu-code .problem .coding origin="adapted" source="res-cs336-assignments-ps1" packages="numpy"}
Implement the SwiGLU feed-forward network of @def-swiglu in NumPy as `swiglu(x, W1, W2, W3)`.

- `x` has shape `(..., d)`, `W1` and `W3` have shape `(d_ff, d)` and `W2` has shape `(d, d_ff)`.
- Return $W_2\bigl(\operatorname{SiLU}(W_1x)\odot W_3x\bigr)$ for every row of `x`, with $\operatorname{SiLU}(u)=u\,\sigma(u)$.
- Evaluate the sigmoid in a way that does not overflow for large negative inputs.

```{.python .starter}
import numpy as np


def swiglu(x, W1, W2, W3):
    """W2 (silu(W1 x) * (W3 x)) applied to the last axis of x."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(1)
d, d_ff = 4, 6
W1, W3 = rng.normal(size=(d_ff, d)), rng.normal(size=(d_ff, d))
W2 = rng.normal(size=(d, d_ff))


def silu_ref(u):
    return u / (1.0 + np.exp(-u))


def test_single_vector_matches_formula():
    x = rng.normal(size=d)
    expected = W2 @ (silu_ref(W1 @ x) * (W3 @ x))
    assert np.allclose(swiglu(x, W1, W2, W3), expected)


def test_batch_shape():
    x = rng.normal(size=(2, 3, d))
    y = swiglu(x, W1, W2, W3)
    assert y.shape == (2, 3, d)
    assert np.allclose(y[1, 2], swiglu(x[1, 2], W1, W2, W3))


def test_gate_branch_zero_gives_zero():
    x = rng.normal(size=(5, d))
    assert np.allclose(swiglu(x, W1, W2, np.zeros_like(W3)), 0.0)


def test_large_negative_inputs_are_finite():
    with np.errstate(all="raise"):
        y = swiglu(np.full(d, -800.0), W1, W2, W3)
    assert np.all(np.isfinite(y))
```
:::

::: {#prob-rope-code .problem .coding origin="adapted" source="res-cs336-assignments-ps1" packages="numpy"}
Implement rotary position embeddings (@def-rope) in NumPy as `rope(x, positions, theta=10000.0)`.

- `x` has shape `(n, d)` with `d` even, `positions` has shape `(n,)` (integers).
- Treat the coordinates `(2k, 2k+1)`, $k=0,\dots,d/2-1$, as a plane and rotate it by the angle $p\,\Theta^{-2k/d}$, where $p$ is the position of the row; return an array of shape `(n, d)`.

```{.python .starter}
import numpy as np


def rope(x, positions, theta=10000.0):
    """Rotate each consecutive coordinate pair of row i by positions[i] * theta**(-2k/d)."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(2)


def test_position_zero_is_identity():
    x = rng.normal(size=(3, 6))
    assert np.allclose(rope(x, np.zeros(3, dtype=int)), x)


def test_norm_is_preserved():
    x = rng.normal(size=(5, 8))
    y = rope(x, np.arange(5))
    assert np.allclose(np.linalg.norm(y, axis=1), np.linalg.norm(x, axis=1))


def test_two_dimensional_rotation():
    y = rope(np.array([[1.0, 0.0]]), np.array([2]), theta=10.0)
    assert np.allclose(y, [[np.cos(2.0), np.sin(2.0)]])


def test_scores_depend_only_on_relative_position():
    q, k = rng.normal(size=8), rng.normal(size=8)

    def score(i, j):
        return rope(q[None], np.array([i]))[0] @ rope(k[None], np.array([j]))[0]

    assert np.allclose(score(3, 7), score(10, 14))
    assert np.allclose(score(0, 5), score(20, 25))
    assert not np.allclose(score(3, 7), score(3, 8))
```
:::
