::: {.problem #prob-dewolfqc-14-q5 origin="external" source="dewolfqc-14-q5"}
This long  exercise completes the proof of the soundness for the Hamiltonian of Section @sec-cs-quantum-complexity-local-hamiltonian-qma-complete, with the unary clock and without the three simplifying assumptions of Section @sec-cs-quantum-complexity-local-hamiltonian-qma-complete.
The gap $b-a$ between completeness and soundness will now be $\Omega(1/T^6)$ instead of $\Omega(1/T^2)$.

(a) Assume the error probability of the $\mathbf{QMA}$-protocol for $L$ is $\ll 1/T^5$. Let $|\psi'''\rangle $ be an arbitrary ground state (with energy $\lambda_{\min}$) for the Hamiltonian of  Section @sec-cs-quantum-complexity-local-hamiltonian-qma-complete. Show that if $x\in L_1$, then $\lambda_{\min}\ll 1/T^6$.

(b) For the remainder of the exercise assume $x\in L_0$.  Let $P_{bc}$ be the projector on the subspace of bad (i.e., non-unary) clock states. Show that $\norm{P_{bc}|\psi'''\rangle }^2\leq\lambda_{\min}$.

(c) Show that $\lVert H\rVert\leq O(T)$.

(d) Let $|\psi''\rangle $ be the state obtained from $|\psi'''\rangle $ by removing $P_{bc}|\psi'''\rangle $ and renormalizing. Show that its energy $\lambda''$ cannot be much larger than $\lambda_{\min}$: $\lambda''\leq O(T\lambda_{\min})$.

(e) Write $|\psi''\rangle =\sum_{t=0}^{T}\alpha_t|\phi_t\rangle |t\rangle $ for nonnegative reals $\alpha_t$ and normalized states $|\phi_t\rangle $. Show that $\sum_{t=1}^T |\alpha_t-\alpha_{t-1}|^2\leq 2 \lambda''$.

(f) Show that for all $t,t'$ we have $|\alpha_{t'}-\alpha_t|^2\leq 2\lambda''T$.

(g) Let  $|\psi'\rangle =\frac{1}{\sqrt{T+1}}\sum_{t=0}^{T}|\phi_t\rangle |t\rangle $ be the state after making all amplitudes equal in $|\psi''\rangle $.
    Show that $\lVert |\psi''\rangle -|\psi'\rangle \rVert^2\leq O(T^2\lambda'')$.

(h) Modify $|\phi_0\rangle $ and  $|\phi_T\rangle $ to satisfy the second and third simplifying assumptions.

(i) Show that the energy $\lambda'$ of $|\psi'\rangle $ cannot be much larger than $\lambda''$: $\lambda'\leq O(T^3\lambda'')$.

(j) Show that $\lambda_{\min}\geq \Omega(1/T^6)$.
:::

::: {.problem #prob-dewolfqc-14-q8 origin="external" source="dewolfqc-14-q8"}
Consider the following computational decision problem. We are given a Hamiltonian $H$ of the form of @def-kitaev-hamiltonian, with the additional property that $w(n)=0$.
We are promised that the smallest eigenvalue $\lambda_{\min}$ of $H$ is either $\leq 1/(4T(T+1))$ (``yes-instance'')
or $\geq 1/(2T(T+1))$ (``no-instance''),
and the problem is to decide which of these two cases we are in.

(a) Show that this problem is in $\mathbf{BQP}$.

(b) Show that this problem is $\mathbf{BQP}$-hard, meaning that for every promise problem $L=(L_1,L_0,L_*)$ in $\mathbf{BQP}$ there exists a classical deterministic polynomial-time algorithm that maps every $x\in L_1$ to a yes-instance of the above problem and every $x\in L_0$ to a no-instance.
:::
