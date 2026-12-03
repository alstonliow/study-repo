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
