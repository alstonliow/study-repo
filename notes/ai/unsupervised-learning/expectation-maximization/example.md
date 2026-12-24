<!-- Added 2026-12-25 (learning path, AI stage 4): a run with numbers of our own, computed by a script. -->

::: {#exm-expectation-maximization-two-rounds .example name="Two rounds of EM" level="easy"}

*Problem:* Run two rounds of EM on the data and the start of @exm-expectation-maximization-1: $p_G(d)=0.5$, $p_R(1\mid d)=0.6$, $p_R(1\mid c)=0.4$, and five examples $(r_1,r_2)$.

*Solution:*

1. E-step: $P(g,r_1,r_2)=p_G(g)\,p_R(r_1\mid g)\,p_R(r_2\mid g)$, $S$ is its sum over $g$, and $q(d)$ is the share of $d$.

| round | example | number | $P(d,e)$ | $P(c,e)$ | $S$ | $q(d)$ |
|---|---|---|---|---|---|---|
| 1 | (1,1) | 2 | 0.18 | 0.08 | 0.26 | 0.6923 |
| 1 | (0,0) | 2 | 0.08 | 0.18 | 0.26 | 0.3077 |
| 1 | (1,0) | 1 | 0.12 | 0.12 | 0.24 | 0.5 |
| 2 | (1,1) | 2 | 0.2138 | 0.05991 | 0.2737 | 0.7811 |
| 2 | (0,0) | 2 | 0.05991 | 0.2138 | 0.2737 | 0.2189 |
| 2 | (1,0) | 1 | 0.1132 | 0.1132 | 0.2263 | 0.5 |

2. Expected counts. Every example adds $q(g)$ to the count of $g$ and, for each of its two ratings, $q(g)$ to the count of that rating under $g$.

| round | count $d$, $c$ | ratings 0,1 under $d$ | ratings 0,1 under $c$ |
|---|---|---|---|
| 1 | 2.5, 2.5 | 1.7308, 3.2692 | 3.2692, 1.7308 |
| 2 | 2.5, 2.5 | 1.3757, 3.6243 | 3.6243, 1.3757 |

3. M-step: round 1 gives $p_G(d)=0.5$, $p_R(1\mid d)=0.6538$, $p_R(1\mid c)=0.3462$; round 2 gives $0.5$, $0.7249$, $0.2751$.
4. The log-likelihood $\sum\log S$ is $-6.815$ at the start, $-6.669$ after round 1 and $-6.421$ after round 2.

:::
