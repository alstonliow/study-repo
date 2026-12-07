---
title: "Zero-Knowledge Proofs and Schnorr's Protocol"
sources: [cs255-18, bs-19, bs-20]
requires: [cs/public-key-encryption/dh-key-exchange-and-assumptions, cs/crypto-protocols/identification-protocols]
aliases: [cs/cryptography/zero-knowledge-proofs]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 18 and Boneh–Shoup Chapters 19–20, in our own wording; proofs written out in steps. -->

Schnorr's identification protocol lets a prover show that it knows a discrete log, without the verifier learning anything it could not have produced alone. That "learning nothing" is the idea behind zero knowledge.

::: {#def-schnorr .definition name="Schnorr identification protocol"}

Let $G$ be a group of prime order $q$ with generator $g$. The prover's secret is $\alpha\in\mathbb Z_q$ and its public key is $h=g^\alpha$. The protocol:

1. The prover picks $\beta\leftarrow\mathbb Z_q$ and sends the *commitment* $u=g^\beta$.
2. The verifier picks $c\leftarrow\mathbb Z_q$ and sends the *challenge* $c$.
3. The prover sends the *response* $z=\beta+\alpha c\bmod q$.
4. The verifier accepts iff $g^z=u\cdot h^c$.

:::

Completeness: $g^z=g^{\beta+\alpha c}=g^\beta(g^\alpha)^c=u\,h^c$.

::: {#thm-schnorr-sound .theorem name="Special soundness"}

Given two accepting transcripts $(u,c,z)$ and $(u,c',z')$ with the same $u$ and $c\ne c'$, one computes $\alpha=(z-z')(c-c')^{-1}\bmod q$.

:::

::: {.proof}

1. Both accept: $g^z=u\,h^c$ and $g^{z'}=u\,h^{c'}$.
2. Dividing, $g^{z-z'}=h^{c-c'}$, so $h=g^{(z-z')/(c-c')}$.
3. $c-c'$ is invertible mod the prime $q$, so $\alpha=(z-z')(c-c')^{-1}$ satisfies $g^\alpha=h$.

:::

So a prover who can answer two different challenges to one commitment already knows $\alpha$. Consequently, an impersonator that succeeds with non-negligible probability can be rewound and run twice to extract $\alpha$, which solves discrete log. Hence if DL is hard, only someone who knows $\alpha$ passes the check.

::: {#thm-schnorr-hvzk .theorem name="Honest-verifier zero knowledge"}

There is an efficient simulator that, given only $h$, produces transcripts $(u,c,z)$ with exactly the same distribution as the real protocol with an honest verifier.

:::

::: {.proof}

1. The simulator picks $c,z\leftarrow\mathbb Z_q$ uniformly and sets $u=g^z\,h^{-c}$.
2. In a real transcript $c$ is uniform, $z=\beta+\alpha c$ is uniform because $\beta$ is, and $u$ is determined by $g^z=u\,h^c$.
3. In the simulated one, $c$ and $z$ are uniform, and $u$ is again the same function of $(z,c)$. So the two distributions are identical.

:::

Since a transcript could have been made without $\alpha$, seeing one teaches the verifier nothing about it. A *zero-knowledge proof* generalises this: the prover convinces the verifier that a statement is true (*soundness*) and the verifier learns nothing beyond its truth (a simulator exists). Against a cheating verifier who chooses $c$ adaptively, more care is needed, but the same structure holds.

The *Fiat–Shamir transform* removes the verifier: the prover sets $c=H(h,u,m)$ with a hash. The result is a non-interactive proof, and with $m$ the signed message it is the Schnorr signature scheme. The same transform makes non-interactive zero-knowledge proofs (SNARKs, STARKs) from interactive ones, which are used to prove statements about hidden data, from private transactions to the correct run of a program.
