---
title: "The Magic Square Game"
sources: [dewolfqc-17]
requires: [cs/quantum-nonlocality/bell-nonlocality]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 17 (Magic square game), in our own wording; the commutation relations and products of the table were checked numerically. -->

Is there a non-locality game that entangled players win with certainty, while every classical strategy loses with positive probability? The magic square game is one, based on a $3\times3$ table that cannot be filled with bits.

It is impossible to fill a $3\times3$ table with bits so that every row has even parity and every column has odd parity: the sum of all nine bits would be $0$ by rows and $1$ by columns, modulo $2$. A table can satisfy five of the six constraints (for example, all zeros except a $1$ in two entries of the last row).

::: {#def-magic-square-game .definition name="Magic square game"}

Alice receives a row $x\in\{1,2,3\}$ and Bob receives a column $y\in\{1,2,3\}$. Alice outputs bits $a_1a_2a_3$ and Bob outputs $b_1b_2b_3$. They win if

1. $a_1\oplus a_2\oplus a_3=0$ and $b_1\oplus b_2\oplus b_3=1$ (row even, column odd), and
2. they agree where the row meets the column: $a_y=b_x$.

:::

::: {#thm-magic-square-classical .theorem name="Classical value $8/9$"}

The best classical strategy wins with probability $8/9$ when $(x,y)$ is uniform on $\{1,2,3\}^2$.

:::

::: {.proof}

1. *A strategy achieving $8/9$.* Alice answers with the rows of table $A$ (all zeros except the last row $1\,1\,0$), Bob with the columns of table $B$ (all zeros except the last row $1\,1\,1$). Every row of $A$ is even and every column of $B$ is odd, and the tables agree except in the entry $(3,3)$. So they win on all inputs except $x=y=3$.

2. *Optimality.* A deterministic strategy is a table $A$ of Alice's row answers and a table $B$ of Bob's column answers. Rows of $A$ with odd parity (or columns of $B$ with even parity) lose immediately, so assume rows of $A$ are even and columns of $B$ are odd.

3. If $A=B$ the single table would have all rows even and all columns odd, which is impossible. So they differ in at least one entry $(x,y)$, and on input $xy$ they lose because $a_y\ne b_x$.

4. Hence every deterministic strategy loses on at least one of the nine inputs, so wins with probability at most $8/9$; randomised strategies are distributions over deterministic ones.

:::

## The quantum strategy

Each Pauli matrix $I,X,Y,Z$ is a $\pm1$-valued observable $P_+-P_-$, a two-outcome measurement. A product $A\otimes B$ of two such observables is again $\pm1$-valued, since $(P_+-P_-)\otimes(Q_+-Q_-)=(P_+\otimes Q_++P_-\otimes Q_-)-(P_+\otimes Q_-+P_-\otimes Q_+)$, so it is a measurement on two qubits. Distinct non-identity Paulis anticommute, e.g. $XY=-YX$, and $X=iZY$, $Y=iXZ$, $Z=iYX$.

::: {#prp-magic-square-observables .proposition name="The table of Pauli products"}

In the table

$$
\begin{array}{|c|c|c|}\hline X\otimes X&Y\otimes Z&Z\otimes Y\\ \hline Y\otimes Y&Z\otimes X&X\otimes Z\\ \hline Z\otimes Z&X\otimes Y&Y\otimes X\\ \hline\end{array}
$$

the three observables in each row commute and multiply to $I\otimes I$; the three in each column commute and multiply to $-I\otimes I$.

:::

::: {.proof}

1. Two products $P\otimes Q$ and $P'\otimes Q'$ commute if the pairs anticommute in an even number of positions. In every row and column, any two entries have distinct non-identity Paulis in *both* tensor positions, so they anticommute in both positions and hence commute.

2. Row $1$: $(X\otimes X)(Y\otimes Z)(Z\otimes Y)=(XYZ)\otimes(XZY)$. With $YZ=iX$ we get $XYZ=iI$ and with $ZY=-iX$ we get $XZY=-iI$, so the product is $(i)(-i)I\otimes I=I\otimes I$. Rows $2$ and $3$ are checked in the same way.

3. Column $1$: $(X\otimes X)(Y\otimes Y)(Z\otimes Z)=(XYZ)\otimes(XYZ)=(iI)\otimes(iI)=-I\otimes I$. Columns $2$ and $3$ likewise.

:::

Consequently, whatever the two-qubit state, measuring the three commuting observables along a row gives three $\pm1$ outcomes with product $+1$, and along a column three outcomes with product $-1$.

::: {#thm-magic-square-quantum .theorem name="A perfect quantum strategy"}

With two EPR-type pairs in the state $\frac1{\sqrt2}(|01\rangle-|10\rangle)$ each (Alice holding one qubit of each pair, Bob the other), the magic square game is won with probability $1$.

:::

::: {.proof}

1. On input $x$ Alice measures the three observables of row $x$ on her two qubits, and outputs $0$ for outcome $+1$ and $1$ for outcome $-1$. Bob does the same with the observables of column $y$.

2. By @prp-magic-square-observables the product of Alice's three outcomes is $+1$, so $a_1\oplus a_2\oplus a_3=0$, and Bob's is $-1$, so $b_1\oplus b_2\oplus b_3=1$.

3. For agreement at the crossing, the observables in a row (column) commute, so the order of measurement is irrelevant and we may assume the crossing observable $P\otimes Q$ is measured first. Alice and Bob both measure the same observable $P\otimes Q$ of the table, each on their own halves of the two pairs.

4. Measuring $P\otimes Q$ gives the same distribution as measuring $P$ on the first qubit, $Q$ on the second, and taking the product. So $a_y=a'\oplus a''$ and $b_x=b'\oplus b''$, where $a',b'$ are the outcomes on the first pair and $a'',b''$ on the second.

5. If the same Pauli $X$, $Y$ or $Z$ is measured on both qubits of $\frac1{\sqrt2}(|01\rangle-|10\rangle)$, the outcomes are always different. Hence $a'\oplus b'=1$ and $a''\oplus b''=1$, and

$$
a_y\oplus b_x=(a'\oplus b')\oplus(a''\oplus b'')=1\oplus1=0 .
$$

:::

The singlet state is obtained from an EPR pair by local operations, so only two EPR pairs and no communication are needed.

::: {#fig-magic-square-game-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\foreach \r/\a/\b/\c in {1/{XX}/{YZ}/{ZY}, 2/{YY}/{ZX}/{XZ}, 3/{ZZ}/{XY}/{YX}} {
  \node[box] at (0,-\r) {\a}; \node[box] at (1.3,-\r) {\b}; \node[box] at (2.6,-\r) {\c};
}
\node[lab] at (3.9,-1) {$\prod=+I$}; \node[lab] at (3.9,-2) {$\prod=+I$}; \node[lab] at (3.9,-3) {$\prod=+I$};
\node[lab] at (0,-3.9) {$-I$}; \node[lab] at (1.3,-3.9) {$-I$}; \node[lab] at (2.6,-3.9) {$-I$};
\end{tikzpicture}
\end{center}
```

The Pauli table (each entry $PQ$ means $P\otimes Q$): rows multiply to $+I$, columns to $-I$.

:::
