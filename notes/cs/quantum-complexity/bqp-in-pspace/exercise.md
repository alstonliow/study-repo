::: {.problem #prob-dewolfqc-13-q2 origin="external" source="dewolfqc-13-q2"}
(a) Let $U$ be an $S$-qubit unitary which applies a Hadamard gate to the $k$-th qubit, and identity gates to the other $S-1$ qubits.
Let $i,j\in\{0,1\}^S$. Show an efficient way (i.e., using time polynomial in $S$) to classically calculate the matrix-entry $U_{i,j}=\langle i|U|j\rangle $ (note: even though $U$ is a tensor product
of $2\times 2$ matrices, it's still a $2^S\times 2^S$ matrix, so calculating $U$ completely isn't efficient).

(b) Let $U$ be an $S$-qubit unitary which applies a CNOT gate to the $k$-th and $\ell$-th qubits, and identity gates to the other $S-2$ qubits.
Let $i,j\in\{0,1\}^S$. Show an efficient way to classically calculate the matrix-entry $U_{i,j}=\langle i|U|j\rangle $.
Here $k$ and $\ell$ need not be adjacent, but to simplify your notation you may assume that they are adjacent.
:::

::: {.problem #prob-dewolfqc-13-q4 origin="external" source="dewolfqc-13-q4"}
Consider a circuit $C$ with $T=\mathrm{poly}(n)$ elementary gates (only Hadamards and Toffolis) acting on $S=\mathrm{poly}(n)$ qubits.
Suppose this circuit computes $f:\{0,1\}^n\rightarrow\{0,1\}$ with bounded error probability: for every $x\in\{0,1\}^n$,
when we start with basis state $|x,0^{S-n}\rangle $, run the circuit and measure the first qubit, then the result equals $f(x)$ with probability at least $2/3$.

(a) Consider the following quantum algorithm:
start with basis state $|x,0^{S-n}\rangle $, run the above circuit $C$ without the final measurement, apply a $Z$ gate to the first qubit, and reverse the circuit $C$.
Denote the resulting final state by $|\psi_x\rangle $.
Show that if $f(x)=0$ then the amplitude of basis state $|x,0^{S-n}\rangle $ in $|\psi_x\rangle $ is in the interval $[1/3,1]$, while if $f(x)=1$ then the amplitude
of $|x,0^{S-n}\rangle $ in $|\psi_x\rangle $ is in $[-1,-1/3]$.

(b) $\mathbf{PP}$ is the class of computational decision problems that can be solved by classical randomized polynomial-time computers with success probability $>1/2$
(however, the success probability could be exponentially close to 1/2, i.e., $\mathbf{PP}$ is $\mathbf{BPP}$ without the `B' for bounded-error).
Show that $\mathbf{BQP}\subseteq\mathbf{PP}$.
:::
