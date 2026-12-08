::: {.problem #prob-dewolfqc-21-q2 origin="external" source="dewolfqc-21-q2"}
(a) Write the 1-qubit Hadamard transform $H$ as a linear combination of the four Pauli matrices.

(b) Suppose an $H$-error happens on the first qubit of $\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle$ using the 9-qubit code.
Give the various steps in the error-correction procedure that corrects this error.
:::

::: {.problem #prob-dewolfqc-21-q3 origin="external" source="dewolfqc-21-q3"}
Give a quantum circuit for the encoding of Shor's 9-qubit code, i.e., a circuit that maps
$|00^8\rangle\mapsto|\overline{0}\rangle$ and
$|10^8\rangle\mapsto|\overline{1}\rangle$.
Explain why the circuit works.
:::

::: {.problem #prob-dewolfqc-21-q4 origin="external" source="dewolfqc-21-q4"}
Shor's 9-qubit code allows to *correct* a bit flip and/or 
a phase flip on one of its 9 qubits.  Below we give a 4-qubit code
which allows to *detect* a bitflip and/or a phaseflip.
By this we mean that after the detection procedure we either have the 
original uncorrupted state back, or we know that an error occurred 
(though we do not know which one). The logical 0 and 1 are encoded as:

$|\overline{0}\rangle= \frac{1}{2}(|00\rangle+|11\rangle)\otimes(|00\rangle+|11\rangle)$\
$|\overline{1}\rangle= \frac{1}{2}(|00\rangle-|11\rangle)\otimes(|00\rangle-|11\rangle)$

(a) Give a procedure (either as a circuit or as sufficiently-detailed pseudo-code) that detects a bitflip error on one of the 4 qubits of $\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle$.

(b) Give a procedure (either as a circuit or as sufficiently-detailed pseudo-code) that detects a phaseflip error on one of the 4 qubits of $\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle$.

(c) Does that mean that we can now detect *any* unitary 1-qubit error on one of the 4 qubits? Explain your answer.
:::

::: {.problem #prob-dewolfqc-21-q6 origin="external" source="dewolfqc-21-q6"}
Show that there cannot be a quantum code that encodes one logical qubit into $2k$ physical qubits while being able to correct errors on up to $k$ of the physical qubits.
:::

::: {.problem #prob-dewolfqc-21-q8 origin="external" source="dewolfqc-21-q8"}
Consider a quantum-error correcting code that encodes $k$ qubits (and $n-k$ $|0\rangle$s) into an $n$-qubit codeword state, via the unitary encoding map
$$
U:|x,0^{n-k}\rangle\mapsto |C(x)\rangle, \text{ where }x\in\{0,1\}^k\text{, and $|C(x)\rangle$ need not be a basis state.}
$$
A ``weight-$w$ Pauli error'' is the tensor product of $n$ Pauli matrices, of which at most $w$ are not identity (e.g., something like $X\otimes I \otimes Z\otimes I\otimes I$ if $w=2$ and $n=5$). Suppose that there is a unitary map $S$ on $3n$ qubits that can identify every weight-$w$ Pauli error $E$ on a codeword, by writing the name of $E$ (the ``error syndrome,'' which we can think of as a $2n$-bit string $"E"$, for example writing $00$ for $I$, $10$ for $X$, $01$ for $Z$, $11$ for $Y$) in a second register that's initially $0^{2n}$. In other words, for every $x\in\{0,1\}^k$ and weight-$w$ Pauli error $E$, this $S$ maps
$$
S:(E|C(x)\rangle)|0^{2n}\rangle\mapsto (E|C(x)\rangle)|"E"\rangle.
$$

(a) Show that if $x$ and $y$ are $k$-bit strings, and $E$ and $F$ are weight-$w$ Pauli errors, then the $n$-qubit states $E|C(x)\rangle$ and $F|C(y)\rangle$ are orthogonal unless both $x=y$ and $E=F$.

(b) Prove the inequality $\displaystyle
  2^k\sum_{i=0}^w \binom{n}{i} 3^i\leq 2^n$.\
*Comment: This inequality implies a lower bound on the required number of qubits $n$, in terms of the number of encoded qubits $k$ and the weight $w$ of errors that you can correct, but you don't need to derive that consequence.*
:::
