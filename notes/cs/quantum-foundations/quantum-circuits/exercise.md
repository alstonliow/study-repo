::: {.problem #prob-dewolfqc-2-q1 origin="external" source="dewolfqc-2-q1"}
Is the controlled-NOT operation $C$ Hermitian?
Determine $C^{-1}$.
:::

::: {.problem #prob-dewolfqc-2-q2 origin="external" source="dewolfqc-2-q2"}
Construct a CNOT from two Hadamard gates and one controlled-$Z$ (the controlled-$Z$ gate maps $|11\rangle\mapsto -|11\rangle$ and acts like the identity on the other basis states).
:::

::: {.problem #prob-dewolfqc-2-q3 origin="external" source="dewolfqc-2-q3"}
A SWAP-gate interchanges two qubits: it maps basis state $|a,b\rangle$ to $|b,a\rangle$. Implement a SWAP-gate using a few CNOTs (when using a CNOT, you're allowed to use either of the 2 bits as the control, but be explicit about this).
:::

::: {.problem #prob-dewolfqc-2-q6 origin="external" source="dewolfqc-2-q6"}
Let $U$ be a 1-qubit unitary of determinant 1 that we would like to implement in a controlled way, i.e., we want to implement a map $|c\rangle|b\rangle\mapsto |c\rangle U^c|b\rangle$ for all $c,b\in\{0,1\}$ (here $U^0=I$ and $U^1=U$).  One can show there exist 1-qubit unitaries $A$, $B$, and $C$, such that $ABC=I$ and $AXBXC=U$ ($X$ is the NOT-gate); you may assume this without proof. Give a circuit that acts on two qubits and implements a controlled-$U$ gate, using CNOTs and (uncontrolled) $A$, $B$, and $C$ gates.
:::

::: {.problem #prob-dewolfqc-2-q7 origin="external" source="dewolfqc-2-q7"}
Let $C$ be a given quantum circuit consisting of $T$ many gates, which may be CNOTs and single-qubit gates. Show that we can implement $C$ in a controlled way using $O(T)$ Toffoli gates, CNOTs and arbitrary single-qubit gates, and no auxiliary qubits other than the controlling qubit.
:::

::: {.problem #prob-dewolfqc-2-q8 origin="external" source="dewolfqc-2-q8"}
It is possible to avoid doing any intermediate measurements in a quantum circuit, using one auxiliary qubit for each 1-qubit measurement that needs to be delayed until the end of the computation. Show how.
:::
