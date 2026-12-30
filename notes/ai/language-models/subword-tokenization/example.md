<!-- Added 2026-12-29 (path stage 7), our own corpus, computed by a program written from the note. -->

::: {#exm-subword-tokenization-byte-run .example name="Training and encoding on bytes" level="medium"}

*Problem:* The pre-tokens and their counts are `"low"` $4$, `" low"` $7$, `" slow"` $3$, `" lot"` $5$ and `" owl"` $2$. The quotation marks only show where a space belongs to the pre-token. Train byte-level BPE (@def-byte-bpe) with four merges. Then encode the pre-tokens `" slot"`, `" lows"` and `" bowl"`.

*Solution:*

1. *Start.* The corpus has $4\cdot3+7\cdot4+3\cdot5+5\cdot4+2\cdot4=83$ tokens. The most frequent pairs are `"l"`, `"o"` with $4+7+3+5=19$, then `"o"`, `"w"` with $16$ and `" "`, `"l"` with $12$.

2. *Merges.*

    | id | pair | count | tokens left |
    |---|---|---|---|
    | 256 | `"l"`, `"o"` | 19 | 64 |
    | 257 | `"lo"`, `"w"` | 14 | 50 |
    | 258 | `" "`, `"low"` | 7 | 43 |
    | 259 | `"lo"`, `"t"` | 5 | 38 |

3. *The tie.* Before the fourth merge the pairs `" "`, `"lo"` and `"lo"`, `"t"`, both from `" lot"`, have the count $5$. The space is byte $32$ and `"l"` is byte $108$, so `"lo"`, `"t"` is the larger pair and is merged.

4. *Encoding.* Apply the merges in the order in which they were learned.

    | pre-token | tokens | ids |
    |---|---|---|
    | `" slot"` | `" "`, `"s"`, `"lot"` | 32, 115, 259 |
    | `" lows"` | `" low"`, `"s"` | 258, 115 |
    | `" bowl"` | `" "`, `"b"`, `"o"`, `"w"`, `"l"` | 32, 98, 111, 119, 108 |

    In `" bowl"` no learned pair occurs: `"o"`, `"w"` was frequent at the start but was never merged.

:::
