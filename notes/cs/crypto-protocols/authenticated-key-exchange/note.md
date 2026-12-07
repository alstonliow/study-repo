---
title: "Authenticated Key Exchange and TLS"
sources: [cs255-16, bs-21]
requires: [cs/crypto-protocols/signature-schemes-and-pki, cs/crypto-protocols/identification-protocols]
aliases: [cs/cryptography/authenticated-key-exchange]   # old ids (moved)
status: draft
---

<!-- Added 2026-12-07 from Stanford CS255 (Winter 2025), Lecture 16 and Boneh–Shoup Chapter 21, in our own wording; proofs written out in steps. -->

Anonymous Diffie–Hellman (@prp-dh-commuting) gives a shared key but no idea with whom. An *authenticated key exchange* (AKE) ends with both sides holding the same session key and knowing the identity of the other.

::: {#def-ake .definition name="Authenticated key exchange"}

An *AKE* is an interactive protocol between two parties, each holding a long-term key (a signing key with a certificate, or a shared secret). At the end each party outputs a session key $k$ and the identity of its partner. It is *secure* if an active network attacker, who may delay, drop, modify and inject messages, cannot learn any session key between honest parties, nor make an honest party accept a key that is not shared with the party it names.

:::

::: {#def-pfs .definition name="Forward secrecy"}

A protocol has *forward secrecy* if a later compromise of the long-term keys does not reveal earlier session keys.

:::

A signed exchange achieves both. The server holds a signing key with a certificate and the client a trusted CA key.

1. The client sends $g^a$ with $a$ fresh.
2. The server replies $g^b$ with $b$ fresh and a signature $\mathrm{Sign}(sk_S,\ g^a\,\|\,g^b)$ and its certificate.
3. Both compute $k=H(g^{ab})$ and delete $a,b$.

::: {#prp-signed-dh .proposition name="Signed Diffie–Hellman (one-sided)"}

Under DDH and with a secure signature scheme and hash modelled as a random oracle, this protocol lets the client authenticate the server and gives forward secrecy. The server is not authenticated to the client's identity.

:::

::: {.proof}

1. An active attacker replacing $g^b$ by its own $g^{b'}$ must provide a signature on $(g^a,g^{b'})$ valid for the server's key, a forgery since the server never signed that pair.
2. So the client's $g^{ab}$ is computed with the server's real $b$ and the client's own $a$. An eavesdropper sees only $g^a,g^b$ and cannot find $g^{ab}$ under CDH.
3. The long-term key $sk_S$ is used only to sign, never to derive $k$, and $a,b$ are deleted, so its later theft reveals nothing about earlier $k$. That is forward secrecy.

:::

To authenticate the client as well, it must also sign the transcript, binding both identities into what is signed. Signing only its own share is not enough, because an attacker can relay messages so that the bank believes it is talking to a client while the client believes it is talking to the attacker (the *identity misbinding* attack, homework 4, Problem 6). Including the partner's identity in each signature closes it.

TLS 1.3 is this pattern. The client sends its key share in the first message; the server answers with its share, its certificate, a signature over the whole transcript so far, and a MAC ("Finished") under a key derived from the exchange, which binds the choice of algorithms and stops downgrade attacks. Keys for the two directions come from the shared secret through a hash-based key derivation, and application data is sent with an authenticated cipher (@sec-cs-message-integrity-authenticated-encryption).
