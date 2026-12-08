::: {.problem #prob-dewolfqc-21-q1 origin="external" source="dewolfqc-21-q1"}
Let $E$ be an arbitrary 1-qubit unitary.
We know that it can be written as
$$
E=\alpha_0 I + \alpha_1 X +\alpha_2 Y +\alpha_3 Z,
$$
for some complex coefficients $\alpha_i$.  Show that $\sum_{i=0}^3|\alpha_i|^2=1$.
:::

::: {.problem #prob-dewolfqc-21-q7 origin="external" source="dewolfqc-21-q7"}
Suppose we have a qubit whose density matrix is
$\rho=\alpha_0 I + \alpha_1 X + \alpha_2 Y + \alpha_3 Z$,
where $\alpha_0,\alpha_1,\alpha_2,\alpha_3$ are real coefficients
and $I,X,Y,Z$ are the Pauli matrices.

(a) Show that $\alpha_0=1/2$.

(b) Depolarizing noise (of strength $p\in[0,1]$) acts on a qubit as follows:
with probability $1-p$ nothing happens to the qubit, and with probability $p$ the qubit is replaced
by the ``completely mixed state'' of a qubit, whose density matrix is $I/2$.

Show that depolarizing noise on the above qubit doesn't change the coefficient $\alpha_0$, but shrinks each of $\alpha_1,\alpha_2,\alpha_3$ by a factor of $1-p$.
:::
