::: {.problem #prob-dewolfqc-19-q7 origin="external" source="dewolfqc-19-q7"}
Let $\sigma$ and $\rho$ be $k$-qubit mixed states, $\varepsilon>0$ small, $t\geq 0$, and $U=e^{i\rho}$ be a unitary. Our goal in this exercise is to apply $U^t$ to $\sigma$ at the expense of using some copies of the state $\rho$. The final state should have error $\leq\varepsilon$ in trace norm compared to the intended state $U^t\sigma U^{-t}$.

(a) Let $V$ be the 2-qubit SWAP-gate (which maps $|a\rangle|b\rangle\to|b\rangle|a\rangle$ for all $a,b\in\{0,1\}$). Show that $V^{-2\eta/\pi}=e^{-i\eta}e^{iV\eta}$ for all $\eta\geq 0$.

(b) Let $W$ be the $2k$-qubit unitary that swaps the first $k$ qubits with the last $k$ qubits, i.e., it maps $|a\rangle|b\rangle\to|b\rangle|a\rangle$ for all $a,b\in\{0,1\}^k$. Note that this is just the tensor product of $k$ SWAP-gates on disjoint pairs of qubits. Show that for all $\eta\geq 0$, $e^{iW\eta}$ can be implemented with $k$ 2-qubit gates.

(c) Show that for small $\eta\geq 0$, $U^\eta\sigma U^{-\eta}=\sigma+i\eta(\rho\sigma-\sigma\rho)+E$, where $\lVert E\rVert_1=O(\eta^2)$.

(d) Let $W$ be the $2k$-qubit unitary that swaps the first $k$ qubits with the last $k$ qubits, i.e., it maps $|a\rangle|b\rangle\to|b\rangle|a\rangle$ for all $a,b\in\{0,1\}^k$. Let $\sigma'$ be the $k$-qubit local state of the first register after applying the unitary $e^{iW\eta}$ to the $2k$-qubit state $\sigma\otimes\rho$.  Show that $\sigma'=\sigma+i\eta(\rho\sigma-\sigma\rho)+E'$, where $\lVert E'\rVert_1=O(\eta^2)$.

(e) Show that $\lVert \sigma'-U^\eta\sigma U^{-\eta}\rVert_1=O(\eta^2)$.

(f) Show you can implement $U^t$ on $\sigma$ with error $\varepsilon$ in trace norm, using $O(t^2/\varepsilon)$ copies of $\rho$.

*Comment: $O(kt^2/\varepsilon)$ elementary gates suffice to implement this, but you don't have to show that.*
:::

::: {.problem #prob-dewolfqc-19-q8 origin="external" source="dewolfqc-19-q8"}
Suppose $|\phi\rangle$ and $|\psi\rangle$ are unknown $n$-qubit pure states. 

(a) Show how a quantum computer can estimate the overlap $|\langle \phi|\psi\rangle|$ (in absolute value) up to additive error 1/100 using $O(1)$ given copies of $|\phi\rangle$ and $|\psi\rangle$, and $O(n)$ elementary gates.

(b) Assume the inner product $\langle \phi|\psi\rangle$ is a real number. Show that $\lVert |\phi\rangle-|\psi\rangle\rVert^2=2-2\langle \phi|\psi\rangle$.

(c) Assume $\langle \phi|\psi\rangle$ is real and positive. Show how a quantum computer can estimate the distance $\lVert |\phi\rangle-|\psi\rangle\rVert$ up to additive error 1/100 using $O(1)$ copies of $|\phi\rangle$ and $|\psi\rangle$, and $O(n)$ gates.

(d) Can a quantum computer detect the difference between the two cases $|\psi\rangle=|\phi\rangle$ and $|\psi\rangle=-|\phi\rangle$, given arbitrarily many copies of these two states? Explain your answer.
:::
