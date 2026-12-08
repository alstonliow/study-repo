---
title: "More Quantum Cryptography"
sources: [dewolfqc-18]
requires: [cs/quantum-cryptography/quantum-key-distribution, cs/quantum-cryptography/bit-commitment, cs/crypto-protocols/post-quantum-cryptography]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 18 (More quantum cryptography), in our own wording; a survey, nothing is proved. -->

Quantum cryptography is a large area; this note lists the results mentioned next to BB84 and the impossibility of bit commitment, without proofs.

- *Partial bit commitment and weak coin flipping.* There are quantum bit commitment protocols that are partially concealing and partially binding, impossible classically. A primitive called weak coin flipping can be implemented almost perfectly with quantum communication and not at all classically, even though the strong version is impossible (@thm-no-quantum-bit-commitment).

- *Secure multi-party quantum computation.* If a bounded fraction of the $k$ players is dishonest, the players can compute any function of their $k$ inputs without revealing to player $i$ more than follows from $i$'s input and the function value.

- *Bounded quantum storage.* Nearly perfect bit commitment and coin flipping are possible if the dishonest party cannot keep large quantum states coherent for long. This is reasonable at the present state of technology, though a breakthrough in physical realisation would remove the assumption.

- *Device-independent cryptography.* Alice and Bob do key distribution or randomness generation without trusting their devices, by using violations of Bell inequalities such as the CHSH inequality (@thm-chsh-classical) to certify entanglement, and then using that entanglement. Tampered devices can still violate CHSH only if they really share entangled states.

- *Practice.* QKD is much easier to realise than general quantum computation: prepare qubits (usually photons) in the computational or Hadamard basis, send them through a fibre or free space, and measure them in one of the two bases. Commercial QKD systems exist, but imperfect sources and detectors regularly expose implementation loopholes that vendors then patch.

QKD, secure against any adversary, and post-quantum cryptography (@sec-cs-crypto-protocols-post-quantum-cryptography), secure against quantum adversaries under a computational assumption, are complementary answers to Shor's algorithm. A good reference for the topics above is the survey by Broadbent and Schaffner.
