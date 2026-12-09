---
title: "Alternation"
sources: [sipser3e-10]
requires: [cs/space-complexity/games-and-geography]
status: draft
---

<!-- Added 2026-12-09 from Sipser 3e §10.3, in our own wording; proofs written out in steps. -->

Alternation generalises nondeterminism: a branching step may demand that all children accept, not just one. It links time and space, and it defines a hierarchy of classes inside PSPACE.

::: {#def-alternating-tm .definition name="Alternating Turing machine"}

An *alternating Turing machine* (ATM) is a nondeterministic TM (@def-ntm) whose states other than $q_{\mathrm{accept}},q_{\mathrm{reject}}$ are split into *existential* states and *universal* states. Label each node of the computation tree on $w$ by $\vee$ if its configuration has an existential state and by $\wedge$ if it has a universal one. A node is *accepting* if it is an accepting configuration, or it is labelled $\vee$ and some child is accepting, or it is labelled $\wedge$ and all its children are accepting. $M$ accepts $w$ iff the root is accepting.

:::

A nondeterministic machine is the special case with only existential states. The time and space of an ATM are the maximum over all branches, as for an NTM.

::: {#def-atime-aspace .definition name="ATIME, ASPACE, AP, AL, APSPACE"}

$$
\begin{aligned}
\mathrm{ATIME}(t(n))&=\{A:\text{some ATM decides } A \text{ in time } O(t(n))\},\\
\mathrm{ASPACE}(s(n))&=\{A:\text{some ATM decides } A \text{ in space } O(s(n))\},
\end{aligned}
$$

and $\mathrm{AP}=\bigcup_k\mathrm{ATIME}(n^k)$, $\mathrm{APSPACE}=\bigcup_k\mathrm{ASPACE}(n^k)$, $\mathrm{AL}=\mathrm{ASPACE}(\log n)$.

:::

@exm-alternating-examples puts the tautologies and the minimal formulas in AP. The first is the pattern for every coNP problem: universally branch over all candidates and check each deterministically. The name "alternation" comes from the second, which switches from universal to existential branching.

## Alternating time and deterministic space

::: {#thm-alternation-time-space .theorem name="Alternation, time and space"}

For $f(n)\ge n$, $\ \mathrm{ATIME}(f(n))\subseteq\mathrm{SPACE}(f(n))\subseteq\mathrm{ATIME}(f(n)^2)$. For $f(n)\ge\log n$, $\ \mathrm{ASPACE}(f(n))=\mathrm{TIME}\big(2^{O(f(n))}\big)$. Hence

$$
\mathrm{AL}=\mathrm P,\qquad \mathrm{AP}=\mathrm{PSPACE},\qquad \mathrm{APSPACE}=\mathrm{EXPTIME}.
$$

:::

The proof has four inclusions. The consequences use @def-space-class and $\mathrm{EXPTIME}=\bigcup_k\mathrm{TIME}(2^{n^k})$.

::: {#lem-atime-in-space .lemma name="ATIME in SPACE"}

For $f(n)\ge n$, $\ \mathrm{ATIME}(f(n))\subseteq\mathrm{SPACE}(f(n))$.

:::

::: {.proof}

1. Let $M$ be an ATM running in alternating time $O(f(n))$. A deterministic machine $S$ does a depth-first search of $M$'s computation tree on $w$, computing for each node whether it is accepting by the rule of @def-alternating-tm, and accepts iff the root is.

2. The search needs a stack with one entry per level, and the depth is $O(f(n))$. Storing whole configurations would cost $O(f(n))$ each, so $O(f(n)^2)$ in total.

3. Instead each stack entry stores only the choice (a constant amount of data) that led from the parent to the child. To get back to a configuration, $S$ replays the computation from the start configuration along the stored choices. So the stack costs $O(f(n))$, and one configuration is rebuilt in $O(f(n))$ space.

:::

::: {#lem-space-in-atime .lemma name="SPACE in ATIME"}

For $f(n)\ge n$, $\ \mathrm{SPACE}(f(n))\subseteq\mathrm{ATIME}(f(n)^2)$.

:::

::: {.proof}

1. Let a deterministic $M$ run in space $f(n)$. It has at most $2^{df(n)}$ configurations, for some constant $d$, so it accepts iff the start configuration reaches an accepting one in at most $2^{df(n)}$ steps.

2. As in @thm-savitch, test "$c_1$ yields $c_2$ within $t$ steps" recursively. Existentially guess a middle configuration $c_m$, then universally branch into two subtests: $c_1$ yields $c_m$ within $t/2$ steps, and $c_m$ yields $c_2$ within $t/2$ steps. For $t=1$ check one step directly.

3. The recursion has depth $\log 2^{df(n)}=O(f(n))$. On each level the machine writes down one configuration, $O(f(n))$ time. So every branch takes time $O(f(n))\cdot O(f(n))=O(f(n)^2)$.

:::

::: {#lem-aspace-in-time .lemma name="ASPACE in TIME"}

For $f(n)\ge\log n$, $\ \mathrm{ASPACE}(f(n))\subseteq\mathrm{TIME}\big(2^{O(f(n))}\big)$.

:::

::: {.proof}

1. Let $M$ be an ATM in space $O(f(n))$. Build the graph whose nodes are the configurations of $M$ on $w$ that use at most $df(n)$ cells and whose edges are single moves. As in @thm-nl-in-p there are $2^{O(f(n))}$ nodes, because $f(n)\ge\log n$, and the graph is built in that time.

2. Mark the accepting configurations. Then repeatedly sweep the graph: mark a universal node if all its children are marked, and an existential node if some child is marked.

3. Each sweep except the last marks a new node, so there are at most $2^{O(f(n))}$ sweeps, each of time $2^{O(f(n))}$. Accept iff the start node ends up marked.

:::

::: {#lem-time-in-aspace .lemma name="TIME in ASPACE"}

For $f(n)\ge\log n$, $\ \mathrm{TIME}\big(2^{O(f(n))}\big)\subseteq\mathrm{ASPACE}(f(n))$.

:::

::: {.proof}

1. Let a deterministic $M$ run in time $2^{O(f(n))}$ and, as in @thm-time-in-size, use tableau rows with composite state-symbol entries and move its head to the left on accepting. The tableau has $2^{O(f(n))}$ rows and columns, so a pointer to a cell takes $\log 2^{O(f(n))}=O(f(n))$ bits.

2. The ATM $S$ checks the claim "cell $d$ contains the symbol $s$", keeping only the pointer to $d$ and $s$. For a cell in the first row it compares with the start configuration, which it can read off $w$.

3. For any other cell, $S$ existentially guesses the contents $a,b,c$ of the three cells above $d$, checks that $\delta$ turns $a,b,c$ into $s$, and then universally branches to verify each of the three claims in the same way.

4. $S$ starts from the claim that the bottom-left cell holds the accepting state. It accepts iff all guesses can be made consistent, i.e. iff $M$ accepts. At any moment it stores one cell pointer and a few symbols: space $O(f(n))$.

:::

::: {.proof}

The first chain is @lem-atime-in-space and @lem-space-in-atime. The equality is @lem-aspace-in-time with @lem-time-in-aspace. Now $\mathrm{AL}=\mathrm{ASPACE}(\log n)=\mathrm{TIME}(2^{O(\log n)})=\mathrm P$; $\mathrm{AP}=\bigcup_k\mathrm{ATIME}(n^k)$ lies between $\bigcup_k\mathrm{SPACE}(n^k)$ and $\bigcup_k\mathrm{ATIME}(n^{2k})$, so it equals $\mathrm{PSPACE}$; and $\mathrm{APSPACE}=\bigcup_k\mathrm{TIME}(2^{O(n^k)})=\mathrm{EXPTIME}$.

:::

## The polynomial hierarchy

::: {#def-polynomial-hierarchy .definition name="Polynomial hierarchy"}

For $i\ge1$ a *$\Sigma_i$-alternating* machine is an ATM that on every branch has at most $i$ runs of universal or existential steps, the first run existential; a *$\Pi_i$-alternating* machine is the same with the first run universal. Then

$$
\Sigma_i\mathrm P=\bigcup_k\Sigma_i\mathrm{TIME}(n^k),\qquad \Pi_i\mathrm P=\bigcup_k\Pi_i\mathrm{TIME}(n^k),\qquad \mathrm{PH}=\bigcup_i\Sigma_i\mathrm P=\bigcup_i\Pi_i\mathrm P,
$$

where $\Sigma_i\mathrm{TIME}(t(n))$ is decided by a $\Sigma_i$-alternating TM in time $O(t(n))$, and $\Pi_i\mathrm{TIME}$, $\Sigma_i\mathrm{SPACE}$, $\Pi_i\mathrm{SPACE}$ are defined likewise.

:::

An existential-only machine is $\Sigma_1$, so $\Sigma_1\mathrm P=\mathrm{NP}$ and $\Pi_1\mathrm P=\mathrm{coNP}$; the language of minimal formulas is in $\Pi_2\mathrm P$, as shown in @exm-alternating-examples. Since $\mathrm{PH}\subseteq\mathrm{AP}=\mathrm{PSPACE}$, the hierarchy lies inside PSPACE.
