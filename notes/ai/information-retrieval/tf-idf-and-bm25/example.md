<!-- 2027-01-01: the four documents of exm-tf-idf-nano, computed by a script. -->

::: {#exm-tf-idf-and-bm25-index .example name="BM25 from an inverted index" level="easy"}

*Problem:* Index the four documents of @exm-tf-idf-nano and score the query "sweet love" with BM25, $k=1.2$, $b=0.75$, logarithms to base $10$.

*Solution:*

1. The lengths are $4,2,4,1$, with average $2.75$. The two postings lists that the query needs are as follows, each posting written as (document, count).

| term | postings | df | idf |
|---|---|---|---|
| sweet | (1,2), (2,1), (3,1) | 3 | 0.1249 |
| love | (1,1), (3,1) | 2 | 0.3010 |

2. Each document has $L=0.25+0.75\,|d|/2.75$, and each posting adds $\text{idf}\cdot g$ with $g=c/(1.2L+c)$.

| step | doc | $L$ | $g$ | adds | score |
|---|---|---|---|---|---|
| sweet | 1 | 1.341 | 0.5542 | 0.0692 | 0.0692 |
| sweet | 2 | 0.7955 | 0.5116 | 0.0639 | 0.0639 |
| sweet | 3 | 1.341 | 0.3833 | 0.0479 | 0.0479 |
| love | 1 | 1.341 | 0.3833 | 0.1154 | 0.1846 |
| love | 3 | 1.341 | 0.3833 | 0.1154 | 0.1633 |

3. The ranking is Doc 1 ($0.1846$), Doc 3 ($0.1633$), Doc 2 ($0.0639$). Doc 4 is in neither list, so it is never touched. The tf-idf cosine gives the same order.

:::
