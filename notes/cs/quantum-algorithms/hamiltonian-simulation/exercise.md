::: {.problem #prob-dewolfqc-9-q2 origin="external" source="dewolfqc-9-q2"}
Suppose we want to implement a certain unitary $U$, and we can do that by switching on a Hamiltonian $H$ for some time $t$: $U=e^{-iHt}$. Now suppose $H'$ is another Hamiltonian, with 100 times as much energy as $H$: $H'=100H$.
Show that using $H'$ we can implement $U$ a 100 times faster than with $H$.

*Comment: This exercise is about time in the physical sense of the word, not about ``time complexity'' in the sense of circuit size. It shows why some kind of normalization of $H$ is needed if we want to talk about the time it takes to implement something. We can always ``speed up'' a computation by a factor $k$ if we can multiply our Hamiltonian with a factor $k$ (which is like injecting $k$ times as much energy).*
:::

::: {.problem #prob-dewolfqc-9-q12 origin="external" source="dewolfqc-9-q12"}
(a) Give a quantum circuit on $n+1$ qubits that uses $O(n)$ gates, no auxiliary qubits, and computes the parity of the first $n$ bits, in the sense that it maps
$$
|x\rangle |0\rangle \mapsto|x\rangle |\sum_{i=1}^nx_i\text{ mod 2}\rangle \text{ for all }x\in\{0,1\}^n.
$$

(b) Let $P = Z \otimes Z\otimes \cdots\otimes Z$ be an $n$-qubit Hamiltonian, where $Z$ is the usual phase-flip Pauli matrix. What is the result of applying matrix $P$ to an $n$-qubit basis state $|x\rangle $?

(c) Fix some positive real number $t$.
Let $U=e^{iPt}$ be the $n$-qubit unitary induced by applying the above Hamiltonian for time $t$ (via the Schrödinger equation, dropping the minus sign in the exponent like in Section @sec-cs-quantum-algorithms-hamiltonian-simulation).  
What is the result of applying $U$ to an $n$-qubit basis state $|x\rangle $?

(d) Give a quantum circuit with $O(n)$ gates that implements $U$ exactly using one auxiliary qubit that starts and ends in $|0\rangle $.
You may use arbitrary single-qubit gates, which may be controlled by another qubit.

(e) Now suppose $P$ is a product of $n$ arbitrary Pauli matrices, not necessarily all-$Z$. Show how to implement $U=e^{iPt}$.
:::

::: {.problem #prob-dewolfqc-9-q13 origin="external" source="dewolfqc-9-q13"}
Suppose you have a classical description of an  $n$-qubit Hamiltonian $H$ that is the sum of $m=n^2$ 2-local terms. Assume the eigenvalues of the Hermitian matrix $H$ lie in $[0,1)$, and can all be written exactly with $2\log n$ bits of precision. You would like to exactly determine the smallest eigenvalue $\lambda_{\min}$ of $H$, corresponding to unknown $n$-qubit eigenstate $|\psi_{\min}\rangle $. You're given (as a quantum state) an $n$-qubit state $|\psi\rangle $ that has a significant overlap with $|\psi_{\min}\rangle $: $|\inp{\psi}{\psi_{\min}}|^2\geq 0.7$.
Give a polynomial-size quantum circuit that, with probability $\geq 2/3$, outputs $\lambda_{\min}$ exactly.

*NB: You don't need to write down the circuit to the last detail; a clear description of the different parts of the circuit (possibly with some reference to details in the lecture notes) suffices.*
:::
