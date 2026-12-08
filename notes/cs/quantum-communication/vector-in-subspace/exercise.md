::: {.problem #prob-dewolfqc-16-q11 origin="external" source="dewolfqc-16-q11"}
Consider the following problem in communication complexity.  Alice's input has two parts: a unit vector $v\in\mathbb{R}^m$ and two orthogonal projectors $P_0$ and $P_1$.  Bob's input is an $m\times m$ unitary $U$. They are promised that the vector $Uv$ either lies in the subspace corresponding to $P_0$ (i.e., $P_0 Uv=Uv$) or in the subspace corresponding to $P_1$ (i.e., $P_1 Uv=Uv$), and the problem for Alice and Bob is to find out which of these two cases holds.

(a) Give a quantum protocol that uses two messages of $O(\log m)$ qubits (one message from Alice to Bob and one from Bob to Alice) to solve this problem with success probability 1.

(b) Show that there exists a constant $c>0$ such that classical protocols need to send $\Omega(m^{c})$ bits of communication to solve this problem with error probability $\leq 1/3$, even when they are allowed to send many messages.
:::

::: {.problem #prob-dewolfqc-16-q12 origin="external" source="dewolfqc-16-q12"}
Consider the following communication complexity problem, called the ``Hidden Matching Problem.''

Alice's input is some $x\in\{0,1\}^n$. Bob's input is a matching $M$, i.e., a partition of $\{1,\ldots,n\}$ into $n/2$ disjoint unordered pairs (assume $n$ is a power of 2 for simplicity).
Their goal is that Bob outputs a pair $\{i,j\}\in M$ together with the parity $x_i\oplus x_j$ of the two bits indexed by that pair. It doesn't matter which pair $\{i,j\}\in M$ Bob outputs, as long as the additional bit of output equals the parity of the two indexed bits of $x$. Show that they can solve this problem with success probability 1 using only a message of $\log n$ qubits from Alice to Bob (and no communication from Bob to Alice).\
*Comment: One can show that classical one-way protocols need $\Omega(\sqrt{n})$ bits of communication to solve this problem with small error probability.*
:::
