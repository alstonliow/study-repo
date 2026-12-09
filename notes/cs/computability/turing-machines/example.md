<!-- Added 2026-12-09: examples after Sipser 3e (Example 3.7, Example 3.9, Example 3.11) in our own words. -->

::: {#exm-tm-power-of-two .example name="A decider for strings of zeros of power-of-two length" level="easy"}

*Problem:* Describe a decider for $P=\{0^{2^k}: k\ge0\}$ and run it on $0^8$ and $0^6$.

*Solution:*

1. On input $w$: reject if $w$ contains no $0$ or is not in $0^*$. Otherwise sweep the tape from left to right, crossing off the 2nd, 4th, 6th, $\dots$ zero while counting zeros modulo $2$ in the finite control.

2. If the sweep saw exactly one zero, accept. If it saw an odd number of zeros greater than $1$, reject. Otherwise return the head to the left end and sweep again over the zeros that were not crossed off.

3. A sweep over $n$ zeros leaves $\lceil n/2\rceil$ of them. For even $n$ this is $n/2$, and an odd $n>1$ can never be a power of $2$, which justifies the rejection in step 2. Hence $0^n$ is accepted exactly when repeated halving reaches $1$ without ever meeting an odd number above $1$.

4. On $0^8$ the counts are $8\to4\to2\to1$: three sweeps with even counts, and the fourth sweep sees a single zero and accepts.

5. On $0^6$ the counts are $6\to3$; the second sweep sees $3$ zeros, an odd number greater than $1$, and rejects.

6. Each sweep strictly lowers the number of zeros or stops, so the machine halts on every input.

:::

::: {#exm-tm-hash-copy .example name="A formal Turing machine for $w\#w$" level="medium"}

*Problem:* Give a formal description of a decider for $B=\{w\#w: w\in\{0,1\}^*\}$ and trace it on $0\#0$ and $0\#1$.

*Solution:*

1. Take $\Sigma=\{0,1,\#\}$, $\Gamma=\Sigma\cup\{x,\sqcup\}$ and states $q_1,\dots,q_8,q_{\text{acc}},q_{\text{rej}}$ with start state $q_1$. The idea: mark the leftmost unmarked symbol of the left half with $x$, remember it in the state, carry it across $\#$, and match it against the leftmost unmarked symbol of the right half.

2. The transitions, where "$c$" ranges over $\{0,1\}$ and every missing case goes to $q_{\text{rej}}$:

| state | reads | writes, moves, next state |
|---|---|---|
| $q_1$ | $0$ / $1$ | $x$, R, $q_2$ / $x$, R, $q_3$ |
| $q_1$ | $\#$ | $\#$, R, $q_8$ |
| $q_2$, $q_3$ | $c$ | $c$, R, same state |
| $q_2$ / $q_3$ | $\#$ | $\#$, R, $q_4$ / $\#$, R, $q_5$ |
| $q_4$ / $q_5$ | $x$ | $x$, R, same state |
| $q_4$ | $0$ | $x$, L, $q_6$ |
| $q_5$ | $1$ | $x$, L, $q_6$ |
| $q_6$ | $c$ or $x$ | same symbol, L, $q_6$ |
| $q_6$ | $\#$ | $\#$, L, $q_7$ |
| $q_7$ | $c$ | $c$, L, $q_7$ |
| $q_7$ | $x$ | $x$, R, $q_1$ |
| $q_8$ | $x$ | $x$, R, $q_8$ |
| $q_8$ | $\sqcup$ | $\sqcup$, R, $q_{\text{acc}}$ |

3. The states $q_2,q_4$ remember a $0$ and $q_3,q_5$ a $1$; $q_6,q_7$ walk back to the first unmarked symbol of the left half; $q_1$ on $\#$ means that the left half is used up, and $q_8$ checks that the right half is used up too.

4. Run on $0\#0$, writing configurations as in @def-configuration:

$$
q_10\#0\vdash xq_2\#0\vdash x\#q_40\vdash xq_6\#x\vdash q_7x\#x\vdash xq_1\#x\vdash x\#q_8x\vdash x\#xq_8\sqcup\vdash x\#x\sqcup q_{\text{acc}}.
$$

5. Run on $0\#1$: the first four configurations are the same up to $x\#q_41$, where $q_4$ has no move on $1$, so the machine enters $q_{\text{rej}}$.

6. On $01\#0$ the machine marks $0$, matches it across $\#$, and returns to $q_1$ on the unmarked $1$; it marks that $1$ and moves to $q_5$, which finds $x$ and then $\sqcup$ and rejects. Strings with no $\#$ or with a second $\#$ reach a state with no applicable move and are rejected as well.

:::

::: {#exm-tm-multiplication .example name="Checking $i\times j=k$ on a tape" level="medium"}

*Problem:* Describe a decider for $C=\{a^ib^jc^k: i\times j=k,\ i,j,k\ge1\}$ and run it on $aabbcccc$, $abbc$ and $aabccc$.

*Solution:*

1. First check that the input is in $a^+b^+c^+$ and reject otherwise.

2. Then repeat: cross off one $a$; for each $b$ cross off that $b$ and one $c$; if the $c$'s run out while $b$'s remain, reject. When the $b$'s are used up, restore them (rewrite the crossed $b$'s) and go on with the next $a$.

3. When no $a$ is left, accept iff no $c$ is left. Each round of step 2 deletes exactly $j$ symbols $c$, so after $i$ rounds exactly $ij$ of them are gone, and the machine accepts iff $k=ij$.

4. On $aabbcccc$ ($i=2,j=2,k=4$): round 1 crosses off the first $a$ and pairs the two $b$'s with two $c$'s, leaving two $c$'s; the $b$'s are restored. Round 2 crosses off the second $a$ and the remaining two $c$'s. No $a$ and no $c$ remain: accept.

5. On $abbc$ ($i=1,j=2,k=1$): in round 1 the second $b$ finds no $c$ left: reject.

6. On $aabccc$ ($i=2,j=1,k=3$): the two rounds remove two $c$'s, one $c$ remains after the last $a$ is gone: reject.

7. The machine halts on every input, as each round crosses off an $a$.

:::
