---
title: "Identification and Password Protocols"
sources: [cs255-15, bs-18]
requires: [cs/message-integrity/collision-resistance-constructions]
aliases: [cs/cryptography/identification-protocols]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 15 and Boneh–Shoup Chapter 18, in our own wording; proofs written out in steps. -->

An identification protocol lets a user prove who they are to a server. The protocols differ in what an attacker may do: read the server's database, eavesdrop on a login, or impersonate the server to the user.

::: {#def-password-storage .definition name="Salted password storage"}

The server stores, for each user, a random *salt* $s$ and the hash $H(s\,\|\,\mathrm{pw})$, and on login recomputes the hash of the submitted password. With a *slow* hash (a hash iterated many times, or a memory-hard function) each guess is expensive for an attacker as well.

:::

::: {#prp-salt .proposition name="Salting defeats precomputation"}

If the salt is random and unique per user, an attacker who steals the database must run a separate dictionary search for each user: a dictionary of $D$ candidate passwords costs $D$ hashes per user, instead of one precomputed table reused for all users.

:::

::: {.proof}

1. Without salts, the attacker hashes the $D$ candidates once into a table, and compares each stolen hash against it, total $D+U$ for $U$ users.
2. With a unique salt per user, the hash of a candidate depends on the user's salt, so a table for one user is useless for another.
3. The attacker needs $D$ hashes per user, total $D\cdot U$.

:::

Precomputation with limited memory still helps against unsalted hashes: a table of $B$ chain endpoints lets one invert a permutation in time about $|X|/B$ (homework 4, Problem 4).

A stolen password file is not the only threat. A password sent in the clear is learned by an eavesdropper, so the next protocol makes each password usable once.

::: {#def-skey .definition name="One-time passwords from a hash chain (S/Key)"}

Let $f$ be a one-way function. The user picks $x_0$ at random and the server stores $x_n=f^{(n)}(x_0)$. At login number $i=1,2,\dots$ the user sends $x_{n-i}=f^{(n-i)}(x_0)$ and the server checks that $f(x_{n-i})$ equals the value it stored, then replaces the stored value by $x_{n-i}$.

:::

An eavesdropper learns $x_{n-i}$ but needs $x_{n-i-1}$ for the next login, which is a preimage of $x_{n-i}$. If $f$ is one-way, this is infeasible. The chain runs out after $n$ logins, and the user must set a new one. Security needs the *iterated* function $f^{(i)}$ to be one-way, which is true for permutations but needs an argument in general (homework 4, Problem 5).

An active attacker who talks to the user, and not only to the server, defeats one-time passwords: it can ask for the next value. The defence is a challenge-response protocol.

::: {#def-challenge-response .definition name="MAC-based challenge-response"}

The user and server share a MAC key $k$. The server sends a fresh random challenge $r$ and the user answers $t=S(k,r)$. The server accepts iff $V(k,r,t)$ accepts.

:::

::: {#prp-challenge-response-secure .proposition name="Security of challenge-response"}

If the MAC is secure and challenges are drawn uniformly from a set $R$, an adversary that first talks to the user $q$ times with challenges of its choice, and then tries to log in, succeeds with probability at most $\mathrm{Adv}_{\mathrm{MAC}}+q/|R|$.

:::

::: {.proof}

1. The adversary makes up to $q$ queries and learns $t_i=S(k,r_i)$ for the $r_i$ it chose.
2. At the login the server draws a fresh $r$, independent of the past. With probability at most $q/|R|$ it equals one of the $r_i$, and the adversary replays the answer.
3. Otherwise $r$ is a new message, and an accepted answer is a forgery for the MAC.

:::

The secret $k$ must still be stored by the server, so a break-in at the server compromises users. Public-key identification, where the server stores only a public key, avoids this and is the subject of the Schnorr protocol (@sec-cs-crypto-protocols-zero-knowledge-proofs).
