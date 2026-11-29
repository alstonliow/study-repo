::: {#prob-co-occurrence-code .problem .coding origin="adapted" source="res-stanford-cs224n-assignments-ps1" packages="numpy"}
Write `co_occurrence(corpus, window)`. `corpus` is a list of documents, each a list of lowercase word strings; `window` is an integer $m\ge1$. Build the vocabulary as the sorted list of distinct words and the symmetric co-occurrence matrix of @def-co-occurrence-matrix: entry $(i,j)$ counts how often word $j$ stands within `window` positions before or after an occurrence of word $i$, inside one document only (windows never cross documents). Return `(words, M)` with `M` an integer NumPy array of shape `(len(words), len(words))`.

```{.python .starter}
import numpy as np


def co_occurrence(corpus, window):
    """Return (sorted word list, co-occurrence count matrix)."""
    ...
```

```{.python .tests}
import numpy as np


def test_two_sentences():
    corpus = [["the", "cat", "sat", "on", "the", "mat"], ["the", "dog", "sat", "on", "the", "rug"]]
    words, M = co_occurrence(corpus, 1)
    assert words == ["cat", "dog", "mat", "on", "rug", "sat", "the"]
    assert M.shape == (7, 7)
    assert M[words.index("on")].tolist() == [0, 0, 0, 0, 0, 2, 2]
    assert (M == M.T).all()


def test_window_two_and_documents_separate():
    words, M = co_occurrence([["a", "b", "c"], ["c", "d"]], 2)
    assert words == ["a", "b", "c", "d"]
    assert M[words.index("a"), words.index("c")] == 1
    assert M[words.index("a"), words.index("d")] == 0
    assert M[words.index("c"), words.index("d")] == 1
```
:::
