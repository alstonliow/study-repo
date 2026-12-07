::: {.problem #prob-dewolfqc-9-q1 origin="external" source="dewolfqc-9-q1"}
Compute the following four $2\times 2$ unitaries: 
$e^{i\frac{\pi}{2} Z}$, $e^{i\frac{\pi}{2} X}$, $e^{i \frac{\pi}{2} X}e^{i\frac{\pi}{2} Z}$, 
and $e^{i\frac{\pi}{2}(X+Z)}$.
Here $X$ and $Z$ are the usual Pauli matrices.

*Comment: 
Note that $e^{i \frac{\pi}{2} X}e^{i\frac{\pi}{2}Z}\neq e^{i\frac{\pi}{2}(X+Z)}$, illustrating the issue that Trotter methods deal with.*
:::

::: {.problem #prob-dewolfqc-9-q3 origin="external" source="dewolfqc-9-q3"}
This exercise justifies the error bound of Eq. @thm-trotter.
Let $H_1,\ldots,H_m$ satisfy $\lVert H_j\rVert\leq 1$ and let $\delta>0$ be small (in Eq. @thm-trotter we'd set $\delta=t/r$). Show that there is a constant $c$, independent of $\delta$ and $H_1,\ldots,H_m$, such that 
\[
e^{iH_1 \delta +\cdots + iH_m \delta}
=e^{iH_1 \delta}\cdots e^{iH_m \delta}+E,
\]
for some $E$ of norm $\lVert E\rVert\leq c\delta^2\sum_{j=1}^{m-1}j$.
:::

::: {.problem #prob-dewolfqc-9-q4 origin="external" source="dewolfqc-9-q4"}
This exercise gives a version of Trotter methods with a better dependence of the circuit-size on the evolution-time $t$ and the approximation error $\varepsilon$ than the $O(t^2/\varepsilon)$ 2-qubit gates of basic Trotter (Section @sec-cs-quantum-algorithms-trotter-decomposition). Let $A,B$ be Hermitian matrices of the same dimension and operator norm $\lVert A\rVert,\lVert B\rVert\leq 1$. You may assume the following fact without proof^[This fact can be proved by taking 2nd-order Taylor expansions of the four exponentials involved in Eq. the displayed formula below, and showing that the left- and right-hand sides match up to $O(\eta^3)$ terms. But you don't need to provide that proof. In the formula used for basic Trotter, the right-hand side was $e^{i\eta A}e^{i\eta B}$ with a bigger error term, of norm $O(\eta^2)$.]: for every $\eta\in[0,1]$ there exists a matrix $E$ of operator norm $\lVert E\rVert=O(\eta^3)$ such that
\begin{equation}
e^{i\eta(A+B)}=e^{i\eta A/2}e^{i\eta B}e^{i\eta A/2}+E.
\end{equation}
Suppose $H=H_1+H_2$ is an $n$-qubit Hamiltonian where $H_1,H_2$ are 2-local terms of operator norm $\leq 1$. For every $t\geq 0$ and $\varepsilon \in(0,1/2)$, give a circuit $\widetilde{U}$ of $O(t^{1.5}/\sqrt{\varepsilon})$ 2-qubit gates that approximates the unitary $U=e^{iHt}$ up to error $\varepsilon$ (i.e., $\norm{U-\widetilde{U}}\leq\varepsilon$). Every 2-qubit unitary counts as a 2-qubit gate here (don't worry about writing out in CNOTs and 1-qubit gates).
:::
