---
title: "Building Collision Resistant Hash Functions"
sources: [cs255-7, bs-8]
requires: [cs/message-integrity/message-authentication-codes, cs/message-integrity/cryptographic-hash-functions]
aliases: [cs/cryptography/collision-resistance-constructions]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 7 and Boneh–Shoup Chapter 8, in our own wording; proofs written out in steps. The general definitions and the birthday attack are in the existing note on cryptographic hash functions. -->

A collision resistant hash function (@def-crypto-hash) is built in two steps: a small *compression function* that is trusted to resist collisions, and a way to chain it over arbitrarily long inputs.

::: {#def-merkle-damgard .definition name="Merkle–Damgård construction"}

Let $h:\{0,1\}^{n}\times\{0,1\}^{b}\to\{0,1\}^{n}$ be a compression function and $\mathrm{IV}\in\{0,1\}^n$ a fixed constant. For a message $m$, split $m\,\|\,\mathrm{PB}$ into $b$-bit blocks $m_1,\dots,m_\ell$, where the *padding block* PB encodes the length $|m|$. Then
$$
H_0=\mathrm{IV},\qquad H_i=h(H_{i-1},m_i),\qquad H(m)=H_\ell.
$$

:::

::: {#thm-merkle-damgard .theorem name="Merkle–Damgård preserves collision resistance"}

If $h$ is collision resistant, then $H$ is collision resistant.

:::

::: {.proof}

1. Suppose $H(m)=H(m')$ with $m\ne m'$, with block sequences $m_1,\dots,m_\ell$ and $m'_1,\dots,m'_{\ell'}$ (padding included).
2. If $\ell\ne\ell'$, the final blocks differ since they encode different lengths. The last step then gives $h(H_{\ell-1},m_\ell)=h(H'_{\ell'-1},m'_{\ell'})$ with different inputs: a collision for $h$.
3. If $\ell=\ell'$, run the chain backwards from the end. At the last index $i$ where $(H_{i-1},m_i)\ne(H'_{i-1},m'_i)$ we still have $h(H_{i-1},m_i)=H_i=H'_i=h(H'_{i-1},m'_i)$.
4. Such an index exists: if all pairs matched down to $i=1$ then $m_i=m'_i$ for all $i$, so $m=m'$.
5. In both cases we have found a collision for $h$.

:::

::: {#def-davies-meyer .definition name="Davies–Meyer compression function"}

From a block cipher $E:\{0,1\}^b\times\{0,1\}^n\to\{0,1\}^n$, define
$$
h(H,m)=E(m,H)\oplus H,
$$
with the *message block as the key*. In the ideal cipher model it is collision resistant, and finding a collision takes about $2^{n/2}$ evaluations, which is the birthday bound (@prp-birthday-attack). SHA-256 is a Merkle–Damgård hash whose compression function is of this shape.

:::

The feed-forward $\oplus H$ is essential: without it $h(H,m)=E(m,H)$ is invertible, and collisions are easy to build with the known inverse $D$: pick any target $y$, any two message blocks $m_1\ne m_2$, and the states $H_i=D(m_i,y)$ collide. Related variants are in homework 3, Problem 4.

::: {#def-hmac .definition name="HMAC"}

Given a hash $H$ with block size $b$ and a key $k$ padded with zeros to $b$ bits, *HMAC* is
$$
\mathrm{HMAC}(k,m)=H\bigl((k\oplus\mathrm{opad})\,\|\,H((k\oplus\mathrm{ipad})\,\|\,m)\bigr),
$$
where ipad and opad are two fixed constant blocks.

:::

The naive $H(k\,\|\,m)$ is a bad MAC for a Merkle–Damgård hash: the digest is the internal state after $m$, so an attacker who knows $H(k\|m)$ and the length can keep chaining and compute $H(k\,\|\,m\,\|\,\mathrm{pad}\,\|\,m')$ without $k$ (*length extension*). The outer hash in HMAC removes this. Sponge-based hashes such as SHA-3 do not have the problem.
