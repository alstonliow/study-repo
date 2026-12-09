<!-- Added 2026-12-09: examples after Sipser 3e (Example 5.24, Example 5.26) in our own words, plus one own example. -->

::: {#exm-reduction-trace .example name="The reduction from acceptance to halting, on concrete machines" level="easy"}

*Problem:* Run the reduction $f:\langle M,w\rangle\mapsto\langle M',w\rangle$ of @exm-reductions (where $M'$ runs $M$ and loops forever if $M$ rejects) on concrete inputs, and verify $w\in A\iff f(w)\in B$ on each.

*Solution:*

1. Let $M$ accept $0$, reject $1$ and loop on $00$.

2. Input $\langle M,0\rangle\in A_{\mathsf{TM}}$: $M'$ on $0$ runs $M$, which accepts, so $M'$ accepts and halts. Thus $f(\langle M,0\rangle)=\langle M',0\rangle\in HALT_{\mathsf{TM}}$.

3. Input $\langle M,1\rangle\notin A_{\mathsf{TM}}$: $M$ rejects, so $M'$ enters its loop and never halts. Thus $\langle M',1\rangle\notin HALT_{\mathsf{TM}}$, as required. The loop is what makes the two sets agree: without it, $M'$ would halt by rejecting and the image would wrongly lie in $HALT_{\mathsf{TM}}$.

4. Input $\langle M,00\rangle\notin A_{\mathsf{TM}}$: $M$ loops, so $M'$ loops and $\langle M',00\rangle\notin HALT_{\mathsf{TM}}$.

5. $f$ is computable: it only writes down the description of $M'$ from $\langle M\rangle$ (add two transitions that redirect $q_{\text{rej}}$ to a looping state) and copies $w$. A string that is not of the form $\langle M,w\rangle$ is sent to a fixed string outside $HALT_{\mathsf{TM}}$.

6. By @prp-mapping-reduction-properties, a decider for $HALT_{\mathsf{TM}}$ would decide $A_{\mathsf{TM}}$ by composing with $f$, as in @thm-halt-tm-undecidable.

:::

::: {#exm-halt-to-acceptance .example name="Halting reduces to acceptance as well" level="medium"}

*Problem:* Show $HALT_{\mathsf{TM}}\le_{\mathrm m}A_{\mathsf{TM}}$, so the two problems are mapping equivalent.

*Solution:*

1. Given $\langle M,w\rangle$ let $M''$ be the machine "on input $x$, run $M$ on $x$; if $M$ accepts or rejects, accept". Let $f(\langle M,w\rangle)=\langle M'',w\rangle$.

2. $f$ is computable: it modifies the description of $M$ by redirecting $q_{\text{rej}}$ to the accepting state.

3. If $M$ halts on $w$, then $M''$ accepts $w$, so $\langle M'',w\rangle\in A_{\mathsf{TM}}$.

4. If $M$ loops on $w$, so does $M''$ and $\langle M'',w\rangle\notin A_{\mathsf{TM}}$.

5. Hence $w\in HALT_{\mathsf{TM}}\iff f(w)\in A_{\mathsf{TM}}$. Together with @exm-reductions, $A_{\mathsf{TM}}\le_{\mathrm m}HALT_{\mathsf{TM}}\le_{\mathrm m}A_{\mathsf{TM}}$.

:::

::: {#exm-etm-to-eqtm .example name="From emptiness to equivalence" level="easy"}

*Problem:* Show that $EQ_{\mathsf{TM}}$ is undecidable by a mapping reduction from $E_{\mathsf{TM}}$ to it, and test the reduction on two machines.

*Solution:*

1. Let $T_\emptyset$ be a fixed machine that rejects every input, so $L(T_\emptyset)=\emptyset$. Define $f(\langle M\rangle)=\langle M,T_\emptyset\rangle$.

2. $f$ is computable: it appends a fixed string to its input.

3. $L(M)=\emptyset\iff L(M)=L(T_\emptyset)\iff\langle M,T_\emptyset\rangle\in EQ_{\mathsf{TM}}$, so $E_{\mathsf{TM}}\le_{\mathrm m}EQ_{\mathsf{TM}}$.

4. Test: if $M$ loops on every input, then $L(M)=\emptyset=L(T_\emptyset)$ and the pair is in $EQ_{\mathsf{TM}}$. If $M$ accepts exactly the string $01$, then $01\in L(M)\setminus L(T_\emptyset)$ and the pair is not in $EQ_{\mathsf{TM}}$.

5. By @prp-mapping-reduction-properties and the undecidability of $E_{\mathsf{TM}}$ (@thm-etm-undecidable), $EQ_{\mathsf{TM}}$ is undecidable. This is a weaker statement than @thm-eqtm-neither, which also shows it is not recognizable.

:::
