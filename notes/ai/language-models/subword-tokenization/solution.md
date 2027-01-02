<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-bpe-train-code" status="draft"}
```{.python}
from collections import Counter


def bpe_train(text, num_merges):
    words = Counter(tuple(bytes([b]) for b in w.encode("utf-8")) for w in text.split(" ") if w)
    merges = []
    for _ in range(num_merges):
        pairs = Counter()
        for word, freq in words.items():
            for a, b in zip(word, word[1:]):
                pairs[(a, b)] += freq
        if not pairs:
            break
        best = max(pairs, key=lambda p: (pairs[p], p))
        merges.append(best)
        merged = best[0] + best[1]
        new_words = Counter()
        for word, freq in words.items():
            out, i = [], 0
            while i < len(word):
                if i + 1 < len(word) and (word[i], word[i + 1]) == best:
                    out.append(merged)
                    i += 2
                else:
                    out.append(word[i])
                    i += 1
            new_words[tuple(out)] += freq
        words = new_words
    return merges
```
:::

::: {.solution for="prob-cs336a-1-q1" status="draft"}
**(a)** `chr(0)` is the null character, code point U+0000.

**(b)** Its `repr` is the visible escape `'\x00'`, while `print` writes the character itself, which has no visible form, so nothing appears.

**(c)** It is an ordinary character of the string: it counts in `len` and is encoded as the single byte `0`, so the echoed value reads `'this is a test\x00string'` while `print` shows `this is a teststring`.
:::

::: {.solution for="prob-cs336a-1-q2" status="draft"}
**(a)** UTF-8 writes ASCII, and so most English and web text, in one byte per character, where UTF-16 uses two and UTF-32 four, most of them zero bytes that would only lengthen the sequences and use up merges; it also needs no byte-order mark. The gain depends on the script: five Japanese hiragana take $15$ bytes in UTF-8 against $12$ in UTF-16 (byte-order mark included).

**(b)** Example: `decode_utf8_bytes_to_str_wrong(b"\xc3\xa9")`, the encoding of `é`, raises `UnicodeDecodeError`. The function decodes every byte by itself, but a character outside ASCII takes two to four bytes, which must be decoded together.

**(c)** `b"\x80\x80"`: both bytes are continuation bytes (bits `10xxxxxx`), which may only follow a leading byte, so neither can start a character.
:::
