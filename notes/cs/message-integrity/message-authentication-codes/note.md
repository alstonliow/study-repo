---
title: "Message Authentication Codes"
sources: [cs255-6, bs-6]
requires: [cs/symmetric-encryption/block-ciphers-and-prf]
aliases: [cs/cryptography/message-authentication-codes]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 6 and Boneh–Shoup Chapter 6, in our own wording; proofs written out in steps. -->

Encryption hides a message but does not stop an attacker from changing it (@prp-otp-malleable). Integrity is a separate goal, met by a short tag that only the key holder can produce.

::: {#def-mac .definition name="Message authentication code"}

A *MAC* is a pair of efficient algorithms over a key space $\mathcal K$ and a message space $\mathcal M$: a tag function $S(k,m)\in\mathcal T$ and a verifier $V(k,m,t)\in\{\text{accept},\text{reject}\}$, with $V(k,m,S(k,m))=\text{accept}$. When $S$ is deterministic, $V$ recomputes the tag and compares.

:::

::: {#def-mac-security .definition name="Secure MAC"}

A MAC is *secure* if no efficient adversary wins the following game with non-negligible probability. The challenger picks $k\leftarrow\mathcal K$. The adversary asks for the tags $t_i=S(k,m_i)$ of messages of its choice (*chosen message attack*), then outputs a pair $(m,t)$ with $m\notin\{m_1,\dots,m_q\}$. It wins if $V(k,m,t)$ accepts. The advantage is the probability of winning.

:::

The adversary may pick the message it forges, so a MAC must resist forging any new message, however meaningless.

::: {#thm-prf-is-mac .theorem name="A secure PRF is a secure MAC"}

Let $F:\mathcal K\times X\to Y$ be a secure PRF, and $S(k,m)=F(k,m)$. Then this MAC on $X$ is secure, and for every forger $A$ making $q$ queries there is a PRF adversary $B$ with
$$
\mathrm{Adv}_{\mathrm{MAC}}[A]\le\mathrm{Adv}_{\mathrm{PRF}}[B,F]+\frac1{|Y|}.
$$

:::

::: {.proof}

1. Suppose $F$ is replaced by a random function $f$. The forger outputs $(m,t)$ with $m$ never queried.
2. The value $f(m)$ is then uniform on $Y$ and independent of everything the forger saw, so $\Pr[t=f(m)]=1/|Y|$.
3. $B$ runs $A$, answering its queries with its own oracle, then queries $m$ and outputs $1$ iff $t$ equals the answer. With the real $F$ this is $A$'s success probability; with a random $f$ it is $1/|Y|$.
4. Their difference is the PRF advantage of $B$.

:::

So the tag must be long enough that $1/|Y|$ is negligible: a $128$-bit PRF gives a $128$-bit tag; a short tag is guessed too easily.

A block cipher only authenticates one block. For long messages, two routes exist.

::: {#def-cbc-mac .definition name="CBC-MAC"}

For a PRF $F:\mathcal K\times X\to X$ and $m=m_1\cdots m_\ell\in X^{\ell}$ with $\ell$ fixed, the *raw CBC-MAC* is
$$
t_0=0^n,\qquad t_i=F\bigl(k,\ t_{i-1}\oplus m_i\bigr),\qquad S(k,m)=t_\ell.
$$

:::

CBC-MAC is secure only for messages of one fixed length. Variable-length use is broken: given the tag $t$ of a one-block message $a$ and the tag $t'$ of a one-block message $b$, the message $a\,\|\,(b\oplus t)$ has tag $t'$, because $F(k,t\oplus(b\oplus t))=F(k,b)$. The fix is to encrypt the last tag with a second key, $F(k_2,t_\ell)$ (*encrypted CBC-MAC*, ECBC), or to treat the last block with a derived key (CMAC).

::: {#def-pmac .definition name="PMAC"}

*PMAC* is a parallel MAC: each block $m_i$ is first XORed with an offset $\Delta_i$ derived from a secret value, passed through $F$ independently, and the results are XORed together and encrypted once more. Because the blocks are processed independently it can use many cores, and a changed block can be updated without redoing the others.

:::

When the key is shared by many senders, or messages are huge, the better route is to hash first and MAC the digest, which needs a collision resistant hash (@sec-cs-message-integrity-collision-resistance-constructions). Verification must compare tags in constant time, since an early exit on the first differing byte lets an attacker recover a tag byte by byte.
