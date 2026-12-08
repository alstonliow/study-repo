::: {.problem #prob-dewolfqc-18-q2 origin="external" source="dewolfqc-18-q2"}
(a) What is the Schmidt rank of the state $\frac{1}{2}(|00\rangle+|01\rangle+|10\rangle+|11\rangle)$?

(b) Suppose Alice and Bob share $k$ EPR-pairs.  What is the Schmidt rank of their joint state?

(c) Prove that a pure state $|\phi\rangle$ is entangled if, and only if, its Schmidt rank is greater than 1.
:::

::: {.problem #prob-dewolfqc-18-q3 origin="external" source="dewolfqc-18-q3"}
Give the Schmidt decomposition of the state $\frac{1}{2}(|0\rangle_A|0\rangle_B+|0\rangle_A|1\rangle_B+|1\rangle_A|1\rangle_B+|1\rangle_A|2\rangle_B)$. Here Alice's space has dimension 2, and Bob's space has dimension 3. It suffices if you write down your Schmidt decomposition, being explicit about the values of the $\lambda_i$'s and what are the states $|a_i\rangle$ and $|b_i\rangle$. You can add your calculation (involving local density matrices etc.) as a justification, but you don't have to.
:::

::: {.problem #prob-dewolfqc-18-q4 origin="external" source="dewolfqc-18-q4"}
Consider a density matrix $\rho$ on Alice's Hilbert space. A bipartite pure state $|\psi\rangle_{AB}$ is called a *purification* of $\rho$, if $\rho=\mathrm{Tr}_B(|\psi\rangle\langle \psi|)$. The $B$-register in $|\psi\rangle_{AB}$ is called the *purifying register*.

(a) Show that an EPR-pair is a purification of the 1-qubit mixed state $\rho=I/2$.

(b) Show that if $\rho$ is a density matrix of rank $r$, then there exists a purification of $\rho$ where the purifying register has at most $\lceil \log r\rceil$ qubits.

(c) Show that if $|\psi\rangle_{AB}$ and $|\psi'\rangle_{AB}$ are purifications of the same $\rho$, then there exists a unitary $U$ on Bob's space such that $|\psi'\rangle_{AB}=(I\otimes U)|\psi\rangle_{AB}$.
:::

::: {.problem #prob-dewolfqc-18-q9 origin="external" source="dewolfqc-18-q9"}
(a) Consider a bipartite pure state shared between Alice and Bob, where Alice and Bob's local spaces have dimension $d$ each:
    $$
    \sum_{i,j\in\{1,\ldots,d\}}\alpha_{ij}|i\rangle_A|j\rangle_B.
    $$
    The state is given to you classically, as a list of $d^2$ amplitudes, each described by $O(d)$ bits. Give a classical polynomial-time algorithm to find the Schmidt coefficients and to find Alice and Bob's basis for a Schmidt decomposition.

(b) Give a classical polynomial-time algorithm that decides whether a given bipartite pure state (given as in (a)) is entangled or not.\
*Comment: If the given state were mixed instead of pure, this decision problem is known to be NP-hard and hence probably not polynomial-time solvable.*
:::
