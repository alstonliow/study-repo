::: {.problem #prob-dewolfqc-1-q14 origin="external" source="dewolfqc-1-q14"}
Suppose Alice and Bob are not entangled.  If Alice sends a qubit to Bob, then this can give Bob at most one bit of information about Alice. (Footnote: This is actually a deep statement, a special case of *Holevo's theorem*. More about this may be found in a later chapter of the lecture notes.)  However, if they share an EPR-pair,  $|\psi\rangle=\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$, then they can transmit *two* classical bits by sending one qubit over the channel; this is called *superdense coding*. This exercise will show how this works.

(a) They start with a shared EPR-pair, $\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$.
Alice has classical bits $a$ and $b$.  Suppose she does an $X$-gate on her half of the EPR-pair if $a=1$, followed by a $Z$-gate if $b=1$ (she does both if $ab=11$, and neither if $ab=00$).
Write the resulting 2-qubit state for the four different cases that $ab$ could take.

(b) Suppose Alice sends her half of the state to Bob, who now has two qubits.
Show that Bob can determine both $a$ and $b$ from his state, using Hadamard and CNOT gates, followed by a measurement in the computational basis. After his final measurement, Bob's first qubit should be $|a\rangle$ and his second qubit should be $|b\rangle$.
:::

::: {.problem #prob-dewolfqc-1-q15 origin="external" source="dewolfqc-1-q15"}
Alice and Bob share an EPR-pair, $|\psi\rangle=\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$.

(a) Let $C$ be a $2\times 2$ matrix. Show that $\mathrm{Tr}((C\otimes I)|\psi\rangle\langle \psi|)=\frac{1}{2}\mathrm{Tr}(C)$.

(b) Alice could apply one of the 4 Pauli matrices ($I,X,Y,Z$) to her qubit. Use part (a) to show that the 4 resulting 2-qubit states form an orthonormal set.

(c) Suppose Alice applies one of the 4 Pauli matrices to her qubit and then sends that qubit to Bob. Give the 4 projectors of a 4-outcome projective measurement that Bob could do on his 2 qubits to find out which Pauli matrix Alice actually applied.
:::

::: {.problem #prob-dewolfqc-1-q16 origin="external" source="dewolfqc-1-q16"}
Let $\theta\in[0,2\pi)$, $U_\theta=\left(
\begin{array}{rr}
\cos\theta & -\sin\theta\\
\sin\theta & \cos\theta
\end{array}
\right)$, $|\phi\rangle=U_\theta|0\rangle$ and $|\phi^\perp\rangle=U_\theta|1\rangle$.

(a) Show that $ZX|\phi^\perp\rangle=|\phi\rangle$.

(b) Show that an EPR-pair, $\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$, can also be written as $\frac{1}{\sqrt{2}}(|\phi\rangle|\phi\rangle+|\phi^\perp\rangle|\phi^\perp\rangle)$.

(c) Suppose Alice and Bob start with an EPR-pair. Alice applies $U_\theta^{-1}$ to her qubit and then measures it in the computational basis. What pure state does Bob have if her outcome was 0, and what pure state does he have if her outcome was 1?

(d) Suppose Alice knows the number $\theta$ but Bob does not. Give a protocol that uses one EPR-pair and 1 classical bit of communication where Bob ends up with the qubit $|\phi\rangle$ (in contrast to general teleportation of an unknown qubit, which uses 1 EPR-pair and *2* bits of communication).
:::
