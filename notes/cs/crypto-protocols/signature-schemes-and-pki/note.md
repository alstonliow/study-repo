---
title: "Hash-Based Signatures and Certificates"
sources: [cs255-14, bs-13, bs-14]
requires: [cs/crypto-protocols/digital-signatures]
aliases: [cs/cryptography/signature-schemes-and-pki]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 14 and Boneh–Shoup Sections 13.8 and 14.1–14.6, in our own wording; proofs written out in steps. -->

Signatures can also be built from a one-way function alone, with no number theory, so they survive quantum attacks. And a public key is only useful if one knows whose it is, which is the job of certificates.

::: {#def-lamport .definition name="Lamport one-time signature"}

Let $h:\{0,1\}^n\to\{0,1\}^n$ be a one-way function and sign messages of $\ell$ bits. The secret key consists of $2\ell$ random strings $x_{i,b}\in\{0,1\}^n$, $i\in[\ell]$, $b\in\{0,1\}$. The public key is $y_{i,b}=h(x_{i,b})$. To sign $m=m_1\cdots m_\ell$, reveal $\sigma=(x_{1,m_1},\dots,x_{\ell,m_\ell})$. To verify, check $h(\sigma_i)=y_{i,m_i}$ for all $i$.

:::

::: {#thm-lamport-secure .theorem name="Lamport signatures are one-time secure"}

If $h$ is one-way, then no efficient adversary who sees one signature, on a message of its choice, can forge a signature on a different message.

:::

::: {.proof}

1. Suppose the adversary sees the signature on $m$ and forges on $m'\ne m$.
2. Pick a position $i$ with $m_i\ne m'_i$. The forgery reveals a preimage $\sigma'_i$ of $y_{i,m'_i}$.
3. The signature on $m$ revealed only $x_{i,m_i}$, so the secret $x_{i,m'_i}$ of the other branch was never shown.
4. A reduction that plants its challenge $y$ at a random position and bit of the public key inverts $h$ whenever the forgery lands there, which has probability $1/(2\ell)$ at least.

:::

The key can be used once only: a second signature reveals more of the $x_{i,b}$, and an attacker can mix the revealed strings to sign new messages.

::: {#def-merkle-signature .definition name="Many-time signatures from a Merkle tree"}

Generate $2^t$ one-time key pairs. Place their public keys at the leaves of a binary hash tree, as in @def-merkle-damgard but with a tree of hashes, and publish the *root* as the public key. The $j$-th signature is a one-time signature with key $j$ together with the *authentication path*: the $t$ sibling hashes from leaf $j$ to the root. The verifier recomputes the root from the leaf and the path.

:::

The signer's state records which leaf is next, and a signature has size $O(t\cdot n)$ plus the one-time signature, which is the cost of avoiding number theory.

::: {#def-certificate .definition name="Certificate and certificate authority"}

A *certificate* is a statement "the public key of $\mathrm{identity}$ is $pk$" signed by a *certificate authority* (CA) whose own public key the verifier already trusts. Browsers ship with a list of root CA keys. A *chain* lets a root CA sign an intermediate CA's certificate, which signs the server's.

:::

A verifier trusts a certificate if the signature checks, the chain ends at a trusted root, the name matches and the dates are valid. Two problems remain. A mis-issued certificate, from a compromised or malicious CA, is accepted by every client. *Certificate transparency* answers this by requiring CAs to publish every certificate in public append-only logs, which are Merkle trees, so that site owners can monitor for certificates they did not request. And a stolen key must be withdrawn: *revocation* uses lists (CRL), online queries (OCSP) or short lifetimes, each with a trade-off between freshness, privacy and availability.
