---
title: "Block Ciphers, PRPs and PRFs"
sources: [cs255-3, cs255-4, bs-4]
requires: [cs/symmetric-encryption/stream-ciphers]
aliases: [cs/cryptography/block-ciphers-and-prf]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lectures 3–4 and Boneh–Shoup Chapter 4, in our own wording; proofs written out in steps. -->

A stream cipher is used once per key. The workhorse that can be used many times is the block cipher, and the right way to say it behaves randomly is through pseudorandom functions.

::: {#def-block-cipher .definition name="Block cipher"}

A *block cipher* is an efficient family of permutations $E:\mathcal K\times X\to X$ with an efficient inverse $D$, so that for each key $k$ the map $E(k,\cdot)$ is a bijection of the block space $X$ and $D(k,E(k,x))=x$. AES has $X=\{0,1\}^{128}$ and $\mathcal K=\{0,1\}^{128}$, $\{0,1\}^{192}$ or $\{0,1\}^{256}$.

:::

::: {#def-prf .definition name="Pseudorandom function and permutation"}

Let $F:\mathcal K\times X\to Y$ be efficient. Let $\mathrm{Funs}[X,Y]$ be the set of all functions $X\to Y$. $F$ is a *secure PRF* if no efficient adversary $A$ with oracle access can tell $F(k,\cdot)$, for random $k$, from a uniformly random $f\in\mathrm{Funs}[X,Y]$:
$$
\mathrm{Adv}_{\mathrm{PRF}}[A,F]=\bigl|\Pr_k[A^{F(k,\cdot)}=1]-\Pr_f[A^{f}=1]\bigr|\ \text{ is negligible.}
$$
When $F=E$ is a block cipher with $Y=X$, it is a *secure PRP* if the same holds against a random *permutation* $\pi$ of $X$.

:::

A PRF with a large domain is the right abstraction because every use of a block cipher in this subject (encryption modes, MACs) is analysed by first replacing it with a truly random function. The replacement costs a birthday term.

::: {#thm-prp-prf-switching .theorem name="PRP/PRF switching lemma"}

For every adversary $A$ making at most $q$ queries to an oracle, with $N=|X|$,
$$
\bigl|\Pr[A^{\pi}=1]-\Pr[A^{f}=1]\bigr|\le\frac{q(q-1)}{2N},
$$
where $\pi$ is a random permutation and $f$ a random function $X\to X$.

:::

::: {.proof}

1. Without loss of generality $A$ never repeats a query, since a repeat returns a known answer.
2. For $q$ distinct queries, a random function returns $q$ independent uniform values $y_1,\dots,y_q$.
3. A random permutation returns the same distribution of $(y_1,\dots,y_q)$ *conditioned on all $y_i$ being distinct*.
4. So the two experiments agree unless the function outputs collide. By the union bound over the $\binom q2$ pairs, $\Pr[\exists i<j:\ y_i=y_j]\le\binom q2/N=q(q-1)/2N$.
5. Apply the bad-event bound (@thm-bad-event).

:::

So a secure PRP is also a secure PRF as long as $q\ll\sqrt N$: for $N=2^{128}$, this means far fewer than $2^{64}$ blocks per key.

::: {#def-even-mansour .definition name="Even–Mansour cipher"}

Let $\pi:X\to X$ be a fixed, public, easily inverted permutation with $X=\{0,1\}^n$. The *Even–Mansour cipher* has keys $(k_1,k_2)$ and
$$
E((k_1,k_2),x)=\pi(x\oplus k_1)\oplus k_2.
$$
Iterating it with fresh keys, each round $\pi(\cdot\oplus k_i)$, gives the *iterated Even–Mansour* template.

:::

AES is such an iteration: ten, twelve or fourteen rounds, each a public permutation of the 128-bit state built from byte substitution, a row shift, a column mix and a key addition, with round keys expanded from $k$. With two independent keys one round is a secure PRP when $\pi$ is a random permutation and $X$ is large; variants that drop one of the two keys are broken (homework 2).

::: {#prp-prf-from-prg .proposition name="A PRG with doubling gives a PRF"}

If $G:\{0,1\}^s\to\{0,1\}^{2s}$ is a secure PRG and $G=(G_0,G_1)$ denotes its two halves, then $F(k,x_1\cdots x_n)=G_{x_n}(\cdots G_{x_2}(G_{x_1}(k)))$ is a secure PRF on $\{0,1\}^n$.

:::

This is the tree (GGM) construction. It links PRGs and PRFs but is too slow in practice, where $F$ is a block cipher.
