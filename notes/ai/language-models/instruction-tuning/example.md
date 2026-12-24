<!-- Added 2026-12-25 (learning path, AI stage 5): a batch with numbers of our own, computed by a script; our own wording, no course source. -->

::: {#exm-instruction-tuning-labels .example name="Targets and loss mask of one batch" level="easy"}

*Problem:* A batch holds the pairs ("Capital of Japan?", "Tokyo") and ("Count!", "1 2"), in the template `<user> c <end> <assistant> y <end>`. Write down inputs, targets and mask, and the loss when the model gives the counted targets the probabilities in the tables.

*Solution:*

1. The first sequence has $9$ tokens, so $8$ inputs; the second has $8$, so $7$ inputs and one padding position. A position is counted when its target lies after `<assistant>`.
2. Sequence 1. A dash means that the position is not counted.

| $t$ | input | target | $m$ | $P$ | $-\ln P$ |
|---|---|---|---|---|---|
| 1 | `<user>` | Capital | 0 | - | - |
| 2 | Capital | of | 0 | - | - |
| 3 | of | Japan | 0 | - | - |
| 4 | Japan | ? | 0 | - | - |
| 5 | ? | `<end>` | 0 | - | - |
| 6 | `<end>` | `<assistant>` | 0 | - | - |
| 7 | `<assistant>` | Tokyo | 1 | 0.5 | 0.6931 |
| 8 | Tokyo | `<end>` | 1 | 0.8 | 0.2231 |

3. Sequence 2.

| $t$ | input | target | $m$ | $P$ | $-\ln P$ |
|---|---|---|---|---|---|
| 1 | `<user>` | Count | 0 | - | - |
| 2 | Count | ! | 0 | - | - |
| 3 | ! | `<end>` | 0 | - | - |
| 4 | `<end>` | `<assistant>` | 0 | - | - |
| 5 | `<assistant>` | 1 | 1 | 0.25 | 1.3863 |
| 6 | 1 | 2 | 1 | 0.5 | 0.6931 |
| 7 | 2 | `<end>` | 1 | 0.8 | 0.2231 |
| - | pad | pad | 0 | - | - |

4. The counted losses add up to $0.9163$ in sequence 1 and $2.3026$ in sequence 2. Averaged over the $5$ counted tokens, $L=3.2189/5\approx0.6438$. Averaged over the two pairs, as in @def-instruction-tuning, it would be $3.2189/2\approx1.609$.

:::
