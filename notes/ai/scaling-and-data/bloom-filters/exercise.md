::: {#prob-bloom-filter-code .problem .coding origin="adapted" source="res-cs336-lectures-filtering-and-deduplication"}
Implement the Bloom filter of @def-bloom-filter as a class `BloomFilter(m, k)` with methods `add(item)` and `__contains__(item)` (so that `item in bf` works).

- `item` is a string; use $m$ bits and $k$ hash functions. Derive the $k$ hash values deterministically, for example from `hashlib.blake2b` with $k$ different salts, and reduce them modulo $m$.
- An added item must always be reported present; an item never added should be reported present only rarely.

```{.python .starter}
import hashlib


class BloomFilter:
    def __init__(self, m, k):
        ...

    def add(self, item):
        ...

    def __contains__(self, item):
        ...
```

```{.python .tests}
def test_no_false_negatives():
    bf = BloomFilter(2000, 5)
    items = [f"doc-{i}" for i in range(200)]
    for s in items:
        bf.add(s)
    assert all(s in bf for s in items)


def test_empty_filter_contains_nothing():
    bf = BloomFilter(100, 3)
    assert "anything" not in bf


def test_false_positive_rate_is_small():
    n, bits_per_item, k = 500, 10, 7
    bf = BloomFilter(n * bits_per_item, k)
    for i in range(n):
        bf.add(f"in-{i}")
    fp = sum(f"out-{i}" in bf for i in range(5000)) / 5000
    assert fp < 0.03, fp


def test_more_hashes_help_up_to_the_optimum():
    def rate(k):
        bf = BloomFilter(3000, k)
        for i in range(300):
            bf.add(f"in-{i}")
        return sum(f"out-{i}" in bf for i in range(5000)) / 5000

    assert rate(1) > rate(7)
```
:::
