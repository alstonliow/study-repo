---
title: "Digital Signatures"
sources: [cs255-13, bs-13]
requires: [cs/public-key-encryption/rsa-trapdoor-encryption]
aliases: [cs/cryptography/digital-signatures]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 13 and Boneh–Shoup Chapter 13, in our own wording; proofs written out in steps. The general idea of a signature is in @def-digital-signature. -->

A MAC (@def-mac) lets two parties who share a key authenticate messages to each other. A signature lets *anyone* verify a message with a public key, while only the key holder can produce it, so the signer cannot later deny it and one signature convinces everybody.

::: {#def-signature-scheme .definition name="Signature scheme and its security"}

A *signature scheme* is three efficient algorithms: $G()\to(pk,sk)$, $\mathrm{Sign}(sk,m)\to\sigma$ and $\mathrm{Verify}(pk,m,\sigma)\to\{\text{accept},\text{reject}\}$, with $\mathrm{Verify}(pk,m,\mathrm{Sign}(sk,m))=\text{accept}$. It is *secure* (existentially unforgeable under chosen message attack) if no efficient adversary, given $pk$ and signatures on messages $m_1,\dots,m_q$ of its choice, can output $(m,\sigma)$ with $m\notin\{m_i\}$ accepted, except with negligible probability.

:::

::: {#prp-textbook-rsa-sign .proposition name="Textbook RSA signatures are forgeable"}

With $\mathrm{Sign}(sk,m)=m^d\bmod N$ and verification $\sigma^e=m$, an attacker can forge without any signature query.

:::

::: {.proof}

1. Choose any $\sigma\in\mathbb Z_N$ and set $m=\sigma^e\bmod N$.
2. Then $\sigma$ is a valid signature on $m$, since $\sigma^e=m$.
3. Also, from signatures $\sigma_1,\sigma_2$ on $m_1,m_2$, the product $\sigma_1\sigma_2$ is a valid signature on $m_1m_2$.

:::

The repair is to hash the message first, which also lets long messages be signed.

::: {#thm-hash-and-sign .theorem name="Hash-then-sign"}

If $(\mathrm{Sign},\mathrm{Verify})$ is a secure scheme for messages of $n$ bits and $H:\{0,1\}^*\to\{0,1\}^n$ is collision resistant, then signing $H(m)$ gives a secure scheme for all messages.

:::

::: {.proof}

1. Take a forger who outputs $(m,\sigma)$ for the hashed scheme, with $m$ not queried.
2. If $H(m)=H(m_i)$ for some queried $m_i$, then $(m,m_i)$ is a collision for $H$.
3. Otherwise $H(m)\ne H(m_i)$ for all $i$, and $\sigma$ is a forgery for the underlying scheme on the new message $H(m)$.
4. Hence the forger's success is at most the sum of the collision-finding probability and the forgery probability.

:::

::: {#def-rsa-fdh .definition name="RSA full domain hash"}

With an RSA key $(N,e,d)$ and a hash $H:\{0,1\}^*\to\mathbb Z_N$ (a hash whose range is all of $\mathbb Z_N$), *RSA-FDH* signs by
$$
\mathrm{Sign}(sk,m)=H(m)^d\bmod N,
$$
and verifies by checking $\sigma^e=H(m)\bmod N$.

:::

::: {#thm-rsa-fdh-secure .theorem name="RSA-FDH is secure in the random oracle model"}

If the RSA assumption holds and $H$ is modelled as a random oracle, RSA-FDH is secure. A forger making $q_H$ hash queries yields an RSA inverter with success probability at least $1/q_H$ times the forger's.

:::

::: {.proof}

1. The inverter receives $(N,e)$ and $y\in\mathbb Z_N$ and wants $y^{1/e}$. It runs the forger and answers hash queries.
2. It guesses an index $i$ in $[1,q_H]$. For the $j$-th distinct query $m_j$ it answers $H(m_j)=r_j^e$ for random $r_j$, except $H(m_i)=y$.
3. A signature query on $m_j$ ($j\ne i$) is answered with $r_j$, since $r_j^e=H(m_j)$. The answers look uniform, so the simulation is perfect.
4. The forger's output $(m,\sigma)$ has $m$ new; assume it queried $H(m)$ (otherwise it guessed the hash). If $m=m_i$, which happens with probability $\ge1/q_H$, then $\sigma^e=y$ and $\sigma=y^{1/e}$.

:::

In practice the hash is "full domain" through repeated hashing with counters or through padding as in PKCS#1 and RSA-PSS. The multiplicative structure of RSA still matters: if an attacker finds messages with $H(m_1)H(m_2)=H(m_3)$ in $\mathbb Z_N$, then $\sigma_1\sigma_2$ is a signature on $m_3$ (homework 4, Problem 2), so the hash must not be multiplicatively related. Sharing one modulus $N$ among several users is also insecure (homework 4, Problem 1).
