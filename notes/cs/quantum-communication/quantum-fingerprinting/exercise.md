::: {.problem #prob-dewolfqc-16-q8 origin="external" source="dewolfqc-16-q8"}
Consider an error-correcting code $C:\{0,1\}^n\rightarrow\{0,1\}^N$ where $N=O(n)$, $N$ is a square, and any two distinct codewords are
at Hamming distance $d(C(x),C(y))\in[0.49N,0.51N]$ (such codes exist, but you don't have to prove that).

(a) View the codeword $C(x)$ as a $\sqrt{N}\times\sqrt{N}$ matrix.
Show that if you choose a row index  uniformly at random and choose a column index uniformly at random, then the unique index $i$ where these row and column intersect, is uniformly distributed over $i\in\{1,\ldots,N\}$.

(b) Give a classical bounded-error SMP-protocol for the equality problem where Alice and Bob each send $O(\sqrt{n})$ bits to the Referee.
:::

::: {.problem #prob-dewolfqc-16-q9 origin="external" source="dewolfqc-16-q9"}
Alice and Bob want to solve the equality problem on $n$-bit inputs $x$ and $y$ (i.e., decide whether $x=y$). They do not share randomness or entanglement but can use local (private) randomness.

(a) Fix a prime number $p\in[3n,6n]$, then the set $\mathbb{F}_p$ of integers modulo $p$ is a finite field (i.e., it has a well-defined addition and multiplication).
For $x=(x_0,\ldots,x_{n-1})\in\{0,1\}^n$, define the univariate polynomial $P_x:\mathbb{F}_p\to\mathbb{F}_p$ of degree $<n$ as $P_x(t)=\sum_{i=0}^{n-1} x_i t^i$ (note that the $n$ bits of $x$ are used as coefficients here, not as the argument of the polynomial). Show that for distinct $n$-bit strings $x$ and $y$, we have
$\Pr_{t\in\mathbb{F}_p}[P_x(t)=P_y(t)]\leq 1/3$, where the probability is taken over a uniformly random $t\in\mathbb{F}_p$.

(b) Use (a) to give a classical communication protocol where Alice sends an $O(\log n)$-bit message to Bob, and Bob can decide whether $x=y$ with success probability $\geq 2/3$.

(c) Use (a) to give a quantum fingerprinting scheme $x\mapsto|\phi_x\rangle$, where quantum state $|\phi_x\rangle$ has $O(\log n)$ qubits, and $|\langle \phi_x|\phi_y\rangle|\in[0,1/3]$ for all distinct $n$-bit strings $x$ and $y$ (prove the latter property explicitly, it's not enough to write down only the states).
:::
