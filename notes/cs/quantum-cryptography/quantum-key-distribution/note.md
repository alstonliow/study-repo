---
title: "Quantum Key Distribution: BB84"
sources: [dewolfqc-18]
requires: [cs/symmetric-encryption/ciphers-and-perfect-secrecy, cs/quantum-information/mixed-states]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 18 (Saving cryptography from Shor; Quantum key distribution), in our own wording. Security of BB84 is not proved; the information-disturbance tradeoff is computed for one attack (the numbers checked numerically). -->

Shor's algorithm breaks RSA and Diffie–Hellman (@prp-quantum-impact). One response is post-quantum cryptography, classical schemes believed hard even for quantum computers (@sec-cs-crypto-protocols-post-quantum-cryptography). The other is quantum cryptography, whose honest users need a simple quantum device but whose security can be information-theoretic rather than resting on unproven hardness.

The one-time pad (@def-one-time-pad) is information-theoretically secure (@thm-otp-perfect) if Alice and Bob share a secret key $K$ as long as the message: Alice sends $C=M\oplus K$ and Bob recovers $M=C\oplus K$. The problem is to share $K$ without Eve learning anything about it, which is impossible classically over a public channel but possible with quantum communication.

::: {#def-bb84 .definition name="The BB84 protocol"}

Basis $0$ is the computational basis $\{|0\rangle,|1\rangle\}$ and basis $1$ is the Hadamard basis $\{|+\rangle,|-\rangle\}$. A bit $a$ *encoded in basis $b$* is the state $|a\rangle$ for $b=0$ and $H|a\rangle$ for $b=1$ (so $a=0,b=1$ gives $|+\rangle$).

1. Alice chooses random bits $a_1,\dots,a_n$ and random bases $b_1,\dots,b_n$, and sends $a_i$ encoded in basis $b_i$ over the public quantum channel.
2. Bob chooses random bases $b'_i$, measures the $i$-th qubit in basis $b'_i$ and gets $a'_i$.
3. Bob announces all $b'_i$ (which also tells Alice that he has measured), and Alice announces all $b_i$. For about $n/2$ positions $b_i=b'_i$, and there $a'_i=a_i$ unless there was noise or tampering. These positions are the *shared string*.
4. Alice picks $n/4$ random positions of the shared string and sends Bob their locations and her bits there. If the fraction of mismatches is significantly above the natural noise rate, they suspect an eavesdropper and abort.
5. Otherwise they discard the $n/4$ test bits; about $n/4$ bits remain, the *raw key*. Classical postprocessing then gives identical keys (*information reconciliation*) of which Eve has negligible information (*privacy amplification*, for instance by the leftover hash lemma).

:::

::: {#fig-quantum-key-distribution-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->, faint] (-2.6,0) -- (2.8,0); \draw[->, faint] (0,-2.6) -- (0,2.8);
\draw[->, emph] (0,0) -- (2.3,0) node[lab, anchor=west] {$|0\rangle$};
\draw[->, emph] (0,0) -- (0,2.3) node[lab, anchor=south] {$|1\rangle$};
\draw[->, emph] (0,0) -- (45:2.3) node[lab, anchor=south west] {$|+\rangle$};
\draw[->, emph] (0,0) -- (135:2.3) node[lab, anchor=south east] {$-|-\rangle$};
\draw[->, bold] (0,0) -- (22.5:2.3) node[lab, anchor=north west] {Eve $0$};
\draw[->, bold] (0,0) -- (112.5:2.3) node[lab, anchor=south east] {Eve $1$};
\end{tikzpicture}
\end{center}
```

The four BB84 states in the real plane: $|0\rangle,|+\rangle$ encode $0$, and $|1\rangle,|-\rangle$ (shown as $-|-\rangle$, the same physical state) encode $1$. Eve's measurement basis (thick) lies halfway between the two encodings of each bit.

:::

The communication is $n$ qubits in step 1, $2n$ bits in step 3, and $O(n)$ bits in steps 4 and 5, linear in the length of the final key. The classical channel in steps 3–5 must be *authenticated* (Eve may listen but not modify it), so QKD in practice grows an initial shared secret rather than creating one from nothing; the name might better be "quantum eavesdropper detection".

Proving BB84 secure against all attacks is hard (it took more than a decade, by Mayers and by Lo and Chau; cited). The reason it works is that, when the qubits travel, Eve does not yet know the bases $b_i$ (she learns them in step 3, too late). A measurement that tells her much about $a_i$ must disturb the state, and Alice and Bob detect the disturbance in step 4.

## An information-disturbance example

Consider only attacks where Eve measures each qubit separately (the general case reduces to this by the quantum de Finetti theorem, not covered here). From Eve's view, $a_i=0$ is the uniform mixture of $|0\rangle$ and $|+\rangle$, and $a_i=1$ of $|1\rangle$ and $|-\rangle$ (@def-density-matrix).

::: {#prp-bb84-attack .proposition name="Eve's measurement at angle $\pi/8$"}

Suppose Eve measures in the orthonormal basis $\cos\frac\pi8|0\rangle+\sin\frac\pi8|1\rangle$ (guess $0$) and $-\sin\frac\pi8|0\rangle+\cos\frac\pi8|1\rangle$ (guess $1$). Then

1. her guess equals $a_i$ with probability $\cos^2(\pi/8)\approx0.854$;
2. if Bob then measures in the basis used by Alice, his bit differs from $a_i$ with probability $1/4$.

:::

::: {.proof}

1. Her first basis vector lies at angle $\frac\pi8$, halfway between $|0\rangle$ (angle $0$) and $|+\rangle$ (angle $\frac\pi4$), the two encodings of $0$; the second at angle $\frac{5\pi}8$ is halfway between $|1\rangle$ (angle $\frac\pi2$) and $|-\rangle$ (angle $\frac{3\pi}4$, the same state as $-|-\rangle$). A real vector at angle $\alpha$ and one at angle $\beta$ have squared overlap $\cos^2(\alpha-\beta)$, so for each of the four states Eve guesses correctly with probability $\cos^2(\pi/8)$.

2. After her measurement the qubit is Eve's basis vector. Take the encoding $|0\rangle$ with Bob measuring in the computational basis. If Eve guessed right (probability $\cos^2\frac\pi8$) the qubit is at angle $\frac\pi8$ from $|0\rangle$ and Bob errs with probability $\sin^2\frac\pi8$; if she guessed wrong (probability $\sin^2\frac\pi8$) the qubit is at angle $\frac{5\pi}8$ and Bob errs with probability $\cos^2\frac\pi8$. The other three encodings are symmetric. The error probability is

$$
2\cos^2\tfrac\pi8\sin^2\tfrac\pi8=\tfrac12\sin^2\tfrac\pi4=\tfrac14 .
$$

:::

So with probability $\frac12$ per position being a test position, Eve is caught on that position with probability $\frac14$: with $n/4$ test bits she is detected with overwhelming probability. A less disturbing measurement lowers the detection probability, but then also lowers what she learns about $a_i$; the value $\cos^2(\pi/8)$ is the same as in the $2\to1$ quantum random access code (@sec-cs-quantum-information-random-access-codes).
