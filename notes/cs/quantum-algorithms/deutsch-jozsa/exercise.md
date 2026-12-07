::: {.problem #prob-dewolfqc-2-q12 origin="external" source="dewolfqc-2-q12"}
Give a randomized classical algorithm (i.e., one that can flip coins
during its operation) that makes only two queries to $x$, and decides
the Deutsch-Jozsa problem with success probability at least 2/3 on every possible input.
A high-level description is enough, no need to write out the classical circuit.
:::

::: {.problem #prob-dewolfqc-2-q13 origin="external" source="dewolfqc-2-q13"}
Let $N=2^n$. Suppose our $N$-bit input $x$ satisfies the following promise:\
either (1) the first $N/2$ bits of $x$ are all 0 and the second $N/2$ bits are all 1; or (2) the number of 1s in the first half of $x$ plus the number of 0s in the second half, equals $N/2$.
Modify the Deutsch-Jozsa algorithm to efficiently distinguish these two cases (1) and (2).
:::
