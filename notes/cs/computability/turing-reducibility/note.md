---
title: "Turing Reducibility"
sources: [sipser3e-6]
requires: [cs/computability/reducibility]
status: draft
---

<!-- Added 2026-12-09 from Sipser 3e §6.3, in our own wording; proofs written out in steps. -->

Mapping reducibility is not the most general way to solve one problem with a solution of another: $A_{\mathsf{TM}}$ and its complement clearly answer each other by flipping the answer, yet $\overline{A_{\mathsf{TM}}}\not\le_{\mathrm m}A_{\mathsf{TM}}$. Turing reducibility lets the solver ask about $B$ as often as it likes, and in any adaptive order.

## Oracles and Turing reducibility

An oracle TM with oracle $B$ is the machine of @def-oracle-tm, except that here $B$ may be any language, however undecidable; we do not ask how the oracle works, only that each query "is $y\in B$?" gets a correct answer in one step. We write $M^B$.

::: {#def-turing-reducibility .definition name="Turing reducibility"}

A language $A$ is *decidable relative to* $B$ if some oracle TM $M^B$ halts on every input and accepts exactly the strings of $A$. Then $A$ is *Turing reducible* to $B$:

$$
A\le_{\mathrm T}B \quad:\iff\quad A \text{ is decidable relative to } B .
$$

:::

::: {#thm-turing-reduction-decidable .theorem name="Turing reductions transfer decidability"}

If $A\le_{\mathrm T}B$ and $B$ is decidable, then $A$ is decidable. Hence if $A$ is undecidable and $A\le_{\mathrm T}B$, then $B$ is undecidable.

:::

::: {.proof}

1. Let $M^B$ decide $A$ and let $R$ be a decider for $B$.

2. Build an ordinary TM $M'$ that runs $M$, and whenever $M$ makes a query "$y\in B$?", runs $R$ on $y$ and hands $M$ the answer. Because $R$ always halts and answers correctly, each query is answered exactly as the oracle would.

3. So $M'$ makes the same moves as $M^B$ on every input. It always halts and accepts exactly $A$.

4. The second statement is the contrapositive.

:::

::: {#prp-mapping-implies-turing .proposition name="Mapping reducibility is a special case"}

If $A\le_{\mathrm m}B$ then $A\le_{\mathrm T}B$. The converse fails.

:::

::: {.proof}

1. Let $f$ be a computable function with $w\in A\iff f(w)\in B$ (@def-mapping-reducibility).

2. The oracle machine $M^B$: on input $w$, compute $f(w)$, ask the oracle whether $f(w)\in B$, and give the oracle's answer as its own. It always halts, and accepts $w$ iff $f(w)\in B$ iff $w\in A$.

3. For the converse, $\overline{A_{\mathsf{TM}}}\le_{\mathrm T}A_{\mathsf{TM}}$ (ask, then flip the answer), whereas $\overline{A_{\mathsf{TM}}}\not\le_{\mathrm m}A_{\mathsf{TM}}$ since $A_{\mathsf{TM}}$ is recognizable and $\overline{A_{\mathsf{TM}}}$ is not (@prp-mapping-reduction-properties, @cor-complement-atm-unrecognizable).

:::

The first reduction is worked out in @exm-complement-atm-turing-reducible.

## An oracle for acceptance decides emptiness

::: {#thm-etm-turing-reducible-atm .theorem name="Emptiness is decidable relative to acceptance"}

$E_{\mathsf{TM}}\le_{\mathrm T}A_{\mathsf{TM}}$.

:::

::: {.proof}

1. We give an oracle machine $T^{A_{\mathsf{TM}}}$. On input $\langle M\rangle$ it first writes down the description of the TM
$$
N=\text{"on any input: run } M \text{ in parallel on all strings of } \Sigma^*\text{; accept as soon as one of these runs accepts."}
$$

2. If $L(M)\ne\emptyset$, some run of $M$ accepts, so $N$ accepts every input, in particular $0$. If $L(M)=\emptyset$, no run accepts, so $N$ accepts nothing and $0\notin L(N)$. Hence
$$
L(M)\ne\emptyset \iff \langle N,0\rangle\in A_{\mathsf{TM}} .
$$

3. $T$ asks the oracle whether $\langle N,0\rangle\in A_{\mathsf{TM}}$ and accepts iff the answer is NO. It makes one query, never runs $N$, and always halts. So it decides $E_{\mathsf{TM}}$.

:::

Since $E_{\mathsf{TM}}$ is undecidable (@thm-etm-undecidable), @thm-turing-reduction-decidable shows again that $A_{\mathsf{TM}}$ is. An oracle for $A_{\mathsf{TM}}$ is strong, but no oracle makes every language decidable: there are uncountably many languages and only countably many oracle machines. A second reduction, $\mathit{HALT}_{\mathsf{TM}}\le_{\mathrm T}A_{\mathsf{TM}}$, is in @exm-halt-turing-reducible-atm.
