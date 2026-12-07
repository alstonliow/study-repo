::: {.problem #prob-dewolfqc-14-q9 origin="external" source="dewolfqc-14-q9"}
Suppose we are given (in some form) a finite group $G$, a subgroup $H\leq G$, and an element $g\in G$, and we can efficiently implement the unitary map $V$ corresponding to multiplication with $g$
(i.e., the map $V: |h\rangle \mapsto|h\circ g\rangle $). Let 
\[
|\psi\rangle =\frac{1}{\sqrt{|H|}}\sum_{h\in H}|h\rangle 
\]
be the uniform superposition over $H$. The prover for the non-membership problem can construct this state, though not necessarily efficiently.

(a) Show that if $g\in H$, then $V|\psi\rangle =|\psi\rangle $.

(b) Show that if $g\not\in H$, then $V|\psi\rangle $ is orthogonal to $|\psi\rangle $.

(c) Consider the following procedure that the verifier can use to test if $g\in H$ or not:
    (1) prepare an auxiliary qubit in state $H|0\rangle $,
    (2) conditioned on that qubit apply $V$ to $|\psi\rangle $,
    (3) apply $H$ to the auxiliary qubit and measure it.

    Show that the probability of measurement outcome 0 is 1 if $g\in H$, and is 1/2 if $g\not\in H$.
:::
