::: {.problem #prob-dewolfqc-17-q4 origin="external" source="dewolfqc-17-q4"}
Give a classical strategy using shared randomness for the CHSH game, such that Alice and Bob
win the game with probability at least 3/4 for every possible input $x,y$ (note the order of quantification:
the same strategy has to work for every $x,y$).
:::

::: {.problem #prob-dewolfqc-17-q7 origin="external" source="dewolfqc-17-q7"}
This question examines how well the best quantum protocol can do for CHSH (resulting in the so-called ``Tsirelson bound'').

  Consider a protocol where Alice and Bob share a $2k$-qubit state $|\psi\rangle=|\psi\rangle_{AB}$ with $k$ qubits for Alice and $k$ for Bob (the state can be arbitrary and need not consist of EPR-pairs). Alice has two possible $\pm 1$-valued observables
  $A_0$ and $A_1$, and Bob has two possible $\pm 1$-valued observables $B_0$ and $B_1$. Each of these observables acts on $k$ qubits. On inputs $x\in\{0,1\}$ and $y\in\{0,1\}$, respectively, Alice measures her half of $|\psi\rangle$ with $A_x$ and outputs the resulting sign $a\in\{+1,-1\}$, and Bob measures his half of $|\psi\rangle$ with $B_y$ and outputs the resulting sign $b$.  Note that we treat the output bits as signs instead of 0/1 now.  However, the winning condition is the same: the AND of the input bits should equal the parity (XOR) of the output bits. So Alice and Bob *win* the game if $(-1)^{xy}=ab$. 

(a) Show that the expected value of the product $ab$ on inputs $x,y$ is $\langle \psi|A_x\otimes B_y|\psi\rangle$ (this is the same as $\mathrm{Tr}\left[(A_x\otimes B_y)|\psi\rangle\langle \psi|\right]$).

(b) Define $2k$-qubit operator $C=A_0\otimes B_0 + A_0\otimes B_1 + A_1\otimes B_0 - A_1\otimes B_1$.
Show that the winning probability of the protocol (averaged over all 4 inputs pairs $x,y$) is $\frac{1}{2}+\frac{1}{8}\langle \psi|C|\psi\rangle$.

(c) Show that $C^2=4I+(A_0A_1-A_1A_0)\otimes(B_1B_0-B_0B_1)$, where $I$ is the $2k$-qubit identity matrix.

(d) Show that $\langle \psi|C|\psi\rangle\leq \sqrt{8}$.

(e) What can you conclude about the best-possible winning probability among all possible quantum protocols for CHSH?
:::
