---
title: "Pseudorandom Generators and Stream Ciphers"
sources: [cs255-2, bs-3]
requires: [cs/symmetric-encryption/semantic-security]
aliases: [cs/cryptography/stream-ciphers]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 2 and Boneh–Shoup Chapter 3, in our own wording; proofs written out in steps. -->

The one-time pad needs a key as long as the message. A stream cipher replaces the pad by a pseudorandom string stretched from a short key.

::: {#def-prg .definition name="Pseudorandom generator"}

A *pseudorandom generator* (PRG) is an efficient deterministic function $G:\{0,1\}^s\to\{0,1\}^n$ with $n>s$. It is *secure* if for every efficient test $A$ the advantage
$$
\mathrm{Adv}_{\mathrm{PRG}}[A,G]=\bigl|\Pr_{k}[A(G(k))=1]-\Pr_{r}[A(r)=1]\bigr|
$$
is negligible, with $k$ uniform in $\{0,1\}^s$ and $r$ uniform in $\{0,1\}^n$. The output is *computationally indistinguishable* from uniform.

:::

::: {#def-stream-cipher .definition name="Stream cipher"}

Given a PRG $G:\{0,1\}^s\to\{0,1\}^n$, the *stream cipher* has $\mathcal K=\{0,1\}^s$, $\mathcal M=\mathcal C=\{0,1\}^n$ and
$$
E(k,m)=G(k)\oplus m,\qquad D(k,c)=G(k)\oplus c.
$$
It is the one-time pad with the pad $k$ replaced by $G(k)$.

:::

::: {#thm-stream-cipher-secure .theorem name="A stream cipher from a secure PRG is semantically secure"}

If $G$ is a secure PRG, then the stream cipher of @def-stream-cipher is semantically secure. More precisely, for every adversary $A$ against the cipher there is a PRG adversary $B$ with about the same running time such that
$$
\mathrm{Adv}_{\mathrm{SS}}[A,E]\le 2\,\mathrm{Adv}_{\mathrm{PRG}}[B,G].
$$

:::

::: {.proof}

1. Let $W_b$ be the probability that $A$ outputs $1$ when given $G(k)\oplus m_b$, and $R_b$ the probability that it outputs $1$ when given $r\oplus m_b$ with $r$ uniform.
2. By @thm-otp-perfect, $r\oplus m_0$ and $r\oplus m_1$ are both uniform, so $R_0=R_1$.
3. For each fixed $b$ define $B_b$: it runs $A$ to get $m_0,m_1$, receives a string $y$, gives $y\oplus m_b$ to $A$, and outputs $A$'s answer. On $y=G(k)$ it outputs $1$ with probability $W_b$, on uniform $y$ with probability $R_b$, so $|W_b-R_b|=\mathrm{Adv}_{\mathrm{PRG}}[B_b,G]$. Take $B$ to be the better of $B_0,B_1$.
4. By the hybrid inequality (@prp-advantage-triangle), $|W_0-W_1|\le|W_0-R_0|+|R_0-R_1|+|R_1-W_1|\le 2\,\mathrm{Adv}_{\mathrm{PRG}}[B,G]$.

:::

Stream ciphers inherit the pad's weakness, which no security of the PRG cures: a key must encrypt only one message.

::: {#prp-otp-malleable .proposition name="Malleability"}

Without any knowledge of $k$, an attacker who changes the ciphertext $c$ to $c\oplus\Delta$ changes the decrypted message to $m\oplus\Delta$.

:::

::: {.proof}

$D(k,c\oplus\Delta)=G(k)\oplus c\oplus\Delta=m\oplus\Delta$. So any bit flips can be applied to the plaintext without the key.

:::

Semantic security therefore says nothing about integrity: the attacker can edit what is sent. That is repaired by MACs (@sec-cs-message-integrity-message-authentication-codes) and by authenticated encryption (@sec-cs-message-integrity-authenticated-encryption). In practice a key is made reusable by feeding a *nonce* to the generator, which is the idea of the counter-mode ciphers in @sec-cs-symmetric-encryption-cpa-security-and-modes.
