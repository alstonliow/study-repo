<!-- 2026-12-29: our own bigram tables and random numbers, computed by a script. -->

::: {#exm-speculative-sampling-run .example name="Two rounds with bigram models" level="medium"}

*Problem:* The vocabulary is $a,b,c$, and both models look only at the previous token. Each row is the distribution of the next token over $(a,b,c)$.

| previous | target $q$ | draft $p$ |
|---|---|---|
| $a$ | .1 .6 .3 | .2 .5 .3 |
| $b$ | .2 .2 .6 | .5 .2 .3 |
| $c$ | .7 .2 .1 | .6 .3 .1 |

The text so far is $a$ and $k=3$. A draw with uniform $u$ returns the first token whose cumulative probability exceeds $u$. Run two rounds. Round 1 uses $u=.55,.30,.90$ for the drafts, $.40,.70$ for the checks and $.25$ for the draw from the residual. Round 2 uses $.10,.80,.45$ for the drafts, $.20,.60,.95$ for the checks and $.35$ for the last token.

*Solution:*

1. Round 1, drafts with $u=.55,\ .30,\ .90$: $b$ (after $a$), $a$ (after $b$), $c$ (after $a$).

2. Check 1, after $a$: $q(b)/p(b)=0.6/0.5=1.2$ and $.40<1.2$, so $b$ is accepted.

3. Check 2, after $b$: $q(a)/p(a)=0.2/0.5=0.4$ and $.70\ge0.4$, so $a$ is rejected. The residual $\max(q-p,0)$, normalised, is $(0,0,1)$; with $u=.25$ it gives $c$. The third draft is dropped. The text is $abc$.

4. Round 2, drafts with $u=.10,\ .80,\ .45$: $a$ (after $c$), $c$ (after $a$), $a$ (after $c$).

| check | after | token | $q/p$ | accept $u$ | result |
|---|---|---|---|---|---|
| 1 | $c$ | $a$ | 1.167 | .20 | accept |
| 2 | $a$ | $c$ | 1.000 | .60 | accept |
| 3 | $c$ | $a$ | 1.167 | .95 | accept |

5. All three were accepted, so one more token is drawn from $q(\cdot\mid a)$ with $u=.35$: $b$. The text is $abcacab$: round 1 gave two tokens, round 2 four.

6. The acceptance probability $\sum\min(p,q)$ after $a$, $b$, $c$ is $0.9$, $0.7$, $0.9$.

:::
