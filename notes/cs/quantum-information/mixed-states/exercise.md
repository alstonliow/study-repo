::: {.problem #prob-dewolfqc-15-q1 origin="external" source="dewolfqc-15-q1"}
Suppose we have a qubit whose density matrix is
$\rho$.

(a) Show that there exist real numbers $r_0,r_1,r_2,r_3$ such that 
$\rho=\frac{r_0}{2} I + \frac{r_1}{2}X + \frac{r_2}{2}Y + \frac{r_3}{2}Z$, where $I,X,Y,Z$ are the Pauli matrices .

(b) Show that $r_0=1$.

(c) Show that $\mathrm{Tr}(\rho^2)=\frac{1}{2}(r_0^2+r_1^2+r_2^2+r_3^2)$.

(d) Show that $r_1^2+r_2^2+r_3^2\leq 1$.

(e) Show that $r_1^2+r_2^2+r_3^2=1$ iff $\rho$ is a pure state.

*Comment: One can represent a qubit by the corresponding vector $(r_1,r_2,r_3)\in\mathbb{R}^3$. By part (e) the pure states are exactly the ones that are on the boundary of the 3-dimensional sphere of radius 1. The mixed states are in the interior of the sphere, and the maximally mixed state $\rho=I/2$ is at the origin $(0,0,0)$. This geometric picture is called the *Bloch-sphere* representation of a qubit, and is very useful in physics. For example, single-qubit gates correspond to rotations on this sphere. Unfortunately this picture does not generalize cleanly to more than one qubit.*
:::

::: {.problem #prob-dewolfqc-15-q7 origin="external" source="dewolfqc-15-q7"}
Suppose there are two classically-known mixed states $\rho_0$ and $\rho_1$, and we are given one copy of quantum state $\rho_b$ for a uniformly random $b\in\{0,1\}$. We want to learn $b$ using some 2-outcome projective measurement with operators $P_0$ and $P_1$, which we can choose ourselves depending on what $\rho_0$ and $\rho_1$ are. The success probability of such a measurement is $\frac{1}{2}(\mathrm{Tr}(P_0\rho_0)+\mathrm{Tr}(P_1\rho_1))$.

(a) Give a projective measurement with success probability $\geq\frac{1}{2}+\frac{1}{4}\lVert \rho_0-\rho_1\rVert_1$, where the norm $\lVert A\rVert_1$ of a matrix $A$ is defined as the sum of $A$'s singular values.

(b) Show that every 2-outcome projective measurement $P_0,P_1$ has a success probability that is $\leq\frac{1}{2}+\frac{1}{4}\lVert \rho_0-\rho_1\rVert_1$.
:::
