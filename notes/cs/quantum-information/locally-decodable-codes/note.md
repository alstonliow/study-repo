---
title: "Locally Decodable Codes"
sources: [dewolfqc-15]
requires: [math/probability/random-variables/indicator-variables]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 15 (Lower bounds on locally decodable codes: definition, Hadamard code, normal form), in our own wording. The normal-form fact is cited, not proved. -->

An ordinary error-correcting code must be decoded as a whole even if we want a single bit of the message; for a huge database that is wasteful, and encoding small blocks separately fails because a small well-placed burst of noise would erase a whole block. Locally decodable codes keep the noise tolerance and let us read single bits with a few queries.

::: {#def-ldc .definition name="Locally decodable code"}

A map $C:\{0,1\}^n\to\{0,1\}^N$ is a *$(q,\delta,\varepsilon)$-locally decodable code* (LDC) if there is a randomised classical algorithm $A$ such that

1. $A$ makes at most $q$ queries to the $N$-bit string $y$ it is given, and
2. for every $x\in\{0,1\}^n$, every $i\in[n]$ and every $y\in\{0,1\}^N$ with Hamming distance $d(C(x),y)\le\delta N$, we have $\Pr[A^y(i)=x_i]\ge\frac12+\varepsilon$.

:::

Here $\delta$ is the fraction of corrupted codeword bits, $\varepsilon$ the advantage over guessing, and $A^y(i)$ means that $A$ knows the index $i$ and has oracle access to $y$. The question is the tradeoff between the length $N$ and the number of queries $q$, which is poorly understood: for $q=1$ no LDC exists for large $n$; for $q=3$ the best construction has $N=2^{2^{O(\sqrt{\log n})}}$ while the best lower bound is about $n^3$; only for $q=2$ is the answer known (@sec-cs-quantum-information-ldc-lower-bound).

::: {#def-hadamard-code .definition name="Hadamard code"}

The *Hadamard code* maps $x\in\{0,1\}^n$ to the string of length $N=2^n$ with entries $C(x)_z=x\cdot z \bmod 2$ for all $z\in\{0,1\}^n$, in lexicographic order of $z$.

:::

For $n=2$ and $x=10$ the codeword is $(x\cdot00,x\cdot01,x\cdot10,x\cdot11)=0011$.

::: {#thm-hadamard-ldc .theorem name="The Hadamard code is a 2-query LDC"}

The Hadamard code is a $(2,\delta,\frac12-2\delta)$-locally decodable code of length $2^n$.

:::

::: {.proof}

1. On input $i$ the decoder chooses $z\in\{0,1\}^n$ uniformly at random, queries $y_z$ and $y_{z\oplus e_i}$ (where $e_i$ flips only bit $i$) and outputs $y_z\oplus y_{z\oplus e_i}$.

2. Both $z$ and $z\oplus e_i$ are individually uniform on $\{0,1\}^n$, so each queried position is corrupted with probability at most $\delta$. By the union bound both are uncorrupted with probability at least $1-2\delta$.

3. If both are uncorrupted the output is correct, since

$$
C(x)_z\oplus C(x)_{z\oplus e_i}=(x\cdot z)\oplus\big(x\cdot(z\oplus e_i)\big)=x\cdot e_i=x_i .
$$

4. Hence $\Pr[A^y(i)=x_i]\ge1-2\delta=\frac12+(\frac12-2\delta)$.

:::

The Hadamard code is the best possible for two queries up to constants in the exponent. The proof of that goes through a normal form for decoders.

::: {#thm-ldc-normal-form .theorem name="Normal form of LDC decoders (Katz–Trevisan and folklore)"}

Let $C$ be a $(q,\delta,\varepsilon)$-LDC. For each $i\in[n]$ there is a set $\mathcal M_i$ of $\Omega(\delta\varepsilon N/q^2)$ pairwise disjoint tuples $t$ of at most $q$ indices from $[N]$, together with a bit $a_{i,t}$ for every $t\in\mathcal M_i$, such that

$$
\Pr_{x\in\{0,1\}^n}\Big[\,x_i=a_{i,t}\oplus\sum_{j\in t}C(x)_j\Big]\ \ge\ \frac12+\Omega\big(\varepsilon/2^q\big)
$$

for each $t\in\mathcal M_i$. So to decode $x_i$ from $C(x)$ one can query a uniformly random tuple $t\in\mathcal M_i$ and output $a_{i,t}\oplus\sum_{j\in t}C(x)_j$.

:::

This is cited here (the proof is classical and uses only the definition). The Hadamard decoder above already has this form: $\mathcal M_i$ consists of the $2^{n-1}$ disjoint pairs $\{z,z\oplus e_i\}$ with $a_{i,t}=0$, and the probability is $1$.
