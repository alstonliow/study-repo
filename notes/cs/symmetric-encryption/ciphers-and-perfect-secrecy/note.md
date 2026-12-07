---
title: "Ciphers and Perfect Secrecy"
sources: [cs255-1, cs255-2, bs-2]
requires: [math/probability/foundations/conditional-probability]
aliases: [cs/cryptography/ciphers-and-perfect-secrecy]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lectures 1–2 and Boneh–Shoup Chapter 2, in our own wording; proofs written out in steps. -->

Cryptography starts from one situation: two parties share a secret key and want to talk over a channel an eavesdropper can read. The first task is to say precisely what a cipher is and what it means for it to hide a message.

::: {#def-cipher .definition name="Cipher"}

A *(Shannon) cipher* is a pair of efficient algorithms $(E,D)$ over a key space $\mathcal K$, a message space $\mathcal M$ and a ciphertext space $\mathcal C$, with
$$
E:\mathcal K\times\mathcal M\to\mathcal C,\qquad D:\mathcal K\times\mathcal C\to\mathcal M,
$$
such that $D(k,E(k,m))=m$ for all $k\in\mathcal K$ and $m\in\mathcal M$ (*correctness*). The key $k$ is secret; $E$ and $D$ are public.

:::

Public algorithms are deliberate: security must rest on the key alone, since a design can be learned but a fresh key can be drawn for every use.

::: {#def-perfect-secrecy .definition name="Perfect secrecy"}

A cipher $(E,D)$ has *perfect secrecy* if for all $m_0,m_1\in\mathcal M$ of the same length and all $c\in\mathcal C$, with $k$ uniform in $\mathcal K$,
$$
\Pr[E(k,m_0)=c]=\Pr[E(k,m_1)=c].
$$
The ciphertext distribution is then the same for every message, so seeing $c$ tells an adversary nothing about which message was sent.

:::

::: {#def-one-time-pad .definition name="One-time pad"}

Let $\mathcal M=\mathcal K=\mathcal C=\{0,1\}^n$. The *one-time pad* encrypts by bitwise XOR,
$$
E(k,m)=k\oplus m,\qquad D(k,c)=k\oplus c.
$$

:::

Correctness: $D(k,E(k,m))=k\oplus k\oplus m=m$, since $x\oplus x=0$.

::: {#thm-otp-perfect .theorem name="The one-time pad is perfectly secret"}

The one-time pad has perfect secrecy.

:::

::: {.proof}

1. Fix $m\in\{0,1\}^n$ and $c\in\{0,1\}^n$.
2. $E(k,m)=c$ holds exactly when $k=m\oplus c$, so exactly one key out of $2^n$ works.
3. Hence $\Pr[E(k,m)=c]=2^{-n}$ for every $m$ and $c$.
4. The probability does not depend on $m$, which is @def-perfect-secrecy.

:::

The price is the key: a perfectly secret cipher cannot reuse a short key.

::: {#thm-shannon .theorem name="Shannon's key-length bound"}

If $(E,D)$ has perfect secrecy, then $|\mathcal K|\ge|\mathcal M|$.

:::

::: {.proof}

1. Suppose $|\mathcal K|<|\mathcal M|$. Fix a message $m_0$ and a ciphertext $c$ with $\Pr[E(k,m_0)=c]>0$.
2. Let $S=\{D(k,c):k\in\mathcal K\}$, the messages that $c$ can decrypt to. By correctness each decryption is a single message per key, so $|S|\le|\mathcal K|<|\mathcal M|$.
3. Pick $m_1\in\mathcal M\setminus S$. If $E(k,m_1)=c$ for some $k$, then $D(k,c)=m_1\in S$, a contradiction. So $\Pr[E(k,m_1)=c]=0\ne\Pr[E(k,m_0)=c]$.
4. This contradicts perfect secrecy.

:::

So a key must be as long as the message, and by the same argument it must never be reused: with two ciphertexts $c_1=k\oplus m_1$ and $c_2=k\oplus m_2$ an eavesdropper learns $c_1\oplus c_2=m_1\oplus m_2$. This "two-time pad" leak is the subject of the first homework, and it motivates replacing the pad by a generator that stretches a short key (@sec-cs-symmetric-encryption-stream-ciphers), with a weaker, computational notion of secrecy (@sec-cs-symmetric-encryption-semantic-security).
