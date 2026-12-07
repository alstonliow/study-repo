::: {.problem #prob-cs255hw-4-q6 origin="external" source="cs255hw-4-q6"}
(authenticated key exchange) In class we saw a one-sided AKE (authenticated key exchange protocol) with forward-secrecy and a two-sided AKE without forward-secrecy. Let's try to construct the best of both worlds: a two-sided AKE with forward-secrecy.

Consider the following two-sided AKE with forward-secrecy between Alice and Bank: They each have a certificate for a signing key and we denote by $S_{\mathrm{alice}}(\mathrm{data})$ and $S_{\mathrm{bank}}(\mathrm{data})$ their respective signatures on 'data'. They fix a group $G$ of order $q$ and generator $g\in G$. Alice chooses a random $a$ and Bank chooses a random $b$, both in $\mathbb Z_q$. They exchange the following messages:
$$\begin{array}{lcl}\text{Alice}&\xrightarrow{\ \ g^a,\ \mathrm{cert}_{\mathrm{alice}},\ S_{\mathrm{alice}}(g^a)\ \ }&\text{Bank}\\[2pt]\text{Alice}&\xleftarrow{\ \ g^b,\ \mathrm{cert}_{\mathrm{bank}},\ S_{\mathrm{bank}}(g^a,g^b)\ \ }&\text{Bank}\end{array}$$
Alice computes $k\leftarrow H(g^{ab},\text{``alice''})$ and Bank computes $k\leftarrow H(g^{ab},\text{id from }\mathrm{cert}_{\mathrm{alice}})$.

Both sides compute the same key $k$ using a hash function $H:G\times\mathrm{ID}\to\mathcal K$, and each side deletes its secret $a$ or $b$. If all the certificates and signatures verify correctly then Alice thinks she is speaking with Bank and Bank thinks it is speaking with Alice. The protocol provides forward-secrecy because a compromise of the server or the client does not compromise past sessions.

Since the Diffie-Hellman messages in this protocol are signed by the participants, one might expect that the protocol is secure against a person-in-the-middle attack. Unfortunately that is incorrect: the protocol is vulnerable to an identity misbinding attack. An attacker can cause the protocol to terminate successfully where Bank thinks it is talking to Alice, but Alice thinks she is talking to the attacker.

Describe the attack. What does the attacker do? Recall that the attacker can block messages and replace them with its own messages.
:::
