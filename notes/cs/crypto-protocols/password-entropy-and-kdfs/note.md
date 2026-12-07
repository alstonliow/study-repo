---
title: "Password Entropy and Key Derivation"
sources: [missing20-9]
requires: [cs/crypto-protocols/identification-protocols]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 9 "Security and Cryptography" (entropy of passwords, key derivation functions, salted password storage, keys from passphrases); in our own wording, all numbers checked by a short computation. Hash functions and symmetric encryption from the same lecture are covered by existing notes and only linked here. -->

How strong is a password? The useful measure is not how strange it looks but how many guesses an attacker who knows *how* it was chosen needs, and how much each guess costs.

::: {#def-password-entropy .definition name="Password entropy"}

Suppose a password is drawn uniformly at random from a set of $N$ possibilities, by a procedure (the *model*) the attacker is assumed to know; only the random choices are secret. Its *entropy* is

$$
H = \log_2 N \text{ bits},
$$

the entropy (@def-entropy) of the uniform distribution on $N$ outcomes. Choices made independently add: $k$ independent uniform choices from $n$ options give $N = n^k$ and $H = k \log_2 n$.

:::

A fair coin gives $1$ bit, a fair die $\log_2 6 \approx 2.58$ bits. A password that merely *looks* random but follows a common pattern (a dictionary word with letters replaced by digits and a symbol appended) has only as much entropy as the pattern leaves free, which is small, however unusual it looks to a human.

::: {#exm-passphrase-entropy .example name="Random words versus random characters"}

- Four words chosen independently from a list of $2048 = 2^{11}$ words: $H = 4 \cdot 11 = 44$ bits.
- Six words from the $7776 = 6^5$-word Diceware list, each picked by five dice rolls: $H = 6 \log_2 7776 \approx 77.5$ bits.
- Eight characters chosen independently from the $95$ printable ASCII characters: $H = 8 \log_2 95 \approx 52.6$ bits.

The six-word passphrase is both stronger than the eight random characters and easier to remember.

:::

::: {#prp-expected-guesses .proposition name="Expected number of guesses"}

If a password is uniform over $N = 2^H$ possibilities and the attacker tries candidates in any fixed order, without repetition, until it succeeds, the expected number of guesses is

$$
\frac{N+1}{2} \approx 2^{H-1}.
$$

:::

::: {.proof}

1. The password is equally likely to be any of the $N$ candidates, so it is the $i$-th candidate tried with probability $1/N$, for each $i = 1, \dots, N$.
2. The expected number of guesses is therefore
$$
\sum_{i=1}^{N} i \cdot \frac{1}{N} = \frac{1}{N} \cdot \frac{N(N+1)}{2} = \frac{N+1}{2}.
$$
3. For large $N$, $(N+1)/2 \approx N/2 = 2^{H-1}$.

:::

Which entropy suffices depends on the threat model. Against *online* guessing, where every guess is a login attempt the server can rate-limit, a $44$-bit password needs about $2^{43}$ guesses, which at $1000$ guesses per second takes about $279$ years, so roughly $40$ bits is enough. Against *offline* guessing, where the attacker has stolen the password hashes and tries $10^{10}$ fast hashes per second on its own hardware, the same $2^{43}$ guesses take under $15$ minutes; offline resistance needs $80$ bits or more, or a slow hash.

::: {#def-kdf .definition name="Key derivation function"}

A *key derivation function* (KDF) maps a password (or other secret) and a salt to a key of fixed length, $k = \mathrm{KDF}(\mathrm{pw}, s)$, behaving like a hash function (@sec-cs-message-integrity-cryptographic-hash-functions) but deliberately *slow*: evaluating it costs a tunable amount of work, for instance $c$ iterations of a hash in PBKDF2, and in scrypt and Argon2 also a large amount of memory.

:::

::: {#prp-work-factor .proposition name="A work factor adds bits"}

If one KDF evaluation costs $c$ times as much as one plain hash, an offline attacker's expected cost for a password of entropy $H$ equals that of guessing a password of entropy $H + \log_2 c$ with the plain hash.

:::

::: {.proof}

1. By @prp-expected-guesses the attacker expects $2^{H-1}$ guesses, and each now costs $c$ hash evaluations.
2. The expected cost is $c \cdot 2^{H-1} = 2^{\log_2 c} \cdot 2^{H-1} = 2^{(H + \log_2 c) - 1}$ hash evaluations.
3. By @prp-expected-guesses again, this is the expected cost of guessing a password of entropy $H + \log_2 c$ with the plain hash.

:::

With $c = 600{,}000$ iterations, $\log_2 c \approx 19.2$, so the $44$-bit passphrase above behaves offline like a $63$-bit one: the attack from before grows from under $15$ minutes to about $17$ years. The defender pays the factor $c$ only once per login, which is why the trade is worth it.

::: {#fig-password-entropy-and-kdfs-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.11cm,y=0.8cm]
\draw[->] (0,0) -- (90,0) node[lab, right] {bits};
\foreach \b in {0,20,40,60,80} { \draw (\b,0.1) -- (\b,-0.1) node[tick, below] {\b}; }
\draw[regionA] (0,0.4) rectangle (44,0.8); \node[tick, anchor=west] at (45,0.6) {4 words};
\draw[regionA] (0,1.0) rectangle (44,1.4); \draw[regionB] (44,1.0) rectangle (63.2,1.4); \node[tick, anchor=west] at (64,1.2) {4 words, KDF $c = 600{,}000$};
\draw[regionA] (0,1.6) rectangle (52.6,2.0); \node[tick, anchor=west] at (53.5,1.8) {8 random characters};
\draw[regionA] (0,2.2) rectangle (77.5,2.6); \node[tick, anchor=west] at (78.5,2.4) {6 Diceware words};
\draw[emph, dashed] (40,0) -- (40,3.0) node[tick, above] {online};
\draw[emph, dashed] (80,0) -- (80,3.0) node[tick, above] {offline};
\end{tikzpicture}
\end{center}
```

Entropy of the example passwords against the rough thresholds for online and offline guessing; a slow KDF adds $\log_2 c$ bits against offline attacks

:::

A KDF has two uses. *Storing passwords*: the server keeps a random salt and $\mathrm{KDF}(\mathrm{pw}, s)$ per user, exactly the salted storage of @def-password-storage with the KDF as the slow hash. *Keys from passphrases*: to encrypt a file under a passphrase, one draws a random salt, derives $k = \mathrm{KDF}(\mathrm{pw}, s)$ and encrypts with a symmetric cipher (@def-symmetric-encryption) under $k$, storing $s$ next to the ciphertext so that the same key can be derived again for decryption.
