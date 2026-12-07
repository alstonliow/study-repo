---
title: "Attacks on Block Ciphers"
sources: [cs255-5, bs-4]
requires: [cs/symmetric-encryption/block-ciphers-and-prf]
aliases: [cs/cryptography/block-cipher-attacks]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 5 and Boneh–Shoup Section 4.3, in our own wording; proofs written out in steps. -->

A block cipher's security is measured against the generic attack of trying every key. A cipher is called broken when something beats that, so it matters what the generic attacks cost.

::: {#prp-exhaustive-search .proposition name="Exhaustive key search"}

Given one known pair $(m,c=E(k,m))$ with $|\mathcal K|\ll|X|$, trying keys until $E(k',m)=c$ finds $k$ in at most $|\mathcal K|$ evaluations, and the first match is the true key with high probability.

:::

For a 128-bit key this is $2^{128}$ operations, infeasible. DES had $56$-bit keys and was broken this way.

::: {#prp-meet-in-the-middle .proposition name="Meet in the middle against double encryption"}

For double encryption $E_2((k_1,k_2),x)=E(k_2,E(k_1,x))$ with key length $n$ bits each, a known pair $(m,c)$ lets an attacker find $(k_1,k_2)$ with about $2^n$ evaluations and $2^n$ table entries, instead of $2^{2n}$.

:::

::: {.proof}

1. For every $k_1$, compute $E(k_1,m)$ and store the pair $(E(k_1,m),k_1)$ in a table sorted by the first entry.
2. For every $k_2$, compute $D(k_2,c)$ and look it up in the table. A match gives a candidate $(k_1,k_2)$ with $E(k_1,m)=D(k_2,c)$, that is $E_2((k_1,k_2),m)=c$.
3. Total work is $2\cdot2^n$ evaluations and $2^n$ table entries. A few more known pairs remove the false candidates.

:::

So double DES gives about $57$ bits of security, not $112$. Triple encryption $E(k_1,D(k_2,E(k_3,x)))$ has meet-in-the-middle cost about $2^{2n}$, which is why 3DES keeps $112$ bits.

Beyond generic search, two statistical attacks use many known pairs. *Differential cryptanalysis* follows how a chosen XOR difference of inputs propagates through the rounds, and finds a difference pair of high probability. *Linear cryptanalysis* finds a linear combination of plaintext, ciphertext and key bits that holds with probability $\tfrac12+\varepsilon$. Both need about $\varepsilon^{-2}$ pairs, and AES is designed so that the best such $\varepsilon$ makes this exceed $2^{128}$ for every number of rounds in use.

Two further directions lie outside the mathematical model. *Side-channel attacks* read the key from running time, cache access or power use, so implementations must be constant-time. *Quantum attacks*: Grover's algorithm searches $|\mathcal K|$ keys in about $\sqrt{|\mathcal K|}$ steps, so key length is doubled for the same security, which is why AES-256 is recommended for the long term.
