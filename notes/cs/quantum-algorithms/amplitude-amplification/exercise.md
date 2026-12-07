::: {.problem #prob-dewolfqc-7-q7 origin="external" source="dewolfqc-7-q7"}
Here we will *approximately count* the number of 1s in a string $x\in\{0,1\}^N$. Let $t=|x|$ denote that (unknown) number.

(a) Given an integer $m\in\{1,\ldots,N\}$, describe a quantum algorithm that makes $O(\sqrt{N/m})$ queries to $x$ and decides between the cases $t\leq m/2$ and $t\in[m,2m]$ with probability at least $2/3$. That is, the algorithm has to output 0 with probability $\geq 2/3$ whenever $t\leq m/2$, has to output 1 with probability $\geq 2/3$ whenever $t\in[m,2m]$, and can output whatever it wants for other values of $t$.

(b) Give a quantum algorithm that uses $O(\sqrt{N}\log\log N)$ queries to $x$ and that outputs an integer $m$ such that, with probability $\geq 2/3$, the unknown $t$ lies between $m/2$ and $2m$.
:::

::: {.problem #prob-dewolfqc-7-q8 origin="external" source="dewolfqc-7-q8"}
Suppose we have a quantum circuit $A$ acting on $m$ qubits, such that
$$
A|0^m\rangle=\sqrt{a}|\phi_1\rangle|1\rangle+\sqrt{1-a}|\phi_0\rangle|0\rangle,
$$
where $|\phi_1\rangle$ and 
$|\phi_0\rangle$ are arbitrary normalized $(m-1)$-qubit states, and $a\in[0,1/4]$ is an unknown number. Our goal is to estimate $a$ (this is known as *amplitude estimation*).
Let $\cal S$ be the 2-dimensional subspace spanned by $|\phi_1\rangle|1\rangle$ and 
$|\phi_0\rangle|0\rangle$.

(a) Show that in $\cal S$, the unitary $I\otimes Z$ (where $I$ is the identity on $m-1$ qubits and $Z$ is the phase-flip gate) is a reflection through $|\phi_0\rangle|0\rangle$.

(b) Let $R_0=2|0^m\rangle\langle 0^m|-I$ be a reflection through $|0^m\rangle$. Show that in $\cal S$, the unitary $AR_0A^{-1}$ is a reflection through $A|0^m\rangle$.

(c) Show that 
 in $\cal S$, the unitary $U=AR_0A^{-1}\cdot (I\otimes Z)$ is a rotation over angle $2\theta$, where $\theta=\arcsin\sqrt{a}$.

(d) Given some $\varepsilon\in(0,1/2)$, show how you can use phase estimation (@sec-cs-quantum-algorithms-phase-estimation) with $O(1/\varepsilon)$ applications of $U$ to find an approximation $\tilde{a}$ of $a$ such that $|\sqrt{\tilde{a}}-\sqrt{a}|\leq\varepsilon$.

(e) Suppose we have query-access to a string $x\in\{0,1\}^N$ of unknown Hamming weight $t=|x|$. Use (d) to compute an integer $\tilde{t}$ such that $|\tilde{t}-t|\leq\sqrt{N}$ with success probability $\geq 2/3$, using $O(\sqrt{N})$ queries to $x$.

(f) Suppose $x\in\{0,1\}^N$ has $|x|\in\{0,1\}$. Use (d) to compute $|x|$ with success probability $\geq 2/3$, using $O(\sqrt{N})$ queries to $x$ (you may *not* invoke Grover here).
:::
