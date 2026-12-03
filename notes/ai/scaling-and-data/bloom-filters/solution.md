<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-bloom-filter-code" status="draft"}
```{.python}
import hashlib


class BloomFilter:
    def __init__(self, m, k):
        self.m, self.k = m, k
        self.bits = bytearray(m)

    def _positions(self, item):
        for salt in range(self.k):
            h = hashlib.blake2b(item.encode("utf-8"), digest_size=8, salt=salt.to_bytes(8, "little")).digest()
            yield int.from_bytes(h, "little") % self.m

    def add(self, item):
        for p in self._positions(item):
            self.bits[p] = 1

    def __contains__(self, item):
        return all(self.bits[p] for p in self._positions(item))
```
:::
