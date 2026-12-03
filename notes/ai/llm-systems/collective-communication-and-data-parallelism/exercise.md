::: {#prob-ring-all-reduce-code .problem .coding origin="adapted" source="res-cs336-assignments-ps2" packages="numpy"}
Simulate the ring all-reduce of @prp-all-reduce in NumPy as `ring_all_reduce(vectors)`.

- `vectors` is a list of $n$ one-dimensional arrays, one per rank, all of the same length divisible by $n$. Cut each into $n$ equal pieces.
- Run a ring reduce-scatter ($n-1$ steps, in which every rank sends one piece to its right neighbour, who adds it to its own copy) and then a ring all-gather ($n-1$ steps, in which finished pieces travel round the ring).
- Return `(results, sent)`: the list of the $n$ final arrays (each equal to the sum of all the inputs) and the number of array elements each rank sent in total.

```{.python .starter}
import numpy as np


def ring_all_reduce(vectors):
    """Return (list of n summed arrays, elements sent per rank)."""
    ...
```

```{.python .tests}
import numpy as np

rng = np.random.default_rng(3)


def test_every_rank_gets_the_sum():
    vs = [rng.normal(size=12) for _ in range(4)]
    results, _ = ring_all_reduce(vs)
    total = sum(vs)
    assert len(results) == 4
    for r in results:
        assert np.allclose(r, total)


def test_communication_volume():
    n, S = 4, 12
    _, sent = ring_all_reduce([rng.normal(size=S) for _ in range(n)])
    assert sent == 2 * (n - 1) * S // n


def test_inputs_are_not_modified_and_single_rank():
    v = rng.normal(size=6)
    copy = v.copy()
    results, sent = ring_all_reduce([v])
    assert np.allclose(results[0], copy) and np.allclose(v, copy) and sent == 0
    vs = [np.arange(6.0), np.ones(6), -np.arange(6.0)]
    before = [x.copy() for x in vs]
    ring_all_reduce(vs)
    assert all(np.array_equal(a, b) for a, b in zip(vs, before))
```
:::
