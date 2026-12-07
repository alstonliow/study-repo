---
title: "ElGamal Public-Key Encryption"
sources: [cs255-11, bs-11]
requires: [cs/public-key-encryption/dh-key-exchange-and-assumptions, cs/public-key-encryption/public-key-cryptography]
aliases: [cs/cryptography/elgamal-encryption]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 11 and Boneh–Shoup Section 11.5, in our own wording; proofs written out in steps. -->

Diffie–Hellman needs both parties online. ElGamal turns it into encryption: the receiver's public value $g^\alpha$ plays the role of a message that was sent long before.

::: {#def-public-key-encryption-scheme .definition name="Public-key encryption scheme"}

A *public-key encryption scheme* is three efficient algorithms: key generation $G()\to(pk,sk)$, encryption $E(pk,m)\to c$ (randomized) and decryption $D(sk,c)\to m$, with $D(sk,E(pk,m))=m$. It is *semantically secure* if no efficient adversary, given $pk$, can distinguish $E(pk,m_0)$ from $E(pk,m_1)$ for equal-length $m_0,m_1$ of its choice. No query oracle is needed: the adversary can encrypt itself.

:::

::: {#def-elgamal .definition name="ElGamal encryption"}

Let $G$ be a cyclic group of prime order $q$ with generator $g$, and messages in $G$.

- Key generation: $\alpha\leftarrow\mathbb Z_q$, $sk=\alpha$, $pk=h=g^\alpha$.
- Encryption of $m\in G$: $\beta\leftarrow\mathbb Z_q$, output $c=(g^\beta,\ m\cdot h^\beta)$.
- Decryption of $(u,v)$: output $v\cdot u^{-\alpha}$.

:::

Correctness: $v\,u^{-\alpha}=m\,g^{\alpha\beta}\,g^{-\alpha\beta}=m$.

::: {#thm-elgamal-ss .theorem name="ElGamal is semantically secure under DDH"}

If DDH holds in $G$, ElGamal is semantically secure. For every adversary $A$ there is a DDH adversary $B$ with $\mathrm{Adv}_{\mathrm{SS}}[A]=2\,\mathrm{Adv}_{\mathrm{DDH}}[B]$.

:::

::: {.proof}

1. $B$ receives a triple $(g^\alpha,g^\beta,Z)$. It sets $pk=g^\alpha$, runs $A$ to get $m_0,m_1$, picks a bit $b$ and gives $A$ the ciphertext $(g^\beta,\,m_b\cdot Z)$.
2. If $Z=g^{\alpha\beta}$, this is a correctly distributed ElGamal encryption of $m_b$.
3. If $Z=g^\gamma$ with $\gamma$ uniform, then $m_b Z$ is uniform in $G$ whatever $m_b$ is, so the ciphertext carries no information on $b$, and $A$ guesses with probability $1/2$.
4. $B$ outputs $1$ iff $A$ guesses $b$ correctly. This has probability $\Pr[A\text{ correct}]$ on a real triple and $\tfrac12$ on a random one, so $\mathrm{Adv}_{\mathrm{DDH}}[B]=|\Pr[A\text{ correct}]-\tfrac12|=\tfrac12\mathrm{Adv}_{\mathrm{SS}}[A]$.

:::

ElGamal has two drawbacks, and the CCA-secure variant addresses both. First, messages must be group elements, so in practice a *hashed* ElGamal is used: encrypt a random key $x$ and send $\bigl(g^\beta,\ E_{\mathrm{sym}}(H(g^\beta,h^\beta),m)\bigr)$ with an authenticated symmetric cipher. Second, plain ElGamal is *malleable*: from $(u,v)$ an attacker produces $(u,\,v\cdot t)$ encrypting $m\cdot t$ without the key. Hashed ElGamal with an authenticated cipher is CCA secure under an interactive version of CDH in the random oracle model.
