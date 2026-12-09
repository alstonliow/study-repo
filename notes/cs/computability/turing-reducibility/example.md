<!-- Added 2026-12-09 from Sipser 3e §6.3, in our own wording. -->

::: {#exm-complement-atm-turing-reducible .example name="The complement of $A_{\mathsf{TM}}$ is Turing reducible to $A_{\mathsf{TM}}$" level="easy"}

*Problem:* Show $\overline{A_{\mathsf{TM}}}\le_{\mathrm T}A_{\mathsf{TM}}$ (@def-turing-reducibility), and explain why no mapping reduction exists.

*Solution:*

1. The oracle machine $M^{A_{\mathsf{TM}}}$ on input $x$: if $x$ is not of the form $\langle N,w\rangle$ with $N$ a TM, accept (such strings are not in $A_{\mathsf{TM}}$, so they are in the complement). Otherwise ask the oracle whether $\langle N,w\rangle\in A_{\mathsf{TM}}$, and accept iff the answer is NO.

2. It halts on every input, and accepts $x$ iff $x\notin A_{\mathsf{TM}}$. So $\overline{A_{\mathsf{TM}}}$ is decidable relative to $A_{\mathsf{TM}}$.

3. A mapping reduction $\overline{A_{\mathsf{TM}}}\le_{\mathrm m}A_{\mathsf{TM}}$ would make $\overline{A_{\mathsf{TM}}}$ recognizable (@prp-mapping-reduction-properties), because $A_{\mathsf{TM}}$ is. But it is not (@cor-complement-atm-unrecognizable). The difference is that the oracle machine may post-process the answer; a mapping reduction cannot.

:::

::: {#exm-halt-turing-reducible-atm .example name="The halting problem is Turing reducible to $A_{\mathsf{TM}}$" level="medium"}

*Problem:* Show $\mathit{HALT}_{\mathsf{TM}}\le_{\mathrm T}A_{\mathsf{TM}}$ (@thm-halt-tm-undecidable).

*Solution:*

1. On input $\langle M,w\rangle$, the oracle machine writes down the TM
$$
M'=\text{"on input } x\text{: run } M \text{ on } x\text{; if it halts, accept (whether it accepted or rejected)."}
$$

2. $M'$ accepts $w$ exactly when $M$ halts on $w$, so
$$
\langle M,w\rangle\in \mathit{HALT}_{\mathsf{TM}} \iff \langle M',w\rangle\in A_{\mathsf{TM}} .
$$

3. The oracle machine queries $\langle M',w\rangle$ and gives the oracle's answer as its own. It halts always, because it only builds $M'$ and asks one question.

4. This construction is also a mapping reduction $\langle M,w\rangle\mapsto\langle M',w\rangle$, which illustrates @prp-mapping-implies-turing: the Turing reduction here does not need the flexibility that the previous example does.

:::
