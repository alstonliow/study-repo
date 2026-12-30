<!-- Added 2026-12-29: a run of our own (checked by computation). -->

::: {#exm-fpt-vertex-cover-run .example name="Kernel, then branching" level="easy"}

*Problem:* The edges are $ab,ac,ad,ae,bc,df,ef$. Is there a vertex cover with at most $k=3$ vertices? Apply @thm-vertex-cover-kernel, then branch as in @thm-vertex-cover-branching on the first remaining edge, trying its first end first.

*Solution:*

1. $\deg a=4>3$, so $a$ is in the cover. Now $k=2$, and the edges $bc,df,ef$ remain.

2. No degree exceeds $2$, and there are $3\le k^2=4$ edges. This is the kernel.

3. Branch on $bc$: put $b$ in, so $k=1$, with $df,ef$ left.

4. Branch on $df$: put $d$ in, so $k=0$, but $ef$ is left. This branch answers NO.

5. Put $f$ in instead, so $k=0$ and no edge is left. The answer is YES.

| node | taken so far | $k$ | edges left | result |
|---|---|---|---|---|
| start | none | 3 | all 7 | take $a$ |
| kernel | $a$ | 2 | $bc,df,ef$ | branch |
| 1 | $a,b$ | 1 | $df,ef$ | branch |
| 2 | $a,b,d$ | 0 | $ef$ | NO |
| 3 | $a,b,f$ | 0 | none | YES |

6. The cover is $\{a,b,f\}$.

:::
