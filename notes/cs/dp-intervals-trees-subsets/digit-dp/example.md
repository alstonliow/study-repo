<!-- Added 2026-12-28: our own numbers, computed by a script. -->

::: {#exm-digit-dp-sum .example name="Digit sum divisible by 5, up to 253"}

*Problem:* find the number and the sum of the $x$ with $0\le x\le253$ whose digit sum is divisible by $5$.

*Solution:* the walk of the algorithm. The memory $r$ is the digit sum modulo $5$, accepted when it is $0$ at the end, and $(n',s')$ is the value of $\mathrm{Free}$ for the $3-i$ digits left.

| $i$ | digits so far | $r$ | $(n',s')$ | added to the sum | $n$ | $s$ |
|---|---|---|---|---|---|---|
| $1$ | $0$ | $0$ | $(20,990)$ | $990$ | $20$ | $990$ |
| $1$ | $1$ | $1$ | $(20,990)$ | $2990$ | $40$ | $3980$ |
| $2$ | $20$ | $2$ | $(2,11)$ | $411$ | $42$ | $4391$ |
| $2$ | $21$ | $3$ | $(2,9)$ | $429$ | $44$ | $4820$ |
| $2$ | $22$ | $4$ | $(2,7)$ | $447$ | $46$ | $5267$ |
| $2$ | $23$ | $0$ | $(2,5)$ | $465$ | $48$ | $5732$ |
| $2$ | $24$ | $1$ | $(2,13)$ | $493$ | $50$ | $6225$ |
| $3$ | $250,251,252$ | $2,3,4$ | $(0,0)$ | $0$ | $50$ | $6225$ |

For instance, after $20$ the last digit must be $3$ or $8$: two numbers with $3+8=11$, so $411=11+200\cdot2$ is added.

The walk ends at $N$ itself with $r=(2+5+3)\bmod5=0$, accepted. So $n=51$ and $s=6225+253=6478$.

:::
