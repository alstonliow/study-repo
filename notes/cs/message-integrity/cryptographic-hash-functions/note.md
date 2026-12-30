---
title: "Cryptographic Hash Functions"
sources: [mit6046-21, mit6046r-11]
requires: [cs/hashing/perfect-hashing, cs/time-complexity/complexity-classes]
aliases: [cs/cryptography/cryptographic-hash-functions]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from MIT 6.046 (Spring 2015), Lecture 21 and Recitation 11, in our own wording; proofs written out in steps. -->

What must a hash function guarantee when an adversary, not chance, chooses the inputs? The hash functions of hash tables (@sec-cs-data-structures-hashing) only need to spread keys evenly. A *cryptographic* hash function must also resist an adversary who is trying to make it fail.

::: {#def-crypto-hash .definition name="Cryptographic hash function"}

A *cryptographic hash function* is a fixed, public, deterministic function $h:\{0,1\}^*\to\{0,1\}^d$ that maps strings of any length to $d$-bit *digests* (for SHA-256, $d=256$), computable in time linear in the input. Its security is stated through what a polynomial-time adversary cannot do, except with *negligible* probability (smaller than $1/d^c$ for every $c$ and all large $d$).

:::

::: {#def-random-oracle .definition name="Random oracle"}

A *random oracle* is an idealised hash function: a box that answers each new query $x$ with a uniformly random $d$-bit string, and repeats the same answer when $x$ is asked again. Real hash functions only approximate it, but properties are often stated and proved in this model.

:::

::: {#def-hash-properties .definition name="Desirable properties"}

1. *One-way (preimage resistant):* given $y$, it is infeasible to find any $x$ with $h(x)=y$.
2. *Collision resistant:* it is infeasible to find any $x\ne x'$ with $h(x)=h(x')$.
3. *Target collision resistant (second preimage resistant):* given $x$, it is infeasible to find $x'\ne x$ with $h(x')=h(x)$.
4. *Pseudorandom:* the outputs cannot be distinguished from those of a random oracle.
5. *Non-malleable:* from $h(x)$ it is infeasible to produce $h(x')$ for a related $x'$ (such as $x+1$).

:::

::: {#prp-cr-implies-tcr .proposition name="Collision resistance implies target collision resistance"}

If $h$ is collision resistant, it is target collision resistant.

:::

::: {.proof}

An algorithm that, given $x$, finds $x'\ne x$ with $h(x')=h(x)$ also finds a collision: draw $x$ in the way that algorithm expects, run it, and output the pair $(x,x')$. This succeeds just as often. So if collisions are infeasible to find, so are second preimages.

:::

Neither one-wayness nor collision resistance implies the other. If $h$ is one-way, then $h'(x)=h(x\text{ without its last bit})$ is one-way, but $x0$ and $x1$ collide.

If $h$ is collision resistant, let $h'(x)=0\,\|\,x$ for $|x|=d$ and $1\,\|\,h(x)$ otherwise. It is collision resistant, but a digest $0\,\|\,x$ is trivially inverted. A random oracle has all five properties.

::: {#prp-birthday-attack .proposition name="Birthday attack"}

For a random oracle with $d$-bit outputs, about $2^{d/2}$ queries suffice to find a collision with constant probability, while finding a preimage of a given $y$ takes about $2^d$ queries.

:::

::: {.proof}

1. With $q$ distinct queries, the probability that no two answers agree is $\prod_{i<q}(1-i/2^d)\le e^{-q(q-1)/2^{d+1}}$ (as in @prp-no-collision-exact), which is at most $e^{-1/2}$ once $q\ge2^{d/2}+1$. In the other direction, by the union bound over pairs, $q$ queries collide with probability at most $q(q-1)/2^{d+1}$, so far fewer than $2^{d/2}$ queries rarely succeed.

2. Each new query hits a given $y$ with probability $2^{-d}$, so $q$ distinct queries hit it with probability $1-(1-2^{-d})^q$. This is at most $q\,2^{-d}$ by the union bound, so far fewer than $2^d$ queries rarely succeed. For $q=2^d$ it is at least $1-e^{-1}$.

:::

So a $d$-bit hash offers only $d/2$ bits of security against collisions, which is why digests of $256$ bits are used. The numbers for $d=16$ are in @exm-hash-birthday.

## Applications

1. *Password storage:* store $h(\text{password})$, not the password, so that a stolen file does not show the passwords. This does not protect a weak password: a thief hashes likely passwords and compares. Each user gets a random *salt* $s$, storing $(s,h(s\,\|\,\text{password}))$, so that precomputed tables are useless and every user must be attacked separately.
2. *File integrity:* publish $h(F)$; a corrupted or replaced file is detected. This needs target collision resistance.
3. *Commitments:* to commit to a bid $x$ without revealing it, publish $h(r\,\|\,x)$ for a random $r$; later reveal $r$ and $x$. Binding needs collision resistance. Hiding needs more than one-wayness, which still allows $h$ to leak part of $x$; a random oracle gives it. In an auction $h$ must also be non-malleable, or a rival turns your commitment to $x$ into one to $x+1$.
4. *Digital signatures:* sign $h(M)$ instead of a long message $M$ (@sec-cs-public-key-encryption-public-key-cryptography).
