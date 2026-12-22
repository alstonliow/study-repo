<!-- Added 2026-12-22 for the animation of the heap: a concrete run of @prp-k-subset-sums, in our own words; checked against the sorted list of all sixteen subset sums. -->

::: {#exm-k-subset-sums-1 .example name="The eight smallest subset sums of 1, 3, 4, 6" level="easy"}

*Problem:* Find the $k=8$ smallest subset sums of $a=(1,3,4,6)$ with the heap of @prp-k-subset-sums.

*Solution:* A heap entry is a subset, written by its indices, with its sum. Popping a subset whose largest index is $j<4$ pushes the extension by $a_{j+1}$ and, if $j\ge1$, the shift of $a_j$ to $a_{j+1}$.

1. The heap holds $\{\}$ with sum $0$. Pop $0$; its extension is $\{1\}$ with sum $1$ (no shift).

2. Pop $\{1\}$, sum $1$. Extension: $\{1,2\}$ with sum $1+3=4$. Shift: $\{2\}$ with sum $3$.

3. Pop $\{2\}$, sum $3$. Extension $\{2,3\}$ with sum $7$, shift $\{3\}$ with sum $4$. The heap holds the sums $4,7,4$.

4. Pop $\{1,2\}$, sum $4$ (the tie with $\{3\}$ is broken by the order of the pushes), pushing $\{1,2,3\}$ with sum $8$ and $\{1,3\}$ with sum $5$.

5. Pop $\{3\}$, sum $4$, pushing $\{3,4\}$ with sum $10$ and $\{4\}$ with sum $6$. The two $4$'s are the subset $\{1,3\}$ ($1+3$) reached by extending and the subset $\{4\}$ ($a_3$) reached by shifting.

6. Pop $\{1,3\}$ with sum $5$, pushing $\{1,3,4\}$ with sum $11$ and $\{1,4\}$ with sum $7$; pop $\{4\}$ with sum $6$ (nothing to push, it is the last index); pop $\{2,3\}$ with sum $7$.

7. The eight pops give $0,1,3,4,4,5,6,7$, the eight smallest of the sixteen sums. The heap never held more than $5$ entries.

:::
