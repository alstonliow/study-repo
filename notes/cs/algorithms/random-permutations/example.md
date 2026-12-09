<!-- Added 2026-12-09: examples after CLRS 3e (Section 5.3, Randomize-in-place) in our own words. -->

::: {#exm-randomize-in-place-three .example name="Randomize-in-place on three elements" level="easy"}

*Problem:* List all runs of Randomize-in-place on $A=[1,2,3]$ and show that each of the six arrangements arises once (@thm-randomize-in-place).

*Solution:*

1. The algorithm makes the random choices $j_1\in\{1,2,3\}$, $j_2\in\{2,3\}$, $j_3\in\{3\}$, so there are $3\cdot2\cdot1=6$ equally likely choice sequences, each of probability $\frac13\cdot\frac12\cdot1=\frac16$.

2. For each sequence $(j_1,j_2,j_3)$ swap $A[1]\leftrightarrow A[j_1]$, then $A[2]\leftrightarrow A[j_2]$, then $A[3]\leftrightarrow A[j_3]$ (the last is a swap with itself):
   - $(1,2,3)$: $[1,2,3]$
   - $(1,3,3)$: $[1,3,2]$
   - $(2,2,3)$: $[2,1,3]$
   - $(2,3,3)$: $[2,3,1]$
   - $(3,2,3)$: $[3,2,1]$
   - $(3,3,3)$: $[3,1,2]$

3. The six outcomes are the six distinct arrangements of $\{1,2,3\}$, so each arrangement has probability $\frac16=\frac1{3!}$.

4. The invariant of the proof can be seen after the first iteration: the prefix $A[1..1]$ is $\langle1\rangle,\langle2\rangle$ or $\langle3\rangle$ with probability $\frac{(3-1)!}{3!}=\frac13$ each.

:::
