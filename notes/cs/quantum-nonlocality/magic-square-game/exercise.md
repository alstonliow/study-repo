::: {.problem #prob-dewolfqc-17-q5 origin="external" source="dewolfqc-17-q5"}
``Mermin's game'' (a.k.a.\ the GHZ game) is the following.
Consider three space-like separated players: Alice, Bob, and Charlie.
Alice receives input bit $x$, Bob receives input bit $y$, and Charlie receives input bit $z$.
The input satisfies the promise that $x\oplus y\oplus z=0$.
The goal of the players is to output bits $a,b,c$, respectively, such that $a\oplus b\oplus c=\text{OR}(x,y,z)$.
In other words, the outputs should sum to 0 (mod 2) if $x=y=z=0$, and should sum to 1 (mod 2) if $x+y+z=2$.

(a) Show that every classical deterministic strategy will fail on at least one of the 4 allowed inputs.

(b) Show that every classical randomized strategy has success probability at most 3/4 under the uniform distribution on the four allowed inputs $xyz$.

(c) Suppose the players share the following entangled 3-qubit state:
$$
\frac{1}{2}(|000\rangle-|011\rangle-|101\rangle-|110\rangle).
$$
Suppose each player does the following: if his/her input bit is 1, apply $H$ to his/her qubit, otherwise do nothing.
Describe the resulting 3-qubit superposition.

(d) Using (c), give a quantum strategy that wins the above game with probability 1 on every input that satisfies the promise.
:::

::: {.problem #prob-dewolfqc-17-q6 origin="external" source="dewolfqc-17-q6"}
Suppose Alice, Bob, and Charlie share the 3-qubit ``GHZ-state'' $\frac{1}{\sqrt{2}}(|000\rangle+|111\rangle)$, each of them holding one qubit.

(a) What is the local density matrix of Charlie's qubit (viewing the 2 qubits of Alice and Bob as one party)?

(b) What is the local density matrix of the 2-qubit state held by Alice and Bob?

(c) Give a protocol where Charlie measures his qubit in some way, communicates the outcome (one classical bit) to Bob, who then applies a local operation so that Alice and Bob end up with an EPR-pair $\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$.

**Hint: Let Charlie start with a Hadamard gate.**

(d) Suppose Alice, Bob, and Charlie each have one qubit. One pair of them will need an EPR-pair in the future, but we don't know which pair. We cannot create EPR-pairs for each of the three pairs, as that would require Alice, Bob, and Charlie to hold *two* qubits each. Show that we can let them share a 3-qubit state (with one qubit each) so that later we can create an EPR-pair using only classical communication.
:::
