::: {.problem #prob-dewolfqc-10-q1 origin="external" source="dewolfqc-10-q1"}
Suppose we are given an arbitrary invertible $N\times N$ matrix $A$ and an $N$-dimensional vector $b$.

(a) Give a *Hermitian* $2N\times 2N$ matrix $A'$ (depending on $A$ but not on $b$) and $2N$-dimensional vector $b'$ (depending on $b$ but not on $A$), such that a solution $x$ to the linear system $Ax=b$ can be read off from a solution to the system $A'x'=b'$.

(b) How does the condition number of your $A'$ relate to that of $A$?
:::

::: {.problem #prob-dewolfqc-10-q2 origin="external" source="dewolfqc-10-q2"}
This exercise asks you to add more details to the sketch of the basic HHL algorithm given at the start of Section @sec-cs-quantum-algorithms-hhl-algorithm. 
For simplicity we will only count queries, not gates.

(a) Use Hamiltonian simulation and phase estimation to implement the following unitary map:
$$
|a_j\rangle |0\rangle \mapsto|a_j\rangle |\widetilde{\lambda_j}\rangle,
$$
where $|\widetilde{\lambda_j}\rangle $ is a superposition over estimates of $\lambda_j$, which (if measured) gives with probability $\geq 0.99$ an estimator $\ell\in[-1,1]$ such that $|\lambda_j-\ell|\leq\varepsilon/\kappa$.
Your implementation is allowed to use $O(\kappa s/\varepsilon + \log(\kappa/\varepsilon))$ queries to the sparse matrix $A$.
You may invoke the best Hamiltonian simulator for sparse matrices from Section @sec-cs-quantum-algorithms-block-encodings.

(b) Show that the basic HHL algorithm can be implemented using $O(\kappa^2 s/\varepsilon + \kappa\log(\kappa/\varepsilon))$ sparse-access queries to $A$.
To make your life easier, you may assume that $|\widetilde{\lambda_j}\rangle $ is just one basis state, so one estimator which is close to $\lambda_j$ rather than a superposition over estimators (and hence the success probability 0.99 is actually 1). You may also assume for simplicity that the amplitude amplification at the end works perfectly.
:::

::: {.problem #prob-dewolfqc-10-q3 origin="external" source="dewolfqc-10-q3"}
Suppose $A$ and $B$ are sparse, well-conditioned, Hermitian $N\times N$ matrices, and we can efficiently generate unit vector $b\in\mathbb{R}^N$ as a quantum state $|b\rangle =\sum_{i=0}^{N-1} b_i|i\rangle $. Here we will see how we can efficiently find the solution to the linear system $ABx=b$ as a quantum state $|x\rangle $.

More precisely, assume $N=2^n$. Assume we have a unitary circuit to produce the $n$-qubit state $|b\rangle $ with a number of elementary gates that's polynomial in $n$. Let $s_A$ and $s_B$ be the sparsities of the matrices $A$ and $B$, respectively, and $\kappa_A$ and $\kappa_B$ be their condition numbers (ratio of largest over smallest singular value). 
You may assume (like in the 3rd item at the end of Section @sec-cs-quantum-algorithms-hhl-algorithm) that the singular values of $A$ are in the interval $[1/\kappa_A,1]$, and the singular values of $B$ are in the interval $[1/\kappa_B,1]$.
Let $x\in\mathbb{C}^N$ be $B^{-1}A^{-1}b$, which is the unique solution to the linear system $ABx=b$. Show how you can produce an $n$-qubit state $|\tilde{x}\rangle $ that is $\varepsilon$-close (in the usual Euclidean distance) to the $n$-qubit state $|x\rangle =\frac{1}{\lVert x\rVert}\sum_{i \in \{0,1\}^n} x_i |i\rangle $, using a number of queries (to matrix entries) and elementary gates that is polynomial in $s_A$, $s_B$, $\kappa_A$, $\kappa_B$, $1/\varepsilon$, and $n$.

*Comment: Again, the point here is to avoid the polynomial dependence on the dimension $N$ that classical linear solvers would have, and replace that by a polynomial dependence on $n=\log N$.*
:::
