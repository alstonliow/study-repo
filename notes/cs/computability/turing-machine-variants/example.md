<!-- Added 2026-12-09: examples after Sipser 3e (Example 3.9, Example 3.23) in our own words, plus one own example. -->

::: {#exm-two-tape-copy-compare .example name="Two tapes make $w\#w$ cheap" level="easy"}

*Problem:* Decide $B=\{w\#w: w\in\{0,1\}^*\}$ with a two-tape machine, count its steps on an input with $|w|=m$, and compare with a single-tape simulation (@thm-multitape-equivalent).

*Solution:*

1. Phase 1: copy symbols from tape 1 onto tape 2 until tape 1 shows $\#$ (reject if it shows a blank first). This takes $m$ steps and leaves both heads one cell past the copied $w$ on tape 2, and on $\#$ on tape 1.

2. Phase 2: move the head of tape 2 back to the first cell ($m$ steps) while the head of tape 1 stays on $\#$; then move tape 1 one cell right.

3. Phase 3: advance both heads together, comparing symbols, and accept iff they agree $m$ times and tape 1 then shows a blank. This takes $m+1$ steps.

4. Total: about $3m+3$ steps, linear in the input length. The machine of @exm-tm-hash-copy needs a full back-and-forth trip per symbol, about $m^2$ steps.

5. The simulation of @thm-multitape-equivalent replaces each step of the two-tape machine by one scan of the whole single tape, $O(m)$ cells; so it costs $O(m)\cdot O(m)=O(m^2)$ steps, matching the direct single-tape machine.

:::

::: {#exm-ntm-composite .example name="A nondeterministic machine for composite numbers" level="medium"}

*Problem:* Let $\mathrm{COMPOSITES}=\{\langle n\rangle: n=pq \text{ for some integers } p,q>1\}$, with $n$ in binary. Give a nondeterministic decider and describe how the deterministic machine of @thm-ntm-equivalent runs it on $15$ and $13$.

*Solution:*

1. On input $\langle n\rangle$, the machine $N$ writes a binary string $p$ on a second tape, one symbol at a time, choosing at each step among three moves: write $0$, write $1$, or stop writing. Stopping starts the check.

2. The check computes whether $1<p<n$ and $p$ divides $n$ (division of binary numbers is a deterministic procedure); it accepts if so and rejects otherwise.

3. A branch writes at most $|\langle n\rangle|$ symbols before the check (it rejects when $p$ gets longer), so every branch halts, and $N$ is a decider.

4. For $n=15$, the branch that writes $11$ (that is, $p=3$) and stops accepts, since $3\mid15$ and $1<3<15$. Other branches, for example $p=100_2=4$, reject, but one accepting branch suffices.

5. For $n=13$, every branch rejects: no $p$ with $1<p<13$ divides $13$, and all other guesses fail the range test. So $N$ rejects, as it should.

6. The deterministic machine $D$ has $b=3$ choices per node. It visits all addresses over $\{1,2,3\}$ of length $1,2,3,\dots$; for $n=15$ it reaches the address of the branch writing $11$ and stops at depth $3$. For $n=13$ it must exhaust the whole tree, whose depth is bounded by $|\langle 13\rangle|+1=5$, before rejecting; the number of nodes grows like $3^{|\langle n\rangle|}$.

:::

::: {#exm-graph-connectivity .example name="Encoding a graph and deciding connectivity" level="easy"}

*Problem:* Encode graphs as strings (@def-encoding) and decide $\{\langle G\rangle: G \text{ is a connected undirected graph}\}$ at the level of detail the Church–Turing thesis allows.

*Solution:*

1. Encode $G$ as the list of its nodes followed by the list of its edges, each written as a pair of node names in binary, for instance $\langle G\rangle=(1,2,3,4)\,((1,2),(2,3),(3,1))$ for the graph on four nodes with a triangle on $1,2,3$ and the isolated node $4$. A string that is not of this form is rejected.

2. Algorithm: mark node $1$. Repeat: for every edge $(u,v)$ with exactly one marked end, mark the other end; stop when a pass marks nothing. Accept iff every node is marked.

3. Each pass either marks a new node or stops, so there are at most $|V|$ passes, each a finite scan of the encoding; the machine halts on every input.

4. On the example: pass 1 marks $2$ (from edge $(1,2)$) and $3$ (from $(3,1)$); pass 2 marks nothing; node $4$ is unmarked, so the machine rejects. Adding the edge $(3,4)$ makes pass 2 mark $4$ and the machine accepts.

5. Each step of the algorithm (scan the list, compare names, put a mark) can be carried out by a TM, so by the Church–Turing thesis this high-level description is a decider.

:::
