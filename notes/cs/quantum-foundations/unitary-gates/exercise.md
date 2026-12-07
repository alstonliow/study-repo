::: {.problem #prob-dewolfqc-1-q2 origin="external" source="dewolfqc-1-q2"}
Compute the result of applying a Hadamard transform to both
qubits of $|0\rangle\otimes|1\rangle$ in two ways (the first way using tensor product of vectors, the second using tensor product of matrices), and show that the two results are equal:
$$
H|0\rangle\otimes H|1\rangle=(H\otimes H)(|0\rangle\otimes|1\rangle).
$$
:::

::: {.problem #prob-dewolfqc-1-q3 origin="external" source="dewolfqc-1-q3"}
Show that a bitflip operation, preceded and followed by Hadamard transforms, equals a phaseflip operation: $HXH=Z$.
:::

::: {.problem #prob-dewolfqc-1-q4 origin="external" source="dewolfqc-1-q4"}
Show that surrounding a CNOT gate with Hadamard gates switches the role of the control-bit and target-bit of the CNOT: $(H\otimes H)\text{CNOT}(H\otimes H)$ is the 2-qubit gate where the second bit controls whether the first bit is negated (i.e., flipped).
:::

::: {.problem #prob-dewolfqc-1-q5 origin="external" source="dewolfqc-1-q5"}
Let 
$$
R_\theta=\left(\begin{array}{rr}\cos\theta & -\sin\theta\\
\sin\theta & \cos\theta
\end{array}\right)
$$
be the single-qubit *rotation gate* that rotates the amplitude-vector counterclockwise over an angle $\theta$. Show that $HR_{\theta}H=R_{-\theta}$, so conjugation by Hadamard reverses the direction.
:::

::: {.problem #prob-dewolfqc-1-q6 origin="external" source="dewolfqc-1-q6"}
(a) Show that 
$\frac{1}{2}\left(\begin{array}{cc}1+i & 1-i\\
1-i & 1+i
\end{array}\right)$ is unitary.

(b) This gate
is sometimes called “the square root of NOT.” Explain why.
:::

::: {.problem #prob-dewolfqc-1-q12 origin="external" source="dewolfqc-1-q12"}
Prove the *quantum no-cloning theorem*: there does not exist a 2-qubit unitary $U$ that maps
$$
|\phi\rangle|0\rangle\mapsto|\phi\rangle|\phi\rangle
$$
for every qubit $|\phi\rangle$.
:::

::: {.problem #prob-dewolfqc-1-q13 origin="external" source="dewolfqc-1-q13"}
Show that unitaries cannot “delete” information: there is no 1-qubit unitary $U$ that maps $|\phi\rangle\mapsto|0\rangle$ for every 1-qubit state $|\phi\rangle$.
:::
