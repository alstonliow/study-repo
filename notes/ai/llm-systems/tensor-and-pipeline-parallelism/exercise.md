::: {#prob-tensor-parallel-mlp-code .problem .coding origin="adapted" source="res-cs336-assignments-ps2" packages="numpy"}
Implement the tensor-parallel feed-forward block of @def-tensor-parallelism in NumPy as `tensor_parallel_mlp(X, W1, W2, n)`.

- `X` has shape `(B, D)`, `W1` shape `(D, F)` and `W2` shape `(F, D)`, with `F` divisible by `n`.
- Give "rank" $r$ the $r$-th block of $F/n$ columns of `W1` and the matching block of rows of `W2`. Each rank computes $\operatorname{ReLU}(XW_1^{(r)})\,W_2^{(r)}$ using only its own blocks; return the sum of the $n$ results (the all-reduce).

```{.python .starter}
import numpy as np


def tensor_parallel_mlp(X, W1, W2, n):
    """Sum over n shards of relu(X W1_shard) W2_shard."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(4)
X = rng.normal(size=(3, 5))
W1 = rng.normal(size=(5, 8))
W2 = rng.normal(size=(8, 5))
full = np.maximum(X @ W1, 0) @ W2


def test_matches_unsharded_computation():
    for n in (1, 2, 4, 8):
        assert np.allclose(tensor_parallel_mlp(X, W1, W2, n), full)


def test_shards_only_use_their_own_blocks():
    n = 2
    W1_zeroed = W1.copy()
    W1_zeroed[:, 4:] = 0.0          # second shard of W1 removed
    W2_zeroed = W2.copy()
    W2_zeroed[4:, :] = 0.0          # and of W2
    one_shard = np.maximum(X @ W1[:, :4], 0) @ W2[:4]
    assert np.allclose(tensor_parallel_mlp(X, W1_zeroed, W2_zeroed, n), one_shard)
```
:::
