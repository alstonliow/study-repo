::: {.problem #prob-dewolfqc-15-q3 origin="external" source="dewolfqc-15-q3"}
Teleportation transfers an arbitrary unknown qubit from Alice to Bob,
using 1 EPR-pair and 2 classical bits of communication from Alice to Bob (see @sec-cs-quantum-foundations-teleportation).
Prove that these 2 bits of communication are necessary, i.e., you cannot teleport an arbitrary unknown qubit using 1 EPR-pair and only 1 classical bit of communication.
:::

::: {.problem #prob-dewolfqc-15-q4 origin="external" source="dewolfqc-15-q4"}
Suppose $n+1=2^k$ for some integer $k$.
For $\ell\in\{0,\ldots,n\}$ define $n$-qubit state $$|\psi_\ell\rangle=\frac{1}{\sqrt{\binom{n}{\ell}}}\sum_{x\in\{0,1\}^n: |x|=\ell}|x\rangle,
$$
where $|x|$ denotes the Hamming weight (number of 1s) in $x$.

(a) Show that $\langle \psi_\ell|\psi_{\ell'}\rangle$ equals 1 if $\ell=\ell'$, and equals 0 otherwise.

(b) Consider a qubit $|\phi\rangle=\alpha|0\rangle+\beta|1\rangle$.
Show that the $n$-qubit state $|\phi\rangle^{\otimes n}$ can be written as a linear combination of the states $|\psi_\ell\rangle$. Say explicitly what the coefficients of this linear combination are.

(c) Give a unitary $V$, independent of $\alpha,\beta$, that encodes $|\phi\rangle^{\otimes n}$ into a $k$-qubit state $|\psi\rangle$ in the sense that
$$
V:|\phi\rangle^{\otimes n}\mapsto|\psi\rangle\otimes|0^{n-k}\rangle.
$$
Say explicitly what your state $|\psi\rangle$ is  and how it depends on $\alpha$ and $\beta$ (you're not required to write out circuits).
:::
