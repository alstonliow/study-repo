::: {.problem #prob-dewolfqc-21-q5 origin="external" source="dewolfqc-21-q5"}
This exercise is about the Steane code, which (as you'll show) encodes 1 logical qubit into 7 physical qubits, and can correct an error on any one of the 7 physical qubits.

(a) Consider the subspace $C\subseteq\{0,1\}^7$ spanned by the 3 elements $0001111,0110011,1010101$. Write out a list of the 8 elements of $C$.

(b) Let $C'=\{c\oplus 1^7\mid c\in C\}$ be the set of binary complements of $C$.
It is easy to verify that the minimal Hamming distance between any two elements of $C\cup C'$ is at least 3 (you may assume this without proof in your answer).
Show that there exists a procedure that, for every $c\in C\cup C'$, maps $X_j|c\rangle|0\rangle\mapsto X_j|c\rangle|j\rangle$, where $j\in\{1,\ldots,7\}$ (so the bitflip-error acts on the $j$-th qubit, and the procedure finds out the location $j$) and the second register consists of a number of initially-$|0\rangle$ qubits. You don't have to write out the details, just argue clearly why such a procedure exists.

(c) The Steane code is defined by the two logical basis states
\[
|\overline{0}\rangle=\frac{1}{\sqrt{8}}\sum_{c\in C}|c\rangle\text{   and   }|\overline{1}\rangle=\frac{1}{\sqrt{8}}\sum_{c'\in C'}|c'\rangle
\]
What is the 7-qubit unitary $\overline{X}$ on the physical qubits that corresponds to the logical $X$-gate? In other words, what simple 7-qubit unitary maps $|\overline{b}\rangle\mapsto|\overline{1-b}\rangle$?

(d) Show that there exists a quantum procedure (which may involve measurements in the computational basis) that identifies and corrects a bitflip-error on any one of the 7 qubits, i.e., that maps $X_j(\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle)|0\rangle\mapsto(\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle)|j\rangle$. 

(e) Show that there exists a quantum procedure (which may involve measurements in the computational basis) that identifies and corrects a phaseflip-error on any one of the 7 qubits, i.e., that maps $Z_j(\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle)|0\rangle\mapsto (\alpha|\overline{0}\rangle+\beta|\overline{1}\rangle)|j\rangle$.
:::
