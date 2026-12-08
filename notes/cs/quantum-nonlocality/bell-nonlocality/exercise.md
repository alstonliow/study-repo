::: {.problem #prob-dewolfqc-17-q1 origin="external" source="dewolfqc-17-q1"}
Suppose Alice and Bob share an EPR-pair $\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$.

(a) Let $U$ be a 1-qubit unitary. Show that the following two states are the same:
(1) the state obtained if Alice applies $U$ to her qubit of the EPR-pair;\
(2) the state obtained if Bob applies the transpose $U^T$ to his qubit of the EPR-pair.

(b) What state do you get if each of Alice and Bob applies a Hadamard transform to their qubit of the EPR-pair?
:::

::: {.problem #prob-dewolfqc-17-q2 origin="external" source="dewolfqc-17-q2"}
Alice and Bob share an EPR-pair, $\frac{1}{\sqrt{2}}(|00\rangle+|11\rangle)$.
Suppose they each measure their qubit with an $X$-observable (which corresponds to a particular projective measurement with possible outcomes $+1,-1$).

(a) Show that Alice's measurement outcome is uniformly distributed, so 50% probability of outcome $+1$ and 50% probability of outcome $-1$.

(b) Show that Alice's and Bob's measurement outcomes are always equal.

(c) Suppose we view $X\otimes X$ as one 2-qubit observable (with possible outcomes $+1,-1$) instead of two 1-qubit observables. What is the probability distribution on the two possible outcomes?
:::

::: {.problem #prob-dewolfqc-17-q3 origin="external" source="dewolfqc-17-q3"}
Alice and Bob share $n$ EPR-pairs. Call their shared $2n$-qubit state $|\psi\rangle_{AB}$.

(a) Let $U$ be an arbitrary $n$-qubit unitary and $\bar{U}$ be $U$ after conjugating its entries (without transposing). Prove that $(U\otimes\bar{U})|\psi\rangle_{AB}=|\psi\rangle_{AB}$.

(b) Suppose Alice receives some input $x$, and she does an $n$-qubit unitary $U_x$ on her part of the state and then measures in the computational basis, obtaining a classical outcome $a\in\{0,1\}^n$. What is the probability distribution over Alice's measurement outcomes, and why?

(c) Suppose Bob receives the same input $x$ as Alice already received. How can he learn Alice's measurement outcome $a$ from part (b) without communication?
(you may assume Bob knows the map $x\mapsto U_x$)
:::
