<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-minhash-lsh-code" status="draft"}
```{.python}
import hashlib
from collections import defaultdict


def _h(s, i):
    return int.from_bytes(hashlib.blake2b(s.encode("utf-8"), digest_size=8, salt=i.to_bytes(8, "little")).digest(), "little")


def lsh_candidates(docs, b, r):
    buckets = defaultdict(list)
    for idx, doc in enumerate(docs):
        sig = [min(_h(s, i) for s in doc) for i in range(b * r)]
        for band in range(b):
            key = (band, tuple(sig[band * r:(band + 1) * r]))
            buckets[key].append(idx)
    pairs = set()
    for members in buckets.values():
        for x in range(len(members)):
            for y in range(x + 1, len(members)):
                pairs.add((members[x], members[y]))
    return pairs
```
:::
