::: {.problem #prob-dewolfqc-3-q1 origin="external" source="dewolfqc-3-q1"}
Give the projectors of the $2^n$-outcome projective measurement that is applied to the whole $2n$-qubit state in Simon's algorithm right after the query.
:::

::: {.problem #prob-dewolfqc-3-q2 origin="external" source="dewolfqc-3-q2"}
Analyze the different steps of Simon's algorithm if $s=0^n$ (so all $x_i$-values are distinct), and show that the final output $j$ is uniformly distributed over $\{0,1\}^n$.
:::

::: {.problem #prob-dewolfqc-3-q3 origin="external" source="dewolfqc-3-q3"}
Suppose we run Simon's algorithm on the following input $x$ (with $N=8$ and hence $n=3$):

$x_{000}=x_{111}=000$\
$x_{001}=x_{110}=001$\
$x_{010}=x_{101}=010$\
$x_{011}=x_{100}=011$

Note that $x$ is 2-to-1 and $x_i=x_{i\oplus 111}$ for all $i\in\{0,1\}^3$, so $s=111$.

(a) Give the starting state of Simon's algorithm.

(b) Give the state after the first Hadamard transforms on the first $3$ qubits.

(c) Give the state after applying the oracle query.

(d) Give the state after measuring the second register
(suppose the measurement gave $|001\rangle$).

(e) Using $H^{\otimes n}|i\rangle=\frac{1}{\sqrt{2^n}}\sum_{j\in\{0,1\}^n}(-1)^{i\cdot j}|j\rangle$,
give the state after the final Hadamards.

(f) Why does a measurement of the first 3 qubits of
the final state give information about $s$?

(g) Suppose the first run
of the algorithm gives $j=011$ and a second run gives $j=101$.
Show that, assuming $s\neq 000$, those two runs of the algorithm already determine $s$.
:::

::: {.problem #prob-dewolfqc-3-q4 origin="external" source="dewolfqc-3-q4"}
Consider the following generalization of Simon's problem:
the input is $x=(x_0,\ldots,x_{N-1})$, with $N=2^n$ and $x_i\in\{0,1\}^n$, with the property that there is some unknown *subspace* $V\subseteq\{0,1\}^n$ (where $\{0,1\}^n$ is the vector space of $n$-bit strings with entrywise addition modulo 2)
such that $x_i=x_j$ iff there exists a $v\in V$ such that $i=j\oplus v$.
The usual definition of Simon's problem corresponds to the case of 1-dimensional subspace $V=\{0,s\}$. 

Show that one run of the circuit of the main subroutine in Simon's algorithm now produces a $j\in\{0,1\}^n$ that is orthogonal to the whole subspace (i.e., $j\cdot v=0$ mod 2 for every $v\in V$).
:::

::: {.problem #prob-dewolfqc-3-q5 origin="external" source="dewolfqc-3-q5"}
Let $f:\{0,1\}^n\to\{0,1\}^{n-1}$ be a 2-to-1 function, meaning that every $y\in\{0,1\}^{n-1}$ has exactly two distinct pre-images $x,x'\in\{0,1\}^n$.
Suppose there is an efficient quantum circuit (i.e., with number of elementary gates that's polynomial in $n$) to compute $f$, but no efficient circuit that can produce from given $x\in\{0,1\}^n$ an $x'\neq x$ such that $f(x)=f(x')$.

Show how a quantum computer can efficiently generate a uniformly random $y\in\{0,1\}^{n-1}$ and an associated $n$-qubit state $|\phi_y\rangle$ such that:\
(1) when asked, from $|\phi_y\rangle$ you can efficiently generate an $x$ such that $f(x)=y$;\
and\
(2) when asked, you can efficiently sample uniformly from the set\
$\{a\in\{0,1\}^n : a\cdot (x\oplus x')=0\text{ mod }2\}$, where $x$ and $x'$ are the two pre-images of $y$.\
*Comment:* After having generated $y$ and $|\phi_y\rangle$, you should give an algorithm that can do task (1) and another algorithm that can do task (2), but not necessarily an algorithm that can do both task (1) and (2) simultaneously (since doing task (1) might affect the state in a way that makes it impossible to do task (2), and vice versa). This problem may look arbitrary but was recently used to design an efficient protocol through which a *classical* computer can efficiently verify that a quantum computer works as intended.
:::

::: {.problem #prob-dewolfqc-3-q6 origin="external" source="dewolfqc-3-q6"}
(a) Suppose $x$ is an $N$-bit string.
What happens if we apply a Hadamard transform to each qubit of the $N$-qubit state $\displaystyle\frac{1}{\sqrt{2^N}}\sum_{y\in\{0,1\}^N}(-1)^{x\cdot y}|y\rangle$?

(b) Give a quantum algorithm that uses $T$ queries to $N$-bit string $x$, and that maps $|y\rangle\mapsto (-1)^{x\cdot y}|y\rangle$
for every $y\in\{0,1\}^N$ that contains at most $T$ 1s (i.e., for every $y$ of Hamming weight $\leq T$).
You can argue on a high level, no need to write out circuits in detail.

(c) Give a quantum algorithm that with high probability outputs $x$, using at most $N/2+2\sqrt{N}$ queries to $x$.

(d) Argue that a classical algorithm needs at least $N$ queries in order to have success probability $>1/2$ of outputting the correct $x$.
:::

::: {.problem #prob-dewolfqc-7-q13 origin="external" source="dewolfqc-7-q13"}
This exercise is about reducing the error probability in Simon's algorithm (@sec-cs-quantum-algorithms-simon) to 0.

(a) Suppose we already have $k\leq n-2$ linearly independent strings $j_1,\ldots,j_k\in\{0,1\}^n$ that are orthogonal to the hidden string $s$ (i.e., $j_\ell\cdot s=0$ mod 2, for all $\ell\in\{1,\ldots,k\}$). Let $V$ be the subspace of $2^k$ strings that they span (with bitwise addition mod 2).
In the setting of Simon's problem, give a quantum algorithm that uses $O(1)$ queries and *with probability 1* outputs some $j\not\in V$ such that $j\cdot s=0$ mod 2. You don't need to write out the circuit fully, but be precise about what you're applying, what the different components are etc.

(b) Give a quantum algorithm that finds $s$ with probability 1, using $O(n)$ queries.
:::
