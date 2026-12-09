<!-- Added 2026-12-09: own examples with tiny machines, in the style of the constructions of Sipser 3e Chapter 5. -->

::: {#exm-history-string .example name="An accepting computation history written out" level="easy"}

*Problem:* Let $M$ have states $q_0,q_1,q_2,q_{\text{acc}}$, $\Gamma=\{0,x,\sqcup\}$ and moves $\delta(q_0,0)=(q_1,x,\mathrm R)$, $\delta(q_1,0)=(q_2,x,\mathrm R)$, $\delta(q_2,\sqcup)=(q_{\text{acc}},\sqcup,\mathrm R)$. Write the accepting computation history on $w=00$ (@def-computation-history) and say what an LBA must check.

*Solution:*

1. Start configuration: $C_1=q_000$.

2. $\delta(q_0,0)=(q_1,x,\mathrm R)$ gives $C_2=xq_10$.

3. $\delta(q_1,0)=(q_2,x,\mathrm R)$ gives $C_3=xxq_2$ (the head is on a blank).

4. $\delta(q_2,\sqcup)=(q_{\text{acc}},\sqcup,\mathrm R)$ gives $C_4=xx\sqcup q_{\text{acc}}$.

5. The history is the string $\#q_000\#xq_10\#xxq_2\#xx\sqcup q_{\text{acc}}\#$.

6. Consecutive configurations agree outside a window of a few cells around the state symbol: $C_1\to C_2$ replaces $q_00$ by $xq_1$ and leaves the rest alone, and similarly for the other steps. An LBA that checks the history compares $C_i$ with $C_{i+1}$ cell by cell, and only the window around the state symbol has to be compared against the transition table.

:::

::: {#exm-lba-configuration-bound .example name="Counting configurations of an LBA" level="easy"}

*Problem:* An LBA has $5$ states and $3$ tape symbols and the input has length $4$. How many steps must the decider for $A_{\mathsf{LBA}}$ simulate before it can reject?

*Solution:*

1. A configuration is fixed by the state ($5$ choices), the head position ($4$ cells), and the contents of the $4$ cells ($3^4=81$ choices).

2. So there are $5\cdot4\cdot81=1620$ configurations.

3. A run of $1620$ steps visits $1621$ configurations counting the start, so one repeats. A repeated configuration of a deterministic machine means it loops forever.

4. So the decider simulates at most $1620$ steps; if the LBA has not halted by then, it rejects. In general the bound is $q\,n\,g^n$, as in @prp-alba-decidable.

:::

::: {#exm-pcp-from-tm .example name="Dominoes that simulate a machine" level="hard"}

*Problem:* Let $M$ have the single move $\delta(q_0,0)=(q_{\text{acc}},0,\mathrm R)$, $\Gamma=\{0,\sqcup\}$, and let $w=0$. Write the dominoes of the reduction in @thm-pcp-undecidable (without the $*$ trick) that are used, and the match they form.

*Solution:*

1. The accepting history of $M$ on $0$ is $\#q_00\#0q_{\text{acc}}\#$, since the move gives the configuration $0q_{\text{acc}}$.

2. Start domino: $\big[\tfrac{\#}{\#q_00\#}\big]$. Its bottom is one configuration ahead of its top.

3. Move domino for $\delta(q_0,0)=(q_{\text{acc}},0,\mathrm R)$: $\big[\tfrac{q_00}{0q_{\text{acc}}}\big]$.

4. Separator domino $\big[\tfrac{\#}{\#}\big]$, the accept-swallowing domino $\big[\tfrac{0q_{\text{acc}}}{q_{\text{acc}}}\big]$, and the final domino $\big[\tfrac{q_{\text{acc}}\#\#}{\#}\big]$.

5. The match, domino by domino, with the top and bottom strings so far:

| added domino | top | bottom |
|---|---|---|
| $\big[\tfrac{\#}{\#q_00\#}\big]$ | $\#$ | $\#q_00\#$ |
| $\big[\tfrac{q_00}{0q_{\text{acc}}}\big]$ | $\#q_00$ | $\#q_00\#0q_{\text{acc}}$ |
| $\big[\tfrac{\#}{\#}\big]$ | $\#q_00\#$ | $\#q_00\#0q_{\text{acc}}\#$ |
| $\big[\tfrac{0q_{\text{acc}}}{q_{\text{acc}}}\big]$ | $\#q_00\#0q_{\text{acc}}$ | $\#q_00\#0q_{\text{acc}}\#q_{\text{acc}}$ |
| $\big[\tfrac{\#}{\#}\big]$ | $\#q_00\#0q_{\text{acc}}\#$ | $\#q_00\#0q_{\text{acc}}\#q_{\text{acc}}\#$ |
| $\big[\tfrac{q_{\text{acc}}\#\#}{\#}\big]$ | $\#q_00\#0q_{\text{acc}}\#q_{\text{acc}}\#\#$ | $\#q_00\#0q_{\text{acc}}\#q_{\text{acc}}\#\#$ |

6. In the last row the two strings are equal, so these six dominoes form a match. At every earlier row the bottom is ahead of the top by exactly the part of the history that the top still has to copy; the accept state swallows the tape one symbol at a time (here a single symbol) so that the top catches up.

7. If $M$ did not accept $w$, there would be no accepting configuration and the final domino, the only one that lets the top catch up with the bottom, could never be used.

:::
