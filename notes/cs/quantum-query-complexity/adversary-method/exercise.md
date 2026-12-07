::: {.problem #prob-dewolfqc-11-q7 origin="external" source="dewolfqc-11-q7"}
Let $f$ be the $N$-bit Majority function, which is 1 if its input $x\in\{0,1\}^N$ has Hamming weight $>N/2$, and 0 if the input has Hamming weight $\leq N/2$ (assume $N$ is even).

(a) Prove that $deg(f)\geq N/2$. What does this imply for the query complexity of exact quantum algorithms that compute majority?

(b) Use the adversary method to show that every bounded-error quantum algorithm for computing Majority, needs $\Omega(N)$ queries. Be explicit about what relation $R$ you're using, and about the values of the parameters $m_0,m_1,\ell_0,\ell_1$.
:::

::: {.problem #prob-dewolfqc-11-q8 origin="external" source="dewolfqc-11-q8"}
Let $k$ be an odd natural number, $N=k^2$, and define the Boolean function $f:\{0,1\}^N\to\{0,1\}$ as the $k$-bit majority of $k$ separate $k$-bit OR functions. In other words, the $N$-bit input is $x=x^{(1)}\ldots x^{(k)}$ with $x^{(i)}\in\{0,1\}^k$ for each $i\in[k]$, and $f(x)$ is the majority value of the $k$ bits $\mathrm{OR}(x^{(1)}),\ldots,\mathrm{OR}(x^{(k)})$. Use the adversary method to prove that computing this $f$ with error probability $\leq 1/3$ requires $\Omega(N^{3/4})$ quantum queries. Be explicit about what relation $R$ you're using, and about the values of the parameters $m_0,m_1,\ell_0,\ell_1$.
:::

::: {.problem #prob-dewolfqc-11-q9 origin="external" source="dewolfqc-11-q9"}
This question is about the quantum complexity of inverting a permutation, which is an important problem in cryptography.
Let $N$ be a power of 2 and $S=\{0,\ldots,N-1\}$.
Let $x\in S^N$ correspond to a permutation on $S$, meaning that each $j\in S$ occurs exactly once as an entry of $x$ (so the map $i\mapsto x_i$ is a permutation). Suppose we can query $x$, i.e., we have a unitary $O_x$ that maps $|i,j\rangle \to|i,x_i+j\text{ mod }N\rangle $ for all $i,j\in S$, and we can also apply $O_x^{-1}$.

(a) Show how we can find the unique index $i\in S$ for which $x_i=0$, with success probability $\geq 2/3$, using $O(\sqrt{N})$ queries to $O_x$ and $O_x^{-1}$.

(b) The adversary lower bound of Section @sec-cs-quantum-query-complexity-adversary-method still works with the following modifications:
(1) the $x$'s and $y$'s are not binary strings, but strings over a larger alphabet, such as $S$, and (2) let $\ell_{x,i}$ be the number of $y\in Y$ such that $(x,y)\in R$ and $x_i\neq y_i$; $\ell_{y,i}$ be the number of $x\in X$ such that $(x,y)\in R$ and $x_i\neq y_i$; and $\ell_{\max}=\max\{\ell_{x,i}\cdot\ell_{y,i}: (x,y)\in R, i\in \{0,\ldots,N-1\}, x_i\neq y_i\}$.

In this case the quantum query lower bound is $\Omega(\sqrt{m_0m_1/\ell_{\max}})$. You may assume this without proof.

Use this strengthened adversary bound to show a lower bound of $\Omega(\sqrt{N})$ quantum queries for computing the task of part (a).
:::

::: {.problem #prob-dewolfqc-11-q10 origin="external" source="dewolfqc-11-q10"}
Consider the *sorting* problem: there are $N$ numbers $a_1,\ldots,a_N$
and we want to sort these. We can only access the numbers by making
*comparisons*. A comparison is similar to a black-box query:
it takes 2 indices $i,j$ as input and outputs whether $a_i<a_j$ or not.
The output of a sorting algorithm should be the list of $N$ indices,
sorted in increasing order.
It is known that for classical computers,
$N\log(N) + O(N)$ comparisons are necessary
and sufficient for sorting. Prove that a quantum algorithm needs
at least $\Omega(N)$ comparisons for sorting, even if it is allowed an error probability $\leq 1/3$.
:::

::: {.problem #prob-dewolfqc-11-q11 origin="external" source="dewolfqc-11-q11"}
Consider a total Boolean function $f:\{0,1\}^N\rightarrow\{0,1\}$. Given an input $x\in\{0,1\}^N$ and subset $B\subseteq\{0,\ldots,N-1\}$ of indices of variables, let $x^B$ denote the $N$-bit input obtained from $x$ by flipping all bits $x_i$ whose index $i$ is in $B$.
The *block sensitivity* $bs(f,x)$ of $f$ at input $x$, is the maximal integer $k$ such that there exist disjoint sets $B_1,\ldots,B_k$ satisfying $f(x)\neq f(x^{B_i})$ for all $i\in[k]$.
The *block sensitivity* $bs(f)$ of $f$ is $\max_{x\in\{0,1\}^N} bs(f,x)$.

(a) Show that the bounded-error quantum query complexity of $f$ is $\Omega(\sqrt{bs(f)})$.

(b) It is known that for every total Boolean function $f$, there is a classical deterministic algorithm that computes it using $O(bs(f)^3)$ many queries. What can you conclude from this and part (a) about the relation between deterministic and quantum query complexity for total functions?
:::

::: {.problem #prob-dewolfqc-11-q12 origin="external" source="dewolfqc-11-q12"}
In this exercise we will derive the quantum lower bound for the search problem in a self-contained way, without using the polynomial or adversary method (this exercise uses what is called the ``hybrid method'').

    Let $N=2^n$. Consider an input $x\in\{0,1\}^N$ that we can query. Assume $x$ has Hamming weight 0 or 1, and suppose we would like to find the unique solution to the search problem (if a solution exists). Let $\cal A$ be any $T$-query quantum algorithm for this. Suppose for simplicity that the algorithm acts on only $n$ qubits (so there are no auxiliary qubits), and ${\cal A}=U_TO_{x,\pm}U_{T-1}O_{x,\pm}\cdots U_1O_{x,\pm}U_0$, so $\cal A$ interleaves phase-queries to $x$ and unitaries that are independent of $x$. The initial state is $|0^n\rangle $. Let $|\psi^t_x\rangle $ denote the $n$-qubit state right after applying $U_t$, when we run $\cal A$ on input $x$, so the final state is $|\psi_x^T\rangle $. Let $e_i\in\{0,1\}^N$ be the input that has a 1 only at position $i$. Assume the algorithm $\cal A$ is successful in finding the right solution $i$ after $T$ queries in the following sense: $\norm{|\psi_{e_i}^T\rangle -|i\rangle }\leq 1/4$ and $\norm{|\psi_{0^N}^T\rangle -|i\rangle }\geq 3/4$ for all $i\in\{0,\ldots,N-1\}$ (note that the basic Grover algorithm is an example of such an $\cal A$).

(a) Consider the run of algorithm $\cal A$ on input $x=0^N$, and for $t\in\{0,\ldots,T-1\}$ let the amplitudes $\alpha_{t,i}$ be such that $|\psi_{0^N}^t\rangle =\sum_{i=0}^{N-1}\alpha_{t,i}|i\rangle $.
      Prove that $\norm{|\psi^1_{0^N}\rangle  - |\psi^1_{e_i}\rangle }\leq 2|\alpha_{0,i}|$, for all $i\in\{0,\ldots,N-1\}$.

(b) Prove that $\norm{|\psi^T_{0^N}\rangle  - |\psi^T_{e_i}\rangle }\leq 2\sum_{t=0}^{T-1}|\alpha_{t,i}|$, for all $i\in\{0,\ldots,N-1\}$.

(c) Prove that $1/2\leq \norm{|\psi^T_{0^N}\rangle  - |\psi^T_{e_i}\rangle }$, for all $i\in\{0,\ldots,N-1\}$.

(d) Prove that $T\geq \sqrt{N}/4$.
:::
