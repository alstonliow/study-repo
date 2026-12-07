::: {.problem #prob-cs255hw-2-q1 origin="external" source="cs255hw-2-q1"}
(The trouble with compression) Let $(E,D)$ be a semantically secure cipher that operates on messages in $\{0,1\}^{\le n}$ (i.e. messages whose length is at most $n$ bits). Suppose that the ciphertext output by the encryption algorithm is exactly 128 bits longer than the input plaintext. To reduce ciphertext size, there is a strong desire to combine encryption with lossless compression. We can think of compression as a function from $\{0,1\}^{\le n}$ to $\{0,1\}^{\le n}$ where, for some messages, the output is shorter than the input. As always, the compression algorithm is publicly known to everyone.

a. Compress-then-encrypt: Suppose the encryptor compresses the plaintext message $m$ before passing it to the encryption algorithm $E$. Some $n$-bit messages compress well, while other messages do not compress at all. Show that the resulting system is not semantically secure by exhibiting a semantic security adversary that obtains advantage close to 1.

b. Encrypt-then-compress: Suppose that instead, the encryptor applies compression to the output of algorithm $E$ (here you may assume the compression algorithm takes messages of length up to $n+128$ bits as input). Explain why this proposal is of no use for reducing ciphertext size.
:::

::: {.problem #prob-cs255hw-2-q3 origin="external" source="cs255hw-2-q3"}
The purpose of this problem is to exercise the concept of advantage. Consider the following two experiments EXP(0) and EXP(1) between a challenger and an adversary $A$:

- In EXP(0) the challenger choose a uniform random number $x$ in the set $\{1,2,\dots,6\}$, and sends $x$ to the adversary $A$.
- In EXP(1) the challenger choose a uniform random number $y$ in the set $\{1,2,\dots,10\}$, and sends $y$ to the adversary $A$.

The adversary's goal is to distinguish these two experiments: at the end of each experiment the adversary $A$ outputs a bit 0 or 1 for its guess for which experiment it is in. For $b=0,1$ let $W_b$ be the event that in experiment $b$ the adversary outputs 1. The adversary tries to maximize its distinguishing advantage, namely the quantity
$$\mathrm{Adv}[A]:=\Pr[W_0]-\Pr[W_1]\in[0,1].$$
The advantage Adv captures the adversary's ability to distinguish the two distributions. If the advantage is 0 then the adversary behaves exactly the same in both experiments and therefore does not distinguish between them. If the advantage is 1 then the adversary can tell perfectly what experiment it is in. If the advantage is negligible for all efficient adversaries (as defined in class) then we say that the two experiments are indistinguishable.

a. Consider the following adversary $A_0$ that takes as input an integer $z$ and outputs $\{0,1\}$:

if $z\in\{1,\dots,4\}$: output $0$; else: output $1$.

What is the advantage $\mathrm{Adv}[A_0]$ of this adversary in distinguishing the two experiments?

b. Describe an adversary $A_1$ that achieves the highest advantage you can think of.
:::

::: {.problem #prob-cs255hw-2-q6 origin="external" source="cs255hw-2-q6"}
(Exercising the definition of semantic security) Let $(E,D)$ be a semantically secure cipher defined over $(\mathcal K,\mathcal M,\mathcal C)$, where $\mathcal M=\mathcal C=\{0,1\}^L$. Which of the following encryption algorithms yields a semantically secure scheme? Either give an attack or provide a security proof. To prove security, prove the contrapositive, that is prove that a semantic security attacker $A$ on the proposed system gives a semantic security attacker $B$ on $(E,D)$, with the same advantage.

a. $E_1(k,m):=0\,\|\,E(k,m)$

b. $E_2(k,m):=E(k,m)\,\|\,\mathrm{parity}(m)$

c. $E_3(k,m):=\mathrm{reverse}(E(k,m))$

d. $E_4(k,m):=E(k,\mathrm{reverse}(m))$

Here, for a bit string $s$, $\mathrm{parity}(s)$ is 1 if the number of 1's in $s$ is odd, and 0 otherwise; also, $\mathrm{reverse}(s)$ is the string obtained by reversing the order of the bits in $s$, e.g., $\mathrm{reverse}(1011)=1101$.
:::
