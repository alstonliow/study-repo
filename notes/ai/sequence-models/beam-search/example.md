<!-- Added 2026-12-25 (learning path, AI stage 5): a run with numbers of our own, computed by a script. -->

::: {#exm-beam-search-length .example name="Length normalisation changes the answer" level="easy"}

*Problem:* Change only the first step of @exm-greedy-fails to $P(\text{yes})=0.5$, $P(\text{ok})=0.2$, $P(\text{EOS})=0.3$. Run beam search with $k=2$ and compare the raw with the normalised score.

*Solution:*

1. $V$ is ordered yes, ok, EOS. Scores are sums of natural logarithms; the last column of the table is the probability of the prefix.

| step | candidate | score | $P$ | kept |
|---|---|---|---|---|
| 1 | yes | $-0.6931$ | $0.5$ | yes |
| 1 | ok | $-1.609$ | $0.2$ | no |
| 1 | EOS | $-1.204$ | $0.3$ | yes, completed |
| 2 | yes yes | $-1.609$ | $0.2$ | yes |
| 2 | yes ok | $-1.897$ | $0.15$ | no |
| 2 | yes EOS | $-1.897$ | $0.15$ | no |
| 3 | yes yes EOS | $-1.609$ | $0.2$ | yes, completed |

2. After step 1 one hypothesis is complete, so $k=1$: step 2 keeps only *yes yes*. After step 3, $k=0$ and the search stops.
3. The completed outputs:

| output | $t$ | score | score$/t$ |
|---|---|---|---|
| EOS | $1$ | $-1.204$ | $-1.204$ |
| yes yes EOS | $3$ | $-1.609$ | $-0.5365$ |

The raw score picks the empty output (probability $0.3$ against $0.2$); the normalised score picks *yes yes*.

:::
