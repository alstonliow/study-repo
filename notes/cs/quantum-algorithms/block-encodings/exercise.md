::: {.problem #prob-dewolfqc-9-q11 origin="external" source="dewolfqc-9-q11"}
This exercise looks at the details of block-encoding an $s$-sparse matrix $A$ with $\lVert A\rVert\leq 1$ from Section @sec-cs-quantum-algorithms-block-encodings. Assume for simplicity that the entries of $A$ are real and can each be written down exactly with $p$ bits of precision, that each row and column contains *exactly* $s$ non-zero entries (indexed by $0,\ldots,s-1$), and that $s$ is a power of 2.

(a) Show how to implement $W_1$ using an $O_{A,loc}$-query and a few other $A$-independent gates. For simplicity you may assume $s$ is a power of 2 here, and you can use arbitrary single-qubit gates, possibly controlled by another qubit.

(Note that the same method allows to implement $W_3$.)

(b) Show how to implement $W_2$ using an $O_A$-query, an  $O_A^{-1}$-query, and a few other $A$-independent gates (you may use auxiliary qubits as long as those start and end in $|0\rangle $).

(c) Show that the $(0^{n+1}i,0^{n+1}j)$-entry of $W_3^{-1} W_1$ is $1/s$ if $A_{ij}\neq 0$, and is 0 if $A_{ij}=0$.

(d) Show that the $(0^{n+1}i,0^{n+1}j)$-entry of $W_3^{-1} W_2W_1$ is exactly $A_{ij}/s$.
:::
