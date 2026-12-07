---
title: "Trapdoor Functions and RSA Encryption"
sources: [cs255-12, bs-10, bs-11]
requires: [cs/public-key-encryption/elgamal-encryption, cs/message-integrity/collision-resistance-constructions]
aliases: [cs/cryptography/rsa-trapdoor-encryption]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 12 and Boneh–Shoup Sections 10.2–10.3 and 11.4, in our own wording; proofs written out in steps. The RSA function and its correctness are in the existing note on RSA (@def-rsa). -->

Textbook RSA (@def-rsa) is a lock anyone can close, but used directly it is not a secure cipher. The abstraction that fixes this is a trapdoor function.

::: {#def-trapdoor-function .definition name="Trapdoor function scheme"}

A *trapdoor function scheme* is a triple of efficient algorithms $(G,F,I)$: $G()$ outputs a public key $pk$ and a trapdoor $sk$; $F(pk,\cdot):X\to Y$ is a function; and $I(sk,\cdot)$ inverts it, $I(sk,F(pk,x))=x$. It is *secure* (one-way) if for every efficient $A$, given $pk$ and $y=F(pk,x)$ with $x$ uniform, the probability that $A$ outputs $x$ is negligible.

:::

::: {#def-rsa-tdp .definition name="RSA trapdoor permutation"}

Key generation picks two large random primes $p,q$ and sets $N=pq$ and an exponent $e$ with $\gcd(e,\varphi(N))=1$, then computes $d=e^{-1}\bmod\varphi(N)$. Take $pk=(N,e)$, $sk=d$, $F(pk,x)=x^e\bmod N$ and $I(sk,y)=y^d\bmod N$ on $X=Y=\mathbb Z_N$. Its security is the *RSA assumption*: computing $e$-th roots modulo $N$ is hard.

:::

The RSA assumption is no stronger than factoring: an attacker who factors $N$ gets $\varphi(N)$ and then $d$. The converse is not known. Some $e$ small, such as $65537$, is used so that $F$ is fast.

::: {#prp-textbook-rsa-insecure .proposition name="Textbook RSA is not a semantically secure cipher"}

Encrypting a message as $m^e\bmod N$ is deterministic, so by @prp-deterministic-not-cpa it is not CPA secure. If $m$ is known to come from a small set, it is found by encrypting every candidate.

:::

The standard repair is *hybrid* encryption.

::: {#def-tdf-encryption .definition name="Encryption from a trapdoor function"}

Let $(G,F,I)$ be a trapdoor function scheme on $X$, $H:X\to\mathcal K'$ a hash and $(E_s,D_s)$ a symmetric authenticated cipher with key space $\mathcal K'$. To encrypt $m$ under $pk$: pick $x\leftarrow X$, output
$$
c=\bigl(F(pk,x),\ E_s(H(x),m)\bigr).
$$
To decrypt $(y,c')$: $x=I(sk,y)$, then $m=D_s(H(x),c')$.

:::

::: {#thm-tdf-encryption-secure .theorem name="Security of the hybrid scheme"}

If $F$ is a secure trapdoor function, $E_s$ is semantically secure, and $H$ is modelled as a random oracle, the scheme is semantically secure.

:::

::: {.proof}

1. Until the adversary queries $H$ at the point $x$, the key $H(x)$ is uniform and independent of everything it has seen, so $E_s(H(x),m_b)$ reveals nothing on $b$ by the security of $E_s$.
2. If the adversary queries $H$ at $x$, then from its queries one can read off $x$, the inverse of the challenge $F(pk,x)$.
3. So the probability of this event is at most the one-wayness advantage against $F$, which is negligible.
4. The two experiments differ only on that event, so the advantage is negligible (@thm-bad-event).

:::

Real standards (PKCS#1 v2, OAEP) add structured randomness and a check, so that the scheme is also secure against chosen ciphertexts. The same recipe works with ElGamal as the "trapdoor": its hashed version is the one in @sec-cs-public-key-encryption-elgamal-encryption. Plain padding schemes without such analysis (PKCS#1 v1.5) were broken by padding-oracle attacks.
