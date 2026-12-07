---
title: "CPA Security and Modes of Operation"
sources: [cs255-4, cs255-5, bs-5]
requires: [cs/symmetric-encryption/block-ciphers-and-prf]
aliases: [cs/cryptography/cpa-security-and-modes]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lectures 4–5 and Boneh–Shoup Chapter 5, in our own wording; proofs written out in steps. -->

Semantic security covers one ciphertext per key. A real system encrypts many messages under one key, and the adversary may influence what is encrypted. The definition must allow that.

::: {#def-cpa-security .definition name="CPA security"}

A cipher $(E,D)$ is *semantically secure under chosen plaintext attack* (CPA secure) if no efficient adversary can win the following game with non-negligible advantage. The challenger fixes $k\leftarrow\mathcal K$ and a bit $b$. The adversary makes queries $(m_{i,0},m_{i,1})$ of equal length and receives $E(k,m_{i,b})$ each time, then outputs a guess $b'$. Its advantage is $|\Pr[b'=1\mid b=0]-\Pr[b'=1\mid b=1]|$.

:::

::: {#prp-deterministic-not-cpa .proposition name="Deterministic encryption is not CPA secure"}

If $E(k,m)$ is deterministic, the cipher is not CPA secure.

:::

::: {.proof}

1. The adversary queries $(m_0,m_1)$ with $m_0\ne m_1$ and gets $c$.
2. It queries $(m_0,m_0)$ and gets $c'=E(k,m_0)$.
3. By determinism, $c=c'$ iff $b=0$. So the adversary wins with advantage $1$.

:::

So each encryption must use fresh randomness, or a value that never repeats. A deterministic block cipher used directly (ECB) therefore leaks equal blocks.

::: {#def-cbc .definition name="CBC mode"}

For a block cipher $E:\mathcal K\times X\to X$ and a message $m=m_1\cdots m_\ell$ of blocks, *CBC encryption* chooses a random $c_0\in X$ and sets
$$
c_i=E(k,\,m_i\oplus c_{i-1})\qquad(1\le i\le\ell),
$$
and outputs $(c_0,c_1,\dots,c_\ell)$. Decryption computes $m_i=D(k,c_i)\oplus c_{i-1}$.

:::

::: {#def-randomized-ctr .definition name="Randomized counter mode"}

For a PRF $F:\mathcal K\times X\to Y$ and $m=m_1\cdots m_\ell$, *randomized counter mode* chooses a random $r\in X$ and outputs
$$
\bigl(r,\ m_1\oplus F(k,r),\ m_2\oplus F(k,r+1),\ \dots,\ m_\ell\oplus F(k,r+\ell-1)\bigr).
$$
Only $F$ is used (no inverse), and blocks can be processed in parallel.

:::

::: {#thm-ctr-cpa .theorem name="Randomized counter mode is CPA secure"}

If $F$ is a secure PRF, randomized counter mode is CPA secure. For an adversary making $q$ queries of at most $L$ blocks, there is a PRF adversary $B$ with
$$
\mathrm{Adv}_{\mathrm{CPA}}[A]\le 2\,\mathrm{Adv}_{\mathrm{PRF}}[B,F]+\frac{2q^2L}{|X|}.
$$

:::

::: {.proof}

1. Replace $F(k,\cdot)$ by a random function $f$. By the PRF assumption, this changes the adversary's output probability by at most $\mathrm{Adv}_{\mathrm{PRF}}[B,F]$ in each experiment.
2. With $f$ random, query $i$ uses the counter range $\{r_i,\dots,r_i+L-1\}$. If these ranges are pairwise disjoint, all pads $f(r_i+j)$ are independent uniform strings, so each ciphertext is uniform whatever $m_{i,b}$ is, and the adversary has advantage $0$.
3. Two random starting points $r_i,r_j$ give overlapping ranges with probability at most $(2L-1)/|X|$. There are $\binom q2$ pairs, so some overlap occurs with probability at most $q^2L/|X|$.
4. By the bad-event bound (@thm-bad-event) each experiment is within $q^2L/|X|$ of the ideal one. Combine the two experiments with the hybrid inequality (@prp-advantage-triangle) to get the bound.

:::

CBC with a random $c_0$ is also CPA secure for a secure PRP, with a bound of the same shape. In both, the security degrades as $q^2L^2/|X|$ blocks, so a 128-bit block cipher must be rekeyed well before $2^{48}$ blocks.

CBC needs the IV to be unpredictable. A counter IV would not do: if the adversary can predict $c_0$, it chooses messages cancelling the XOR and tests whether a guess was encrypted. The other option is a *nonce*, a value used at most once for a key, not necessarily random. *Nonce-based* encryption takes the nonce as an input of $E$ and $D$ and requires it never to repeat under the same key. Counter mode with a nonce as the starting counter is the common case.
