::: {#prob-minhash-lsh-code .problem .coding origin="adapted" source="res-cs336-assignments-ps4"}
Implement near-duplicate candidate search with MinHash and banding (@def-minhash, @def-lsh-banding) as `lsh_candidates(docs, b, r)`.

- `docs` is a list of sets of strings (shingles). Use $n=b\,r$ hash functions; the $i$-th hash of a shingle can come from `hashlib.blake2b` with the salt $i$. The $i$-th MinHash of a document is the smallest of these hash values over its shingles.
- Split each document's $n$ MinHashes into $b$ bands of $r$ values. Two documents are candidates if some band has the same tuple of $r$ values in both.
- Return the set of candidate pairs `(i, j)` with `i < j`. Use hash tables for the bands, not a loop over all pairs of documents.

```{.python .starter}
import hashlib


def lsh_candidates(docs, b, r):
    """Return the set of pairs (i, j), i < j, that share a band of MinHashes."""
    ...
```

```{.python .tests}
def shingles(text, n=3):
    words = text.split()
    return {" ".join(words[i:i + n]) for i in range(len(words) - n + 1)}


BASE = "the quick brown fox jumps over the lazy dog while the cat sleeps on the warm mat near the old stove in the quiet kitchen"
NEAR = BASE.replace("old stove", "old oven")
OTHER = "stock prices fell sharply on monday as investors worried about rising interest rates and weaker than expected earnings reports"


def test_identical_documents_are_candidates():
    d = shingles(BASE)
    assert lsh_candidates([d, set(d)], 20, 5) == {(0, 1)}


def test_disjoint_documents_are_not_candidates():
    assert lsh_candidates([shingles(BASE), shingles(OTHER)], 20, 5) == set()


def test_near_duplicate_found_and_unrelated_left_out():
    docs = [shingles(BASE), shingles(OTHER), shingles(NEAR)]
    assert lsh_candidates(docs, 20, 5) == {(0, 2)}


def test_pairs_are_ordered():
    docs = [shingles(OTHER), shingles(BASE), shingles(BASE)]
    assert lsh_candidates(docs, 10, 4) == {(1, 2)}
```
:::
