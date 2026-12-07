---
title: "Authenticated Encryption"
sources: [cs255-8, bs-9]
requires: [cs/symmetric-encryption/cpa-security-and-modes, cs/message-integrity/message-authentication-codes]
aliases: [cs/cryptography/authenticated-encryption]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 8 and Boneh–Shoup Chapter 9, in our own wording; proofs written out in steps. -->

CPA security protects against eavesdroppers. A network attacker also modifies and replays ciphertexts, and watches how the receiver reacts. The goal is to combine secrecy and integrity.

::: {#def-authenticated-encryption .definition name="Authenticated encryption"}

A cipher $(E,D)$ with $D$ allowed to output a rejection symbol $\bot$ provides *authenticated encryption* (AE) if it is

1. CPA secure, and
2. *ciphertext integral*: no efficient adversary with encryption queries on messages of its choice can output a new ciphertext $c$ (not one it was given) with $D(k,c)\ne\bot$, except with negligible probability.

:::

::: {#thm-ae-cca .theorem name="Authenticated encryption implies CCA security"}

An AE cipher is secure against chosen ciphertext attack: it stays CPA secure even if the adversary also obtains decryptions of ciphertexts of its choice (other than the challenge).

:::

::: {.proof}

1. Run the CCA game. Every ciphertext $c$ the adversary submits for decryption was not output by the challenger, or it is the challenge itself (not allowed).
2. By ciphertext integrity, except with negligible probability each such $c$ decrypts to $\bot$.
3. So a decryption oracle that always answers $\bot$ is indistinguishable, and the adversary gains nothing beyond a CPA attack.

:::

Several generic ways to combine a CPA secure cipher $E$ and a secure MAC $S$ with independent keys $k_E,k_M$ have been tried in practice:

| Name | Ciphertext | AE? |
|---|---|---|
| MAC-then-encrypt (TLS 1.0, SSL) | $E(k_E,\,m\,\|\,S(k_M,m))$ | not always |
| Encrypt-and-MAC (SSH) | $E(k_E,m)\,\|\,S(k_M,m)$ | no |
| Encrypt-then-MAC (IPsec) | $c=E(k_E,m)\,\|\,S(k_M,E(k_E,m))$ | yes |

::: {#thm-encrypt-then-mac .theorem name="Encrypt-then-MAC is authenticated encryption"}

If $E$ is CPA secure and $S$ is a secure MAC, with independent keys, then encrypt-then-MAC is authenticated encryption.

:::

::: {.proof}

1. *CPA security.* The tag $S(k_M,c)$ is a function of $c$ and an independent key, so an adversary seeing it can compute it itself from $c$ only if it knew $k_M$. A reduction that simulates the tag with a MAC oracle shows the pair is as secure as $E$.
2. *Ciphertext integrity.* The receiver accepts $(c,t)$ only if $t=S(k_M,c)$. If the adversary submits a pair with a new $c$, that is a MAC forgery on $c$. If $c$ was output by the encryption oracle together with its tag $t_0$, the adversary must submit $t\ne t_0$, which is a new valid tag for a message already tagged; for a deterministic $S$ there is only one valid tag, so this never accepts.
3. Hence the probability of a new accepted ciphertext is at most the MAC advantage.

:::

Encrypt-and-MAC fails because the tag of $m$ can leak $m$ (a MAC is allowed to reveal the message). MAC-then-encrypt can be exploited when the decryption error reveals whether the padding or the tag failed (a *padding oracle*, as in the SSL and TLS attacks), because the tag is checked only after decrypting. In encrypt-then-MAC the receiver verifies the tag first and decrypts nothing otherwise.

In practice, *AEAD* ciphers such as AES-GCM or ChaCha20-Poly1305 give both properties in one pass and also authenticate *associated data* (headers) that is sent in the clear. Their security needs nonces never to repeat under a key: reusing a GCM nonce loses both secrecy and integrity.
