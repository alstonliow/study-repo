::: {.problem #prob-dewolfqc-13-q1 origin="external" source="dewolfqc-13-q1"}
The following problem is a decision version of the factoring problem:
> Given positive integers $N$ and $k$, decide if $N$ has a prime factor $p\in\{k,\ldots,N-1\}$.

Show that if you can solve this decision problem efficiently (i.e., in time polynomial in the input-length $n=\lceil \log N\rceil$),
then you can also find the prime factors of $N$ efficiently.
:::

::: {.problem #prob-dewolfqc-13-q3 origin="external" source="dewolfqc-13-q3"}
This exercise shows how to use $\mathbf{BQP}$-algorithms as subroutines in other $\mathbf{BQP}$-algorithms.

(a) Suppose $L$ is a language in $\mathbf{BQP}$. Let $f$ be the corresponding Boolean function, so $f(x)=1$ iff $x\in L$. Show that there is a $w\leq\mathrm{poly}(n)$ and a polynomial-size quantum circuit $U$ that implements the following map for all $x\in\{0,1\}^n$:
\[
|x,0^{w+1}\rangle  \mapsto \sqrt{p}|x,f(x)\rangle |\phi(x)\rangle  + \sqrt{1-p}|x,1-f(x)\rangle |\psi(x)\rangle,
\]
where $p\geq 1-\exp(-n)$, and $|\phi(x)\rangle $ and $|\psi(x)\rangle $ are states of the $w$-qubit workspace.

(b) Show that there is a polynomial-size quantum circuit $V$ that (when restricted to the subspace of input states  where the workspace qubits are $|0\rangle $) is $\exp(-n)$-close in operator norm to the following unitary:
\[
O_f: |x,b,0^w\rangle  \mapsto|x,b\oplus f(x),0^w\rangle,
\]
for all $x\in\{0,1\}^n$ and $b\in\{0,1\}$.

(c) Suppose $L$ is a language in $\mathbf{BQP}$, and you have a polynomial-size quantum circuit for another language $L'$ that uses queries to the language $L$ (i.e., applications of the unitary $O_f$). Show that the language $L'$ is also in $\mathbf{BQP}$: there is a polynomial-size quantum circuit for $L'$ that doesn't need queries to $L$.
:::

::: {.problem #prob-dewolfqc-13-q5 origin="external" source="dewolfqc-13-q5"}
Consider the following computational problem, called the ``entanglement-detection problem'': given a classical description of a polynomial-sized quantum circuit $C$ (say with $H$, $T$ and CNOT gates), decide whether the $(n+1)$-qubit state $C|0^{n+1}\rangle $ is entangled, where you think of the first $n$ qubits as ``Alice'' and the last qubit as ``Bob''. Show that if you can efficiently (i.e., in time polynomial in the length of the input, which is the number of bits used in the description of $C$) solve this decision problem on a classical computer, then you can efficiently solve every problem in $\mathbf{NP}$ on a classical computer.
:::
