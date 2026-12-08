::: {.problem #prob-dewolfqc-4-q1 origin="external" source="dewolfqc-4-q1"}
For $\omega=e^{2\pi i/3}$ and $F_3=\frac{1}{\sqrt{3}}\left(\begin{array}{lll}1 & 1 & 1\\ 1 & \omega & \omega^2\\ 1 & \omega^2 & \omega\end{array}\right)$,
calculate $F_3\left(\begin{array}{l}0\\ 1\\ 0\end{array}\right)$ and
$F_3\left(\begin{array}{l}1\\ \omega^2\\ \omega\end{array}\right)$
:::

::: {.problem #prob-dewolfqc-4-q2 origin="external" source="dewolfqc-4-q2"}
Prove that the Fourier coefficients of the convolution of vectors $a$ and $b$ are the product of the Fourier coefficients of $a$ and $b$. In other words, prove that for every $a,b\in\mathbb{R}^N$ and every $\ell\in\{0,\ldots,N-1\}$ we have $\left(\widehat{a * b}\right)_\ell=\widehat{a}_\ell\cdot\widehat{b}_\ell$. Here the Fourier transform $\widehat{a}$ is defined as the vector $F_N a$, and the $j$-th entry of the convolution-vector $a*b$ is
$(a*b)_j=\frac{1}{\sqrt{N}}\sum_{k=0}^{N-1} a_k b_{(j-k) \mathrm{mod} N}$.
:::

::: {.problem #prob-dewolfqc-4-q3 origin="external" source="dewolfqc-4-q3"}
The *total variation distance* between two probability distributions $P$ and $Q$ on the same set, is defined as $d_{TVD}(P,Q)=\frac{1}{2}\sum_i\left|P(i)-Q(i)\right|$. An equivalent alternative way to define this:
  $d_{TVD}(P,Q)$ is the maximum, over all events $E$, of $|P(E)-Q(E)|$. Hence $d_{TVD}(P,Q)$ is small iff all events have roughly the same probability under $P$ and under $Q$.
  
  The *Euclidean distance* between two states $|\phi\rangle=\sum_i\alpha_i|i\rangle$
and $|\psi\rangle=\sum_i\beta_i|i\rangle$ is defined as $\lVert |\phi\rangle-|\psi\rangle\rVert=\sqrt{\sum_i|\alpha_i-\beta_i|^2}$.
Assume the two states are unit vectors with (for simplicity) real amplitudes.
Suppose the Euclidean distance is small: $\lVert |\phi\rangle-|\psi\rangle\rVert=\varepsilon$.
If we measure $|\phi\rangle$ in the computational basis then the probability distribution over the outcomes is given by the $|\alpha_i|^2$, and if we measure $|\psi\rangle$ then the probabilities are $|\beta_i|^2$. Show that these distributions are close: the total variation distance $\frac{1}{2}\sum_i\left|\alpha_i^2-\beta_i^2\right|$ is $\leq \varepsilon$.
:::

::: {.problem #prob-dewolfqc-4-q4 origin="external" source="dewolfqc-4-q4"}
The *operator norm* of a matrix $A$ is defined as $\displaystyle\lVert A\rVert=\max_{v:\lVert v\rVert=1}\lVert Av\rVert$.\
An equivalent definition is that $\lVert A\rVert$ is the largest singular value of $A$ (see the appendix on the singular value decomposition in the lecture notes).

The *distance* between two matrices $A$ and $B$ is defined as $\displaystyle\lVert A-B\rVert$.

(a) What is the distance between the $2\times 2$ identity matrix and the phase-gate $\left(\begin{array}{rr}1 & 0\\ 0 & e^{i\phi}\end{array}\right)$?

(b) What is the distance between the $4\times 4$ identity matrix and the *controlled* version of the phase gate of (a)?

(c) What is the distance between the $2^n\times 2^n$ identity matrix $I_{2^n}$ and the controlled phase gate of (b) tensored with $I_{2^{n-2}}$?

(d) Suppose we have a product of $n$-qubit unitaries $U=U_TU_{T-1}\cdots U_1$ (for instance, each $U_i$ could be an elementary gate on a few qubits, tensored with identity on the other qubits). Suppose we drop the $j$-th gate from this sequence:
$U'=U_TU_{T-1}\cdots U_{j+1}U_{j-1}\cdots U_1$.  Show that $\lVert U'-U\rVert=\lVert I-U_j\rVert$.

(e) Now we also drop the $k$-th unitary: $U''=U_TU_{T-1}\cdots U_{j+1}U_{j-1}\cdots\cdots U_{k+1}U_{k-1}\cdots U_1$.
Show that $\lVert U''-U\rVert\leq\lVert I-U_j\rVert+\lVert I-U_k\rVert$.

(f) Give a quantum circuit with $O(n\log n)$ elementary gates that has distance less than $1/n$ from the Fourier transform $F_{2^n}$.

*Comment:* The above exercise shows the important fact that if we have a quantum circuit $C$ that has various subparts (“subroutines”), then a circuit $\tilde{C}$ where those subroutines  are implemented with small operator-norm error, rather than perfectly, still works well: if $\lVert C-\tilde{C}\rVert$ is small then (by definition of operator norm) for all initial states $|\phi\rangle$ the states $C|\phi\rangle$ and $\tilde{C}|\phi\rangle$ are close in Euclidean distance. By Exercise @prob-dewolfqc-4-q3 then also the final output distributions are close (in total variation distance).
:::

::: {.problem #prob-dewolfqc-4-q5 origin="external" source="dewolfqc-4-q5"}
Suppose $a\in\mathbb{R}^N$ is a vector (indexed by $\ell=0,\ldots,N-1$) which is $r$-periodic in the following sense:
there exists an integer $r$ such that $a_\ell=1$ whenever $\ell$ is an integer multiple of $r$, and $a_\ell=0$ otherwise.
Compute the Fourier transform $F_N\, a$ of this vector, i.e., write down a formula for the entries of the vector $F_N a$.  
Assuming $r$ divides $N$, write down a simple closed form for the formula for the entries. Which are the nonzero entries in the vector $F_N\, a$, and what is their magnitude?
:::

::: {.problem #prob-dewolfqc-4-q6 origin="external" source="dewolfqc-4-q6"}
(a) The squared Fourier transform, $F_N^2$, turns out to map computational basis states to computational basis states. Describe this map, i.e., determine to which basis state a basis state $|k\rangle$ gets mapped for each $k\in\{0,1\}^n$.

(b) Show that $F_N^4=I$. What can you conclude about the eigenvalues of $F_N$?
:::

::: {.problem #prob-dewolfqc-15-q6 origin="external" source="dewolfqc-15-q6"}
(a) Let $x\in\{0,1\}^n$. Suppose we apply the $2n$-qubit Fourier transform $F_{2^{2n}}$ on the $2n$-bit basis state $|x\rangle|0^n\rangle$, followed by $F_{2^n}^{-1}$ on the last $n$ qubits (and identity on the first $n$ qubits).
Show that we end up with the $2n$-qubit state $|+\rangle^{\otimes n}|x\rangle$.

(b) Consider a circuit $C$ that implements $F_{2^{2n}}$ in some way using arbitrary 1-qubit and 2-qubit gates ($C$ can do anything, it need not be one of the specific QFT circuits from the lecture notes).
Show that there must be $\Omega(n)$ 2-qubit gates in $C$ where the control bit lies in the first $n$ qubits of the state and the target qubit lies in the second $n$ qubits (or vice versa).
:::
