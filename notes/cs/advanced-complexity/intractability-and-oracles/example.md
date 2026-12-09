<!-- Added 2026-12-09: examples after Sipser 3e (Example 9.18, Example 9.19) in our own words. -->

::: {#exm-tautology-one-query .example name="Tautologies with one SAT query" level="easy"}

*Problem:* Show that $\mathit{TAUT}=\{\langle\varphi\rangle:\varphi \text{ is true under every assignment}\}$ is in $\mathrm P^{\mathit{SAT}}$ (@def-oracle-tm), and run the machine on $\varphi=(x\vee\neg x)$ and $\psi=x\wedge(y\vee z)$.

*Solution:*

1. On input $\langle\varphi\rangle$ the machine writes $\neg\varphi$ on its oracle tape, asks whether it is satisfiable, and accepts iff the answer is "no".

2. This is correct: $\varphi$ is a tautology iff no assignment falsifies it iff $\neg\varphi$ is unsatisfiable. The machine does polynomial work to build $\neg\varphi$ and one oracle step, so it runs in polynomial time.

3. For $\varphi=x\vee\neg x$ the query is $\neg(x\vee\neg x)$, which is unsatisfiable. The oracle answers "no", so the machine accepts.

4. For $\psi=x\wedge(y\vee z)$ the query $\neg\psi$ is satisfied by $x=0$. The oracle answers "yes", so the machine rejects.

5. The same machine shows $\mathrm{coNP}\subseteq\mathrm P^{\mathit{SAT}}$: every coNP language reduces to $\overline{\mathit{SAT}}$, and flipping the answer is free for a deterministic machine.

:::

::: {#exm-min-formula-oracle .example name="Non-minimal formulas in NP with a SAT oracle" level="hard"}

*Problem:* A Boolean formula is *minimal* if no shorter formula is equivalent to it. Show that the language $\overline{\mathit{MIN}}$ of non-minimal formulas is in $\mathrm{NP}^{\mathit{SAT}}$, and carry the algorithm out for $\varphi=(x\wedge y)\vee(x\wedge\neg y)$.

*Solution:*

1. Equivalence of two formulas $\varphi,\psi$ is a coNP question: they differ iff the formula $(\varphi\wedge\neg\psi)\vee(\neg\varphi\wedge\psi)$ is satisfiable, and a nondeterministic machine can guess such an assignment. One SAT query on that formula settles equivalence deterministically.

2. The machine for $\overline{\mathit{MIN}}$ on input $\langle\varphi\rangle$ guesses a formula $\psi$ with $|\psi|<|\varphi|$ (nondeterministic branching).

3. It writes $(\varphi\wedge\neg\psi)\vee(\neg\varphi\wedge\psi)$ on the oracle tape and accepts iff the oracle answers "no", meaning that $\varphi$ and $\psi$ are equivalent.

4. Some branch accepts iff there is a shorter equivalent formula, that is, iff $\varphi$ is not minimal. All work outside the query is polynomial, so $\overline{\mathit{MIN}}\in\mathrm{NP}^{\mathit{SAT}}$.

5. For $\varphi=(x\wedge y)\vee(x\wedge\neg y)$, the branch that guesses $\psi=x$ asks about $(\varphi\wedge\neg x)\vee(\neg\varphi\wedge x)$. For $x=1$ the first part is false and the second is $\neg\varphi\wedge1$ with $\varphi=1$, so false; for $x=0$ the first part is $\varphi\wedge1$ with $\varphi=0$, so false. The query is unsatisfiable, the oracle says "no", and the branch accepts.

6. Why this is interesting: there is no known way to certify non-minimality of $\varphi$ with a short certificate checked in polynomial time without an oracle, because checking the guess $\psi$ already needs a coNP test.

:::

::: {#exm-exponent-shortcut .example name="Why exponents make expressions exponentially shorter" level="medium"}

*Problem:* Write the expression for "all strings of length exactly $1024$ over $\{0,1\}$" with and without the exponent operator, and compare the sizes (@def-eq-rex).

*Solution:*

1. Without exponents the expression is $(0\cup1)(0\cup1)\cdots(0\cup1)$ with $1024$ factors. Each factor takes $5$ symbols, so the expression has more than $5000$ symbols.

2. With exponents it is $(0\cup1)^{1024}$, where the exponent is written in binary as $10000000000$, that is $11$ symbols. In total about $16$ symbols.

3. For $\Delta^{2^{m}}$ the explicit form has $2^m|\Delta|$ symbols, while the exponent form needs only about $m+|\Delta|$ symbols. This exponential saving is exactly what lets the reduction in @thm-eq-rex-exp-complete describe the window $2^{n^k}$ positions apart in polynomially many symbols, and it is why the equivalence problem jumps from $\mathrm{PSPACE}$ to $\mathrm{EXPSPACE}$.

:::
