---
title: "Post-Quantum Cryptography"
sources: [cs255-17, bs-16, bs-17]
requires: [cs/crypto-protocols/signature-schemes-and-pki]
aliases: [cs/cryptography/post-quantum-cryptography]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 17 and Boneh–Shoup Sections 16.5 and 17.1–17.5, in our own wording; proofs written out in steps. -->

A large quantum computer would break most of the public-key cryptography of this course. The motivation for new schemes is exactly which parts break and which survive.

::: {#prp-quantum-impact .proposition name="What quantum algorithms break"}

1. *Shor's algorithm* factors integers and computes discrete logs in time polynomial in the bit length. So RSA, Diffie–Hellman, ElGamal, elliptic curve schemes and the signatures built on them are broken.
2. *Grover's algorithm* searches a space of size $M$ in about $\sqrt M$ steps. So symmetric keys must be doubled in length, and a hash with $d$ output bits gives preimage security about $d/2$.

:::

Symmetric ciphers, MACs and hash-based signatures (@def-lamport) remain secure with larger parameters. For public-key encryption and key exchange, the main replacement is based on lattices.

::: {#def-lwe .definition name="Learning with errors"}

Let $q$ be an integer, $A\in\mathbb Z_q^{m\times n}$ uniform, $s\in\mathbb Z_q^n$ a secret, and $e\in\mathbb Z^m$ a vector of small entries drawn from a narrow distribution. The *LWE problem* is to find $s$ from $(A,\ b=As+e\bmod q)$, or, in its decision form, to distinguish $(A,b)$ from $(A,u)$ with $u$ uniform in $\mathbb Z_q^m$. It is conjectured hard for suitable parameters, even for quantum computers, and is related to worst-case lattice problems.

:::

::: {#def-regev .definition name="Regev encryption of one bit"}

Key generation takes $sk=s$ and $pk=(A,b=As+e)$. To encrypt $\mu\in\{0,1\}$ choose a random $r\in\{0,1\}^m$ and output
$$
c_1=A^{\mathsf T}r,\qquad c_2=b^{\mathsf T}r+\mu\lfloor q/2\rfloor\pmod q.
$$
To decrypt, compute $c_2-s^{\mathsf T}c_1$ and output $0$ if it is closer to $0$ than to $q/2$, else $1$.

:::

::: {#prp-regev-correct .proposition name="Correctness"}

Decryption is correct whenever $|e^{\mathsf T}r|<q/4$ (modulo rounding).

:::

::: {.proof}

1. $s^{\mathsf T}c_1=s^{\mathsf T}A^{\mathsf T}r=(As)^{\mathsf T}r$.
2. $c_2-s^{\mathsf T}c_1=(b-As)^{\mathsf T}r+\mu\lfloor q/2\rfloor=e^{\mathsf T}r+\mu\lfloor q/2\rfloor$.
3. If $|e^{\mathsf T}r|<q/4$, the result lies within $q/4$ of $0$ when $\mu=0$ and within $q/4$ of $q/2$ when $\mu=1$.

:::

Security: by decision LWE, $b$ looks uniform, and then $(A^{\mathsf T}r,\,b^{\mathsf T}r)$ is nearly uniform by a leftover hash argument, so the ciphertext hides $\mu$. The cost is a large public key and ciphertexts of $n\log q$ bits per encrypted bit, which structured variants (module LWE) reduce. The NIST standard for key encapsulation (ML-KEM, Kyber) and for signatures (ML-DSA, Dilithium) is built from them, with hash-based SPHINCS+ as an alternative. Deployed systems run a hybrid of an elliptic-curve exchange and a lattice exchange, so that a break of either is not fatal; data recorded today can be decrypted later, which is why key exchange moves first.
