::: {.problem #prob-dewolfqc-5-q1 origin="external" source="dewolfqc-5-q1"}
This exercise is about efficient classical implementation of modular exponentiation. 

(a) Given $n$-bit numbers $x$ and $N$, compute the whole sequence\
$x^0$ mod $N$, $x^1$ mod $N$, $x^2$ mod $N$, $x^4$ mod $N$, $x^8$ mod $N$, $x^{16}$ mod $N,\ldots,x^{2^{n-1}}$ mod $N$,\
using $O(n^2\log(n)\log\log(n))$ steps.

(b) Suppose $n$-bit number $a$ can be written as $a=a_{n-1}\ldots a_1a_0$ in binary.  Express $x^a$ mod $N$ as a product of the numbers computed in part (a).

(c) Show that you can compute $f(a)=x^a$ mod $N$ in $O(n^2\log(n)\log\log(n))$ steps.
:::

::: {.problem #prob-dewolfqc-5-q3 origin="external" source="dewolfqc-5-q3"}
This exercise explains basic RSA encryption.  Suppose Alice wants to allow other people to send encrypted messages to her, such that she is the only one who can decrypt them. She believes that factoring an $n$-bit number can't be done efficiently (efficient $=$ in time polynomial in $n$).  So in particular, she doesn't believe in quantum computing.

Alice chooses two large random prime numbers, $p$ and $q$, and computes their product $N=p\cdot q$ (a typical size is to have $N$ a number of $n=2048$ bits, which corresponds to both $p$ and $q$ being numbers of roughly 1024 bits).
She computes the so-called Euler $\phi$-function: $\phi(N)=(p-1)(q-1)$; she also chooses an *encryption exponent* $e$, which doesn't share any nontrivial factor with $\phi(N)$ (i.e., $e$ and $\phi(N)$ are coprime).
Group theory guarantees there is an efficiently computable *decryption exponent* $d$ such that $de=1$ mod $\phi(N)$. The *public key* consists of $e$ and $N$ (Alice puts this on her homepage), while the *secret key* consists of $d$ and the factorization of $N$.
Any number $m\in\{1,\ldots,N-1\}$ that is coprime to $N$, can be used as a message. There are $\phi(N)$ such $m$, and these numbers form a group under the operation of multiplication mod $N$.
The number of bits $n=\lceil\log N\rceil$ of $N$ is the maximal length (in bits) of a message $m$ and also the length (in bits) of the encryption.
The encryption function is defined as $C(m)=m^e$ mod $N$, and the decryption function is $D(c)=c^d$ mod $N$.

(a) Give a randomized algorithm by which Alice can efficiently generate the secret and public key.

(b) Show that Bob can efficiently compute the encoding $C(m)$ of the message $m$ that he wants to send to Alice, knowing the public key but not the private key.

(c) Show that $D(C(m))=m$ for all possible messages.

(d) Show that Alice can efficiently decrypt the encryption $C(m)$ she receives from Bob.

(e) Show that if Charlie could factor $N$, then he could efficiently decrypt Bob's message.
:::
