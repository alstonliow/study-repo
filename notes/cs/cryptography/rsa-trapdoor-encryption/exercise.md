::: {.problem #prob-cs255hw-4-q1 origin="external" source="cs255hw-4-q1"}
(RSA modulus) Let's explore why in the RSA trapdoor permutation every party has to be assigned a different modulus $n=pq$. Suppose we try to use the same modulus $n=pq$ for everyone. Every party is assigned a public exponent $e_i\in\mathbb Z$ and a private exponent $d_i\in\mathbb Z$ such that $e_i\cdot d_i=1\bmod\varphi(n)$. At first this appears to work fine: to sign a message $m\in\mathcal M$, Alice would publish the signature $\sigma_a\leftarrow H(m)^{d_a}\in\mathbb Z_n$ where $H:\mathcal M\to\mathbb Z_n^*$ is a hash function. Similarly, Bob would publish the signature $\sigma_b\leftarrow H(m)^{d_b}\in\mathbb Z_n$. Since Alice is the only one who knows $d_a\in\mathbb Z$ and Bob is the only one who knows $d_b$, this seems fine.

Let's show that this is completely insecure: Bob can use his secret key $d_b$ to sign messages on behalf of Alice.

a. Show that Bob can use his public-private key pair $(e_b,d_b)$ to obtain a multiple of $\varphi(n)$. Let us denote that integer by $V$.

b. Now, suppose Bob knows Alice's public key $e_a$. Show that for any message $m\in\mathcal M$, Bob can compute $\sigma\leftarrow H(m)^{1/e_a}\in\mathbb Z_n$. In other words, Bob can invert Alice's trapdoor permutation and obtain her signature on $m$.

Hint: First, suppose $e_a$ is relatively prime to $V$. Then Bob can find an integer $d$ such that $d\cdot e_a=1\bmod V$. Show that $d$ can be used to efficiently compute $\sigma$. Next, show how to make your algorithm work even if $e_a$ is not relatively prime to $V$.

Note: In fact, one can show that Bob can completely factor the global modulus $n$. Then Bob can compute Alice's secret key $d_a$.
:::
