::: {.problem #prob-dewolfqc-16-q2 origin="external" source="dewolfqc-16-q2"}
(a) Show that if $|\phi\rangle$ and $|\psi\rangle$ are non-orthogonal states (i.e., $\langle \phi|\psi\rangle\neq 0$),
then there is no two-outcome projective measurement that perfectly distinguishes these two states,
in the sense that applying the measurement on $|\phi\rangle$ always gives a different outcome from applying the same measurement to $|\psi\rangle$.

(b) Prove that quantum protocols with one message (from Alice to Bob), need to send at least $n$ qubits to solve the equality problem (on $n$-bit inputs)
with success probability 1 on every input.
Assume for simplicity that Bob does a projective measurement rather than a general POVM.

(c) Prove that quantum protocols with one message (from Alice to Bob), need to send at least $\log n$ qubits to solve the distributed Deutsch-Jozsa problem
with success probability 1 on every input.
Again assume for simplicity that Bob does a projective measurement rather than a general POVM.
:::

::: {.problem #prob-dewolfqc-16-q3 origin="external" source="dewolfqc-16-q3"}
Consider *one-round* quantum communication complexity.
Alice gets input $x\in\{0,1\}^n$, Bob gets input $y\in\{0,1\}^n$, and they want
to compute some Boolean function $f(x,y)$ of their inputs.
Assume that all rows of the communication matrix are different,
i.e., for all $x$ and $x'$ there is a $y$ such that $f(x,y)\neq f(x',y)$.
They are allowed only one round of communication:
Alice sends a quantum message to Bob and Bob must then
be able to give the right answer with probability 1.
Prove that Alice needs to send $n$ qubits to Bob for this.
You may assume that Alice's messages are pure states (this is without loss of generality).
:::

::: {.problem #prob-dewolfqc-16-q10 origin="external" source="dewolfqc-16-q10"}
The inner product problem in communication complexity is the function $f:\{0,1\}^n\times\{0,1\}^n\rightarrow\{0,1\}$ defined by $f(x,y)=\sum_{i=1}^n x_iy_i$ mod 2.  Suppose there exists a quantum protocol $P$ for Alice and Bob that uses $q$ qubits of communication (possibly using multiple messages between Alice and Bob) and computes the inner product function with success probability 1 (on every possible inputs $x,y$). The protocol does not assume any shared entangled state at the start.

(a) Give a quantum protocol that uses $2q$ qubits of communication and implements the $2n$-qubit map $|x\rangle_A|y\rangle_B\mapsto(-1)^{x\cdot y}|x\rangle_A|y\rangle_B$ (possibly with some auxiliary qubits for each of Alice and Bob; these should start and end in state $|0\rangle$).

(b) Give a protocol where Alice transmits $x$ to Bob using $2q$ qubits of communication.

(c) Derive a lower bound on $q$ from (b) and Holevo's theorem (@thm-holevo; be specific about which part of the theorem you invoke).
:::
