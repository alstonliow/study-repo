::: {.problem #prob-cs336a-1-q1 origin="external" source="cs336a-1-q1"}
(a) What Unicode character does `chr(0)` return?

*Deliverable:* A one-sentence response.

(b) How does this character's string representation (`__repr__()`) differ from its printed representation?

*Deliverable:* A one-sentence response.

(c) What happens when this character occurs in text? It may be helpful to play around with the following in your Python interpreter and see if it matches your expectations:

```python
>>> chr(0)
>>> print(chr(0))
>>> "this is a test" + chr(0) + "string"
>>> print("this is a test" + chr(0) + "string")
```

*Deliverable:* A one-sentence response.
:::

::: {.problem #prob-cs336a-1-q2 origin="external" source="cs336a-1-q2"}
(a) What are some reasons to prefer training our tokenizer on UTF-8 encoded bytes, rather than UTF-16 or UTF-32? It may be helpful to compare the output of these encodings for various input strings.

*Deliverable:* A one-to-two sentence response.

(b) Consider the following (incorrect) function, which is intended to decode a UTF-8 byte string into a Unicode string. Why is this function incorrect? Provide an example of an input byte string that yields incorrect results.

```python
def decode_utf8_bytes_to_str_wrong(bytestring: bytes):
    return "".join([bytes([b]).decode("utf-8") for b in bytestring])
>>> decode_utf8_bytes_to_str_wrong("hello".encode("utf-8"))
'hello'
```

*Deliverable:* An example input byte string for which `decode_utf8_bytes_to_str_wrong` produces incorrect output, with a one-sentence explanation of why the function is incorrect.

(c) Give a two-byte sequence that does not decode to any Unicode character(s).

*Deliverable:* An example, with a one-sentence explanation.
:::

::: {#prob-bpe-train-code .problem .coding origin="adapted" source="res-cs336-assignments-ps1"}
Implement byte-level BPE training (@def-bpe-training) as `bpe_train(text, num_merges)`.

- Split `text` on spaces into words. Each word starts as a sequence of single bytes of its UTF-8 encoding; identical words are counted once with a frequency.
- Repeat `num_merges` times: count the adjacent pairs of tokens over all words, each pair weighted by the frequency of its word; merge the most frequent pair everywhere (a merged token is the concatenation of its two byte strings). If several pairs tie, merge the lexicographically largest pair (comparing tuples of `bytes`).
- Return the list of merges in order, each a tuple `(left, right)` of `bytes`. Stop early if no pair is left.

```{.python .starter}
def bpe_train(text, num_merges):
    """Return the list of merges [(bytes, bytes), ...] in the order they are made."""
    ...
```

```{.python .tests}
TEXT = "low low low low low lower lower widest widest widest newest newest newest newest newest newest"


def test_first_merges():
    merges = bpe_train(TEXT, 6)
    assert merges[:3] == [(b"s", b"t"), (b"e", b"st"), (b"o", b"w")]
    assert len(merges) == 6


def test_tie_goes_to_the_largest_pair():
    # (a,b) and (c,d) both occur once; (c,d) is larger
    assert bpe_train("ab cd", 1) == [(b"c", b"d")]


def test_stops_when_no_pair_is_left():
    assert bpe_train("a b", 5) == []
    assert bpe_train("ab", 5) == [(b"a", b"b")]


def test_non_ascii_is_split_into_bytes():
    first = bpe_train("\u00e9\u00e9\u00e9", 1)
    assert first == [("\u00e9".encode()[:1], "\u00e9".encode()[1:])]
```
:::
