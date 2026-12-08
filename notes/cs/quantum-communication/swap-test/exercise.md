::: {.problem #prob-dewolfqc-16-q13 origin="external" source="dewolfqc-16-q13"}
(a) Suppose you have a state $\frac{1}{\sqrt{2}}(|0\rangle|\phi\rangle+|1\rangle|\psi\rangle)$, where $|\phi\rangle$ and $|\psi\rangle$ are quantum states with real amplitudes. Suppose you apply a Hadamard gate to its first qubit and then measure that first qubit. Show that the probability of measurement outcome 0 is $\frac{1}{2}(1+\langle \phi|\psi\rangle)$.

(b) Suppose $H$ is a subgroup of a finite group $G$, and $g\in G$ some element. Show (1) if $g\in H$ then the cosets $g\circ H$ and $H$ are equal\
and (2) if $g\not\in H$ then the cosets $g\circ H$ and $H$ are disjoint.

(c) Suppose you are given quantum state $|\psi_H\rangle=\frac{1}{\sqrt{H}}\sum_{h\in H}|h\rangle$ (for an unknown $H\leq G$), and an element $g\in G$. You may assume you have a unitary $A$ available that implements the group operation, $A:|g,h\rangle\mapsto|g,g\circ h\rangle$, and you may also apply a controlled version of $A$. 
Give an algorithm that acts on $|\psi_H\rangle$ and possibly some auxiliary qubits, and that outputs 0 with probability 1 if $g\in H$, and outputs 0 with probability $\leq 1/2$ if $g\not\in H$.

(d) Consider the following communication complexity problem. Alice and Bob both know a finite group $G$, Alice gets as input some subgroup $H\leq G$ (for instance in the form of a generating set for $H$) and Bob gets input $g\in G$. Give a one-way quantum protocol where Alice sends to Bob a message of $O(\log|G|)$ qubits, and then Bob decides with success probability $\geq 2/3$ whether $g\in H$.
:::
