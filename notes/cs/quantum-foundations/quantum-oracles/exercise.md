::: {.problem #prob-dewolfqc-2-q9 origin="external" source="dewolfqc-2-q9"}
(a) Give a circuit that maps $|0^n,b\rangle\mapsto|0^n,1-b\rangle$ for $b\in\{0,1\}$, and that maps $|i,b\rangle\mapsto|i,b\rangle$ whenever $i\in\{0,1\}^n\setminus\{0^n\}$. You are allowed to use every type of elementary gate mentioned in the lecture notes (incl. Toffoli gates), as well as auxiliary qubits that are initially $|0\rangle$ and that should be put back to $|0\rangle$ at the end of the computation.

(b) Suppose we can make queries of the type $|i,b\rangle\mapsto|i,b\oplus x_i\rangle$ to input $x\in\{0,1\}^N$, with $N=2^n$. Let $x'$ be the input $x$ with its first bit flipped (e.g., if $x=0110$ then $x'=1110$). Give a circuit that implements a query to $x'$.  Your circuit may use one query to $x$.

(c) Give a circuit that implements a query to an input $x''$ that is obtained from $x$ (analogously to (b)) by setting its first bit to 0.  Your circuit may use one query to $x$.
:::

::: {.problem #prob-dewolfqc-2-q10 origin="external" source="dewolfqc-2-q10"}
In @sec-cs-quantum-foundations-quantum-oracles we showed that a standard query, which maps $|i,b\rangle\mapsto|i,b\oplus x_i\rangle$ (where $i\in\{0,\ldots,N-1\}$ and $b\in\{0,1\}$), can be used to implement a phase-query to $x$, i.e., one of the type $|i\rangle\mapsto(-1)^{x_i}|i\rangle$ (this is an *uncontrolled* phase-query).

(a) Show that a standard query can be implemented using one *controlled* phase-query to $x$ (which maps $|c,i\rangle\mapsto(-1)^{cx_i}|c,i\rangle$, so the phase is added only if the control bit is $c=1$), and possibly some auxiliary qubits and other gates.

(b) Can you also implement a standard query using one or more *un*controlled phase-queries to $x$, and possibly some auxiliary qubits and other gates?
If yes, show how.  If no, prove why not.
:::

::: {.problem #prob-dewolfqc-2-q11 origin="external" source="dewolfqc-2-q11"}
Suppose we have a 2-bit input $x=x_0x_1$ and a phase-query that maps
$$
O_{x,\pm}:|b\rangle\mapsto (-1)^{x_b}|b\rangle\text{  for }b\in\{0,1\}.
$$

(a) Suppose we run the 1-qubit circuit $HO_{x,\pm}H$ on initial state $|0\rangle$ and then measure (in the computational basis). What is the probability distribution on the output bit, as a function of $x$?

(b) Now suppose the query leaves some workspace in a second qubit, which is initially $|0\rangle$:
$$
O'_{x,\pm}:|b,0\rangle\mapsto (-1)^{x_b}|b,b\rangle\text{  for }b\in\{0,1\}.
$$
Suppose we just ignore the workspace and run the algorithm of (a) on the first qubit with $O'_{x,\pm}$ instead of $O_{x,\pm}$ (and $H\otimes I$ instead of $H$, and initial state $|00\rangle$).
What is now the probability distribution on the output bit (i.e., if we measure the first of the two bits)?\
*Comment:* This exercise illustrates why it's important to “clean up” (i.e., set back to $|0\rangle$) workspace qubits of some subroutine before running it on a superposition of inputs: the unintended entanglement between the address and workspace registers can thwart the intended interference effects.
:::
