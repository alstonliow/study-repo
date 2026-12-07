::: {.problem #prob-dewolfqc-11-q1 origin="external" source="dewolfqc-11-q1"}
Consider a function $f:\{0,1\}^N\to\mathbb{R}$. Show that this function can be represented by an $N$-variate multilinear polynomial of degree $\leq N$, and that this representation is unique.
:::

::: {.problem #prob-dewolfqc-11-q2 origin="external" source="dewolfqc-11-q2"}
Consider a 2-bit input $x=x_0x_1$ with phase-oracle $O_{x,\pm}:|i\rangle \mapsto(-1)^{x_i}|i\rangle $.
Write out the final state of the following 1-query quantum algorithm: $HO_{x,\pm}H|0\rangle $.
Give a degree-2 polynomial $p(x_0,x_1)$ that equals the probability that this algorithm outputs 1 on input $x$.
What function does this algorithm compute?
:::

::: {.problem #prob-dewolfqc-11-q3 origin="external" source="dewolfqc-11-q3"}
Consider polynomial $p(x_0,x_1)=0.3+0.4x_0+0.5x_1$, which approximates the 2-bit OR function.
Write down the symmetrized polynomial $q(x_0,x_1)=\frac{1}{2}(p(x_0,x_1)+p(x_1,x_0))$.
Give a single-variate polynomial $r$ such that $q(x)=r(|x|)$ for all $x\in\{0,1\}^2$.
:::

::: {.problem #prob-dewolfqc-11-q4 origin="external" source="dewolfqc-11-q4"}
Let $f$ be the $N$-bit Parity function, which is 1 if its input $x\in\{0,1\}^N$ has odd Hamming weight, and 0 if the input has even Hamming weight (assume $N$ is an even number).

(a) Give a quantum algorithm that computes Parity with success probability 1 on every input $x$,
using $N/2$ queries.

(b) Show that this is optimal, even for quantum algorithms that have error probability $\leq 1/3$ on every input
:::

::: {.problem #prob-dewolfqc-11-q5 origin="external" source="dewolfqc-11-q5"}
Suppose we have a $T$-query quantum algorithm that computes the $N$-bit AND function with success probability 1 on all inputs $x\in\{0,1\}^N$.
In Section @sec-cs-quantum-query-complexity-polynomial-method we showed that such an algorithm has $T\geq N/2$ (we showed it for OR, but the same argument works for AND).
Improve this lower bound to $T\geq N$.
:::

::: {.problem #prob-dewolfqc-11-q6 origin="external" source="dewolfqc-11-q6"}
Consider the following 3-bit function $f:\{0,1\}^3\rightarrow\{0,1\}$:

$f(x_0,x_1,x_2)=1$ if $x_0=x_1=x_2$, and $f(x_0,x_1,x_2)=0$ otherwise

(a) How many queries does a classical deterministic algorithm need to compute $f$? Explain your answer.

(b) Give a quantum algorithm that computes $f$ with success probability 1 using 2 queries.

(c) Show that 2 queries is optimal: there is no quantum algorithm that computes $f$ with success probability 1 using only 1 query.
:::

::: {.problem #prob-dewolfqc-11-q13 origin="external" source="dewolfqc-11-q13"}
Consider a standard quantum query algorithm: it makes $T$ queries to a string $x\in\{0,1\}^N$, with arbitrary unitaries $U_0,U_1,\ldots,U_T$ (that are independent of $x$) around the queries, and then measures a two-outcome POVM $\{M,I-M\}$ on the final $m$-qubit state $|\psi_x\rangle $.

(a) Show that the probability $P(x)$ of getting the first measurement outcome (on input $x$) is $\langle \psi_x|M|\psi_x\rangle $, and that this can be written as an $N$-variate multilinear polynomial in the bits of $x$ of degree $\leq 2T$.

(b) A *$k$-wise independent distribution* $D$ is a probability distribution over $\{0,1\}^N$, such that for each set $S\subseteq[N]$ of at most $k$ coordinates, the distribution on the $k$-bit substring $x_S=(x_i)_{i\in S}$ is uniformly random (i.e, for each $z\in\{0,1\}^{|S|}$, the probability under distribution $D$ of the event that $x_S=z$, is $1/2^{|S|}$).
  
Show that a $T$-query quantum algorithm cannot distinguish the uniform distribution $U$ on its input $x$ from a $2T$-wise independent distribution $D$ on $x$, in the sense that no matter what binary measurement the algorithm does at the end, the probability of output 1 is the same under $U$ and under $D$.
:::
