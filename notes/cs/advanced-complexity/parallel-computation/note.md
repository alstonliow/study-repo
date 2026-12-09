---
title: "Parallel Computation and NC"
sources: [sipser3e-10]
requires: [cs/advanced-complexity/circuit-complexity, cs/space-complexity/logarithmic-space]
status: draft
---

<!-- Added 2026-12-09 from Sipser 3e §10.5, in our own wording; proofs written out in steps. -->

In the circuit model of parallel computation each gate is a processor and the depth of the circuit is the parallel running time. The question is which problems can be solved in very few parallel steps with a reasonable number of processors, and which seem inherently sequential.

::: {#def-uniform-circuits .definition name="Uniform circuit family"}

A circuit family $(C_0,C_1,\dots)$ (@def-circuit-family) is *uniform* if some log-space transducer (@def-log-space-reduction) outputs $\langle C_n\rangle$ on input $1^n$. A language has *simultaneous size–depth complexity* at most $(f(n),g(n))$ if a uniform family decides it with size $f(n)$ and depth $g(n)$.

:::

Uniformity matters: a small circuit is useless if finding it is hard. Parity has size–depth complexity $(O(n),O(\log n))$ by a balanced tree, against $(O(n),O(n))$ for a chain, and Boolean matrix product and transitive closure are costed in @exm-nc-examples.

::: {#def-nc .definition name="NC"}

For $i\ge1$, $\mathrm{NC}^i$ is the class of languages decided by a uniform circuit family of polynomial size and depth $O(\log^i n)$, and $\mathrm{NC}=\bigcup_i\mathrm{NC}^i$. Functions computed by such families are *$\mathrm{NC}^i$-computable*.

:::

For $i\ge2$ this is the standard definition. For $\mathrm{NC}^1$, log-space uniformity gives a larger class than the usual one, which is enough for what follows.

## How NC sits among the other classes

::: {#thm-nc1-in-l .theorem name="$\mathrm{NC}^1\subseteq\mathrm L$"}

Every language in $\mathrm{NC}^1$ is decidable in logarithmic space.

:::

::: {.proof}

1. Let $(C_n)$ be a uniform family of depth $d\log n$ for $A$. On input $w$ of length $n$ the machine never writes $C_n$ down; whenever it needs a gate or a wire of $C_n$, it runs the log-space transducer of @def-uniform-circuits on $1^n$ and reads off just that part, using $O(\log n)$ space.

2. It evaluates $C_n(w)$ by a depth-first search from the output gate. Every gate has at most two children, so the current position in the search is a string of at most $d\log n$ bits, one per level, saying which child was taken. For each level on the path it also keeps one bit: the value already found for the first child, if the search is now in the second.

3. To work on the current gate, the machine re-descends from the output gate along the recorded path, asking the transducer at each step for the children of the gate it stands on; only the name of one gate, $O(\log n)$ bits, is held at a time. After a child is evaluated, its value is stored in the path bits and the search moves back up by deleting the last path bit.

4. The path bits and the value bits take $O(\log n)$ cells in all, plus $O(\log n)$ for the transducer and the gate name. So $A\in\mathrm L$.

:::

::: {#thm-nl-in-nc2 .theorem name="$\mathrm{NL}\subseteq\mathrm{NC}^2$"}

Every language in $\mathrm{NL}$ is decidable by uniform circuits of polynomial size and depth $O(\log^2n)$.

:::

::: {.proof}

1. Let an NL-machine $M$ decide $A$, with inputs over $\{0,1\}$. Fix $n$. The *configuration graph* $G_n$ (@def-configuration-graph) has as nodes the configurations of $M$ on inputs of length $n$: state, work tape, and both head positions, but not the input. There are polynomially many of them.

2. For each edge $(c_1,c_2)$ such that $c_1$ yields $c_2$ in one step, the move depends on the input bit at the position $i$ of the input head in $c_1$. Label the edge $x_i$ if the move happens when that bit is $1$, label it $\neg x_i$ if it happens when the bit is $0$, and leave it unlabelled if it happens for both.

3. Given $w$ of length $n$, keep the edges whose labels are true. Then $M$ accepts $w$ iff the kept graph has a path from the start configuration to the accepting configuration.

4. A circuit computes this: with the adjacency matrix $A$ of the kept graph (each entry an input literal or a constant), compute the transitive closure $A\vee A^2\vee\dots\vee A^m$ for $m$ the number of nodes, and output the entry for (start, accept). Squaring $\lceil\log m\rceil$ times does it, since $(A\vee I)^{2^j}$ covers all paths of length at most $2^j$. Each Boolean matrix product has depth $O(\log m)$ and polynomial size (@exm-nc-examples), so the circuit has polynomial size and depth $O(\log m)\cdot O(\log m)=O(\log^2n)$.

5. The graph $G_n$ and the circuit depend only on $n$ and have a regular structure; a log-space transducer prints them on input $1^n$ (as in @thm-path-nl-complete).

:::

::: {#thm-nc-in-p .theorem name="$\mathrm{NC}\subseteq\mathrm P$"}

Every language in NC is decidable in polynomial time.

:::

::: {.proof}

1. Given $w$, run the log-space transducer on $1^{|w|}$. Log space implies polynomial time (@thm-nl-in-p), so this prints $C_n$ in polynomial time, and $C_n$ has polynomial size.

2. Evaluate $C_n$ on $w$ gate by gate in a topological order, one step per gate. This is polynomial time.

:::

Together these give $\mathrm{NC}^1\subseteq\mathrm L\subseteq\mathrm{NL}\subseteq\mathrm{NC}^2\subseteq\dots\subseteq\mathrm{NC}\subseteq\mathrm P$. Whether NC equals P is open.

## P-completeness

Equality of NC and P would say that every polynomial-time problem can be parallelised. Completeness for P gives evidence against it.

::: {#def-p-complete .definition name="P-complete"}

A language $B$ is *P-complete* if $B\in\mathrm P$ and $A\le_{\mathrm L}B$ for every $A\in\mathrm P$ (@def-log-space-reduction).

:::

::: {#prp-nc-closed-under-reductions .proposition name="NC is closed under log-space reductions"}

If $A\le_{\mathrm L}B$ and $B\in\mathrm{NC}$, then $A\in\mathrm{NC}$. Hence if some P-complete language is in NC, then $\mathrm{NC}=\mathrm P$.

:::

::: {.proof}

1. Let $f$ be the log-space reduction, computed by a transducer with output length $n^c$ on inputs of length $n$. A transducer in log space has a circuit of polynomial size and $O(\log^2n)$ depth: its configurations form a polynomial-size graph, and $f$'s $j$-th output bit is read off a reachability question in it, as in @thm-nl-in-nc2.

2. Take the circuit for $f$ on length $n$, and feed its $n^c$ output bits into the circuit for $B$ on length $n^c$. If the latter has depth $O(\log^i m)$ on $m$ inputs, the composition has depth $O(\log^2n)+O(\log^i n^c)=O(\log^{\max(i,2)}n)$ and polynomial size.

3. The composed family is uniform because both parts are produced in log space and log-space computable functions compose. So $A\in\mathrm{NC}$. For the second claim apply this to every $A\in\mathrm P$ with $B$ the P-complete language in NC.

:::

::: {#def-circuit-value .definition name="CIRCUIT-VALUE"}

$$
\mathit{CIRCUIT\text{-}VALUE}=\{\langle C,x\rangle: C \text{ is a Boolean circuit and } C(x)=1\}.
$$

:::

::: {#thm-circuit-value-p-complete .theorem name="CIRCUIT-VALUE is P-complete"}

$\mathit{CIRCUIT\text{-}VALUE}$ is P-complete.

:::

::: {.proof}

1. It is in P by evaluating the gates in topological order.

2. For $A\in\mathrm P$ decided by a machine $M$ in polynomial time, the construction of @thm-time-in-size, with the string $w$ plugged in as input, produces a circuit $C_w$ with $C_w(w)=1$ iff $M$ accepts $w$. So $w\mapsto\langle C_{|w|},w\rangle$ reduces $A$ to $\mathit{CIRCUIT\text{-}VALUE}$.

3. The circuit has a regular tableau structure (one block of gates per cell, wired to the three cells above it), so a log-space transducer writes it using counters for the row and column. So $A\le_{\mathrm L}\mathit{CIRCUIT\text{-}VALUE}$.

:::

So an NC algorithm for circuit evaluation would parallelise all of P; it is believed that none exists.
