<!-- Added 2026-12-09: own examples of the counting steps, in the style of Sipser 3e Chapter 8 (no matching book Example). -->

::: {#exm-inductive-step .example name="One step of inductive counting" level="medium"}

*Problem:* Let $G$ have nodes $s,a,b,c,d$ and edges $s\to a$, $s\to b$, $a\to c$, $b\to c$, $d\to c$. Compute $c_2$ from $c_1$ as in the proof of @thm-immerman-szelepcsenyi.

*Solution:*

1. *Known sets.* $R_0=\{s\}$ and $R_1=\{s,a,b\}$, so $c_0=1$, $c_1=3$. The target is $R_2$.

2. *Deciding $c\in R_2$.* Run through all nodes $u$ in the order $s,a,b,c,d$. The branch that guesses $u\in R_1$ for $s,a,b$ and $u\notin R_1$ for $c,d$ certifies $s,a,b$ by paths of length $0,1,1$ and counts $3=c_1$. During this pass it sees $a\to c$, so $c\in R_2$. It adds $1$ to the new count.

3. *Deciding $d\in R_2$.* The same honest branch counts $3$ again, and no confirmed $u$ equals $d$ or has an edge into $d$. So $d\notin R_2$.

4. *Other nodes.* $s,a,b\in R_2$ because $R_1\subseteq R_2$ (each is its own confirmed $u$). Hence $c_2=4$ with $R_2=\{s,a,b,c\}$.

5. *Dishonest branches.* A branch that denies $b\in R_1$ confirms only $s,a$, counts $2\ne c_1=3$ and rejects. A branch that claims $c\in R_1$ must guess a path of length at most $1$ from $s$ to $c$, which does not exist, so it rejects. Only the honest branch survives, and it outputs $c_2=4$.

:::

::: {#exm-reachable-target .example name="When the target is reachable, every branch rejects" level="easy"}

*Problem:* On the graph of @exm-inductive-step, run the algorithm for $\overline{\mathit{PATH}}$ with $t=c$, and then with $t=d$.

*Solution:*

1. *Counts.* From the example above, $c_1=3$ and $c_2=4$; the next set is $R_3=\{s,a,b,c\}$, so $c_3=c_2=4$ and the sets do not grow further.

2. *$t=c$.* The final pass confirms $c_m=4$ nodes of $R_m=\{s,a,b,c\}$. A branch confirming exactly four nodes must confirm $c$, which equals $t$, so it rejects. A branch that skips $c$ finds only $3<4$ nodes and rejects too. Hence no branch accepts, as it should: $c$ is reachable, so $\langle G,s,c\rangle\in\mathit{PATH}$ and is not in the complement.

3. *$t=d$.* The final pass confirms $s,a,b,c$ and counts $4=c_m$ without meeting $d$. This branch accepts. So $\langle G,s,d\rangle\in\overline{\mathit{PATH}}$, confirmed by a count rather than by a path.

4. *Space.* In both runs only a node, a counter and the counts $c_i$ are kept, each $O(\log m)$ bits.

:::
