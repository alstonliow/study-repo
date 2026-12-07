::: {.problem #prob-dewolfqc-14-q1 origin="external" source="dewolfqc-14-q1"}
Give a satisfying assignment for the 3-SAT instance of Eq. @exm-3sat-instance.
:::

::: {.problem #prob-dewolfqc-14-q2 origin="external" source="dewolfqc-14-q2"}
Show that 1-local Hamiltonian is in $\mathbf{P}$.
:::

::: {.problem #prob-dewolfqc-14-q3 origin="external" source="dewolfqc-14-q3"}
Suppose you had an efficient quantum algorithm for the $k$-local Hamiltonian problem for every $a,b$ that satisfy $b-a\geq 1/n$. Give an efficient quantum algorithm that approximates $\lambda_{\min}$ to within additive error $\pm 2/n$.
:::

::: {.problem #prob-dewolfqc-14-q4 origin="external" source="dewolfqc-14-q4"}
Show that $k$-local Hamiltonian is in $\mathbf{QMA}$ in two different ways, by providing details for the following two sketches:

(a) Choose a $j\in[m]$ uniformly at random and measure the observable $H_j$ on the witness state. Repeat this a few times (using new witness states each time) to approximate the expected value.

(b) Apply phase estimation (Section @sec-cs-quantum-algorithms-phase-estimation) to the unitary $U=e^{iH/m}$ with the given witness state; $U$ can be implemented using Hamiltonian simulation (Chapter @sec-cs-quantum-algorithms-hamiltonian-simulation).
:::
