---
title: "Diffie–Hellman and the Discrete Log Assumptions"
sources: [cs255-9, cs255-10, bs-10]
requires: [cs/symmetric-encryption/semantic-security, math/discrete/number-theory/diffie-hellman]
aliases: [cs/cryptography/dh-key-exchange-and-assumptions]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lectures 9–10 and Boneh–Shoup Sections 10.1, 10.4–10.5, in our own wording; proofs written out in steps. The protocol itself and its number-theoretic background are in the existing notes on Diffie–Hellman (@sec-math-discrete-number-theory-diffie-hellman) and primitive roots. -->

Diffie–Hellman (@prp-dh-commuting) is secure only if certain computations in the group are hard. Stating exactly which ones lets us prove what the protocol and the schemes built on it achieve. We work in a cyclic group $G$ of prime order $q$ with generator $g$; a typical choice is the subgroup of order $q$ of $\mathbb Z_p^*$, where $q\mid p-1$, or an elliptic curve group.

::: {#def-dl-cdh-ddh .definition name="Discrete log, CDH and DDH"}

Take $\alpha,\beta,\gamma$ uniform in $\mathbb Z_q$.

1. *Discrete log (DL):* given $g^\alpha$, find $\alpha$.
2. *Computational Diffie–Hellman (CDH):* given $(g^\alpha,g^\beta)$, compute $g^{\alpha\beta}$.
3. *Decision Diffie–Hellman (DDH):* distinguish the triples $(g^\alpha,g^\beta,g^{\alpha\beta})$ and $(g^\alpha,g^\beta,g^\gamma)$.

The assumption in each case is that no efficient algorithm has non-negligible success (advantage, for DDH).

:::

::: {#prp-ddh-implies-cdh .proposition name="DDH ⇒ CDH ⇒ DL"}

If DL is easy in $G$ then CDH is easy; if CDH is easy then DDH is easy. So DDH is the strongest of the three assumptions.

:::

::: {.proof}

1. DL easy ⇒ CDH easy: from $g^\alpha$ recover $\alpha$, then compute $(g^\beta)^\alpha=g^{\alpha\beta}$.
2. CDH easy ⇒ DDH easy: given $(g^\alpha,g^\beta,Z)$, compute $g^{\alpha\beta}$ with the CDH algorithm and accept iff it equals $Z$.

:::

The reverse implications are not known to hold, and DDH is genuinely false in some groups.

::: {#prp-ddh-fails-zp .proposition name="DDH is easy in $\mathbb Z_p^*$"}

In $G=\mathbb Z_p^*$ with $p$ an odd prime, and $g$ a generator, DDH can be distinguished with advantage $1/2$.

:::

::: {.proof}

1. By Euler's criterion, $g^a$ is a square modulo $p$ exactly when $a$ is even, since $g$ is a non-square.
2. So from $g^\alpha,g^\beta$ one reads the parities of $\alpha,\beta$. Then $g^{\alpha\beta}$ is a square iff $\alpha$ or $\beta$ is even, which happens with probability $3/4$.
3. For uniform $\gamma$, $g^\gamma$ is a square with probability $1/2$.
4. Distinguisher: output $1$ iff "the third entry is a square" agrees with "$\alpha$ or $\beta$ is even". On a true triple it outputs $1$ always. On a random triple the two events are independent with probabilities $\tfrac12$ and $\tfrac34$, so they agree with probability $\tfrac12\cdot\tfrac34+\tfrac12\cdot\tfrac14=\tfrac12$.
5. The advantage is $1-\tfrac12=\tfrac12$.

:::

That is why prime-order subgroups are used: the subgroup of squares of $\mathbb Z_p^*$ has odd order $q=(p-1)/2$ when $p$ is a safe prime, and has no such parity leak. A numerical check for $p=101$, $g=2$ confirms the $3/4$.

::: {#prp-bsgs .proposition name="Generic attack: baby-step giant-step"}

In a group of order $q$, the discrete log can be found in $O(\sqrt q)$ group operations and $O(\sqrt q)$ memory.

:::

::: {.proof}

1. Let $s=\lceil\sqrt q\rceil$ and write $\alpha=is+j$ with $0\le i,j<s$.
2. From $h=g^\alpha$ we get $h\,g^{-is}=g^{j}$.
3. Store the *baby steps* $(g^j,j)$ for $0\le j<s$ in a hash table.
4. For $i=0,1,\dots,s-1$ compute the *giant step* $h\,(g^{-s})^i$ and look it up. A hit gives $j$ and $\alpha=is+j$.
5. Each phase uses $s$ operations.

:::

So a group needs $q\ge2^{2\lambda}$ for $\lambda$ bits of security: $256$-bit elliptic curve groups give $128$ bits. In $\mathbb Z_p^*$ the number field sieve is faster than $\sqrt q$, so $p$ must be about $3072$ bits for the same level. Anonymous Diffie–Hellman is also open to a man in the middle, as the exchange has no authentication; that is repaired in @sec-cs-crypto-protocols-authenticated-key-exchange. The shared secret $g^{\alpha\beta}$ is a group element, not a uniform key, so it is passed through a key derivation function (a hash) before use.
