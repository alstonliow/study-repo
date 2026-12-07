::: {.problem #prob-dewolfqc-12-q1 origin="external" source="dewolfqc-12-q1"}
Consider the 4-bit Boolean function $g(x_0,x_1,x_2,x_3)$ which is 1 iff the 4-bit input $x$ is increasing or decreasing, i.e., if $x\in\{0000,0001,0011,0111,1111,1110,1100,1000\}$.
Let $f$ be the function on $N=4^d$ input bits obtained by composing $g$ with itself $d$ times, in a tree of depth $d$, where the value of each internal node is obtained by applying $g$ to the values of its 4 children, and with the input bits at the $N$ leaves.

(a) Show that $deg(g)\leq 2$ and $deg(f)\leq 2^d$.

(b) Show that the polynomial method cannot prove a lower bound better than $O(\sqrt{N})$ on the bounded-error quantum query complexity of $f$.

(c) It is known that $\mathrm{ADV}^\pm(g)>2.51\ldots$ (see Belovs's PhD thesis, Example 3.35, for a proof, or you could use an SDP-solver). Use this to show that $\mathrm{ADV}^\pm(f)\geq N^{c}$ for some $c>1/2$.

*Comment: This exercise shows that the generalized adversary bound can sometimes prove substantially stronger lower bounds than the polynomial method. Incidentally,  Belovs's PhD thesis, Example 3.3 also shows that if we restrict the adversary matrix to have nonnegative entries, then the best adversary lower bound we can prove for $g$ is 2.5, and hence the best lower bound we can prove for the quantum query complexity $f$ with such restricted $\Gamma$, is at most $\Omega(2.5^d)$. So this example also shows that the ``negative weights'' $\mathrm{ADV}^\pm$ can give substantially better bounds than the ``nonnegative weights'' version of the adversary bound.*
:::

::: {.problem #prob-dewolfqc-12-q2 origin="external" source="dewolfqc-12-q2"}
This exercise justifies Claim @lem-adversary-final.
Below, the $x,y$ always range over $\cal D$.

(a) Let $P_1,P_0$ denote the projectors on the subspaces corresponding to outputs 1 and 0, respectively. Suppose inputs $x,y$ have $f(x)\neq f(y)$.
Show that 
$\langle\psi_x^t|\psi_y^t\rangle=
\langle \psi_x^t|P_{f(x)} \cdot P_{1-f(y)}|\psi_y^t\rangle +
\langle \psi_x^t|P_{1-f(x)} \cdot P_{f(y)}|\psi_y^t\rangle $ for all $t,x,y$.

(b) Define unnormalized states 
$|\phi\rangle =\sum_x\alpha_x P_{f(x)}|\psi_x^T\rangle |x\rangle $ and  $|\phi^\perp\rangle =\sum_x\alpha_x P_{1-f(x)}|\psi_x^T\rangle |x\rangle $.
Show that $\lVert |\phi\rangle \rVert^2+\lVert |\phi^\perp\rangle \rVert^2=1$, $\lVert |\phi^\perp\rangle \rVert^2\leq\varepsilon$, and $\lVert |\phi\rangle \rVert\cdot\lVert |\phi^\perp\rangle \rVert\leq \sqrt{\varepsilon(1-\varepsilon)}$.

(c) Show that $|S_T|\leq 2|\langle \phi|(I\otimes \Gamma)|\phi^\perp\rangle |$.

(d) Show that $|S_T|\leq 2\sqrt{\varepsilon(1-\varepsilon)}\,\lVert \Gamma\rVert$.
:::

::: {.problem #prob-dewolfqc-12-q3 origin="external" source="dewolfqc-12-q3"}
This exercise justifies Claim @lem-adversary-step. It will be convenient for the proof to assume a phase-oracle, so the $T$-query algorithm will be of the form $U_TO_{x,\pm}U_{T-1}\cdots U_1O_{x,\pm}U_0$, applied to initial state $|0^m\rangle $ and followed by a measurement of the first qubit to produce the output bit. Below, the $x,y$ always range over $\cal D$ and the $i$ ranges over $[N]$.

(a) Show that $S_t-S_{t+1}=\sum_{x,y}\Gamma_{xy}\alpha_x^*\alpha_y\langle \psi_x^t|(I-O_{x,\pm}O_{y,\pm})|\psi_y^t\rangle $.

(b) Let $P_i=|i\rangle\langle i|\otimes I$ be the projector on the subspace where the query register is $|i\rangle $. Define $|\phi_i^t\rangle =\sum_x\alpha_x P_i|\psi_x^t\rangle |x\rangle $.
Show that $\sum_i \lVert |\phi_i^t\rangle \rVert^2=1$.

(c) Show that $S_t-S_{t+1}=2\sum_i\langle \phi_i^t|(I\otimes \Gamma_i)|\phi_i^t\rangle $.

(d) Show that $|S_t-S_{t+1}|\leq 2\max_i\lVert \Gamma_i\rVert$.
:::

::: {.problem #prob-dewolfqc-12-q4 origin="external" source="dewolfqc-12-q4"}
The following is a primal-dual pair of SDPs in so-called standard form:
\[
\begin{array}{lllll}
\min        & \mathrm{Tr}(CX) &                        \hspace*{2em} & \max & b^T y

\text{s.t.} & \mathrm{Tr}(A_iX)=b_i  \forall i\in[m] &  \hspace*{2em} & \text{s.t.}& \sum_{i=1}^m y_i A_i \preceq C

            & X\succeq 0 & & &

\end{array}
\]
The input here consists of Hermitian $n\times n$ matrices $C,A_1,\ldots,A_m$ and vector $b\in\mathbb{R}^m$.
The $n\times n$ matrix $X$ is the variable of the primal, and the vector $y\in\mathbb{R}^m$ is the variable of the dual.
Prove that ``weak duality'' always holds: for every feasible solution $X$ for the primal and every feasible solution $y$ for the dual, we have $\mathrm{Tr}(CX) \geq b^T y$.
:::
