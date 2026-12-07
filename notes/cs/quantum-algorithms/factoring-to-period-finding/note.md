---
title: "Reduction from Factoring to Period-Finding"
sources: [dewolfqc-5]
requires: [math/discrete/number-theory/chinese-remainder-theorem, math/algebra/group-basics/cyclic-groups, math/discrete/number-theory/modular-exponentiation]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 5 (Factoring; Reduction from factoring to period-finding), in our own wording. The source quotes the success probability of the reduction from Nielsen and Chuang; the proof below via the Chinese Remainder Theorem is our own write-up of that argument. -->

Shor's insight is that factoring reduces to finding the period of modular exponentiation, and that period-finding is what a quantum computer is good at. RSA (@sec-math-discrete-number-theory-rsa) is secure if factoring is hard, so an efficient factoring algorithm breaks it.

::: {#def-period-finding .definition name="Period-finding problem"}

Given $f:\mathbb N\to\{0,\dots,N-1\}$ with an unknown $r\in\{1,\dots,N\}$ such that $f(a)=f(b)$ iff $a\equiv b\pmod r$, find $r$.

:::

Computing $f(0),f(1),\dots$ until the value $f(0)$ repeats is not efficient: $r$ may be exponentially large in the bit length of the inputs to $f$. The quantum algorithm of @sec-cs-quantum-algorithms-shor-period-finding is efficient in $\log N$.

::: {#def-factoring-reduction .definition name="Factoring via the order of a random element"}

To find a nontrivial factor of an integer $N>1$ one may assume $N$ is odd and not a prime power (a classical algorithm handles even numbers and prime powers). Then:

1. Pick $x\in\{2,\dots,N-1\}$ uniformly at random and compute $\gcd(x,N)$ by the Euclidean algorithm. If it is $>1$, it is a nontrivial factor; stop.
2. Otherwise $x\in\mathbb Z_N^*$. Let $r$ be its *order*, the least $r>0$ with $x^r\equiv1\pmod N$ (@def-element-order), i.e. the period of $f(a)=x^a\bmod N$.
3. If $r$ is even and $x^{r/2}\not\equiv-1\pmod N$, output $\gcd(x^{r/2}+1,N)$ and $\gcd(x^{r/2}-1,N)$; otherwise start again with a new $x$.

:::

::: {#fig-factoring-to-period-finding-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[hl cell] (0.0,0) rectangle (1.0,0.8);
\node[lab] at (0.5,0.4) {$1$};
\node[lab, note] at (0.5,-0.3) {$0$};
\draw[cell frame] (1.0,0) rectangle (2.0,0.8);
\node[lab] at (1.5,0.4) {$7$};
\node[lab, note] at (1.5,-0.3) {$1$};
\draw[cell frame] (2.0,0) rectangle (3.0,0.8);
\node[lab] at (2.5,0.4) {$4$};
\node[lab, note] at (2.5,-0.3) {$2$};
\draw[cell frame] (3.0,0) rectangle (4.0,0.8);
\node[lab] at (3.5,0.4) {$13$};
\node[lab, note] at (3.5,-0.3) {$3$};
\draw[hl cell] (4.0,0) rectangle (5.0,0.8);
\node[lab] at (4.5,0.4) {$1$};
\node[lab, note] at (4.5,-0.3) {$4$};
\draw[cell frame] (5.0,0) rectangle (6.0,0.8);
\node[lab] at (5.5,0.4) {$7$};
\node[lab, note] at (5.5,-0.3) {$5$};
\draw[cell frame] (6.0,0) rectangle (7.0,0.8);
\node[lab] at (6.5,0.4) {$4$};
\node[lab, note] at (6.5,-0.3) {$6$};
\draw[cell frame] (7.0,0) rectangle (8.0,0.8);
\node[lab] at (7.5,0.4) {$13$};
\node[lab, note] at (7.5,-0.3) {$7$};
\draw[hl cell] (8.0,0) rectangle (9.0,0.8);
\node[lab] at (8.5,0.4) {$1$};
\node[lab, note] at (8.5,-0.3) {$8$};
\node[lab, note, anchor=east] at (-0.2,-0.3) {$a$};
\node[lab, note, anchor=east] at (-0.2,0.4) {$7^a\bmod15$};
\end{tikzpicture}
\end{center}
```

$f(a)=7^a\bmod15$ has period $r=4$. Then $x^{r/2}=49\equiv4$, and $\gcd(4+1,15)=5$, $\gcd(4-1,15)=3$ factor $15$.

:::

::: {#thm-factoring-reduction .theorem name="Correctness of the reduction"}

If $r$ is even and $x^{r/2}\not\equiv-1\pmod N$, both $\gcd(x^{r/2}\pm1,N)$ are nontrivial factors of $N$. Moreover, for $N$ odd with at least two distinct prime factors, a uniformly random $x\in\mathbb Z_N^*$ satisfies these two conditions with probability at least $\frac12$.

:::

::: {.proof}

1. *Factors.* From $x^r\equiv1$ we get $(x^{r/2}-1)(x^{r/2}+1)\equiv0\pmod N$. Neither factor is divisible by $N$: $x^{r/2}\not\equiv1$ because $r$ is the least exponent, and $x^{r/2}\not\equiv-1$ by assumption. So $N$ divides the product but neither factor; a factor coprime to $N$ would force $N$ to divide the other. Hence each gcd is $>1$, and $<N$ since $N$ divides neither number.

2. *Probability.* Write $N=p_1^{a_1}\cdots p_k^{a_k}$ with $k\ge2$ distinct odd primes. By the Chinese Remainder Theorem (@thm-crt) a uniformly random $x\in\mathbb Z_N^*$ corresponds to independent uniformly random $x_i\in\mathbb Z_{p_i^{a_i}}^*$. Let $r_i$ be the order of $x_i$, and $d_i$ the exponent of $2$ in $r_i$; the order of $x$ is $r=\mathrm{lcm}(r_i)$, so $v_2(r)=\max_id_i$.

3. *Failure forces equal $d_i$.* If $r$ is odd, all $d_i=0$. If $r$ is even and $x^{r/2}\equiv-1\pmod N$, then $x_i^{r/2}\equiv-1\ne1$ for every $i$, so $r_i\nmid r/2$ although $r_i\mid r$, which means $d_i=v_2(r)$ for all $i$. In both cases all $d_i$ are equal.

4. *That has probability at most $\frac12$.* The group $\mathbb Z_{p^a}^*$ is cyclic of even order $\varphi=2^tu$, $u$ odd, $t\ge1$ (a standard fact). In a cyclic group of order $\varphi$ the proportion of elements whose order has 2-exponent $d$ is $2^{d-1}/2^t$ for $1\le d\le t$ and $2^{-t}$ for $d=0$; the largest value is $\frac12$. So for any fixed $x_2,\dots,x_k$, the probability over $x_1$ that $d_1$ equals the common value of the others is at most $\frac12$.

5. Hence the failure probability is at most $\frac12$.

:::

So an expected two random choices of $x$ suffice, and each is checked efficiently. An algorithm that finds $r$ in time polynomial in $\log N$ therefore factors $N$ in the same time.

Evaluating $f(a)=x^a\bmod N$ for $n$-bit numbers is the square-and-multiply method of @def-binary-square-and-multiply-exponentiation, at cost $O(n^2\log n\log\log n)$ with fast integer multiplication (@prp-fastexpcost). Together with the $O(n^2)$ quantum Fourier transform this gives the total cost of Shor's algorithm, slightly worse than quadratic in $n=\log N$.
