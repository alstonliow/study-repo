::: {#exm-rsa-small .example name="RSA with small numbers" level="easy"}
Take $p=5$, $q=11$, so $N=55$ and $(p-1)(q-1)=40$. Choose $e=3$, which is coprime to $40$; then $d=3^{-1}\bmod40=27$, since $3\cdot27=81\equiv1$. The public key is $(55,3)$. The message $x=13$ is encrypted as $13^3\bmod55=2197\bmod55=52$, and decrypted as $52^{27}\bmod55=13$.
:::

<!-- Added 2026-12-29: a run of our own (checked by computation). -->

::: {#exm-rsa-decrypt-steps .example name="Decrypting and signing by square-and-multiply" level="easy"}

*Problem:* Keep $N=55$, $e=3$, $d=27$ from @exm-rsa-small. Compute $52^{27}\bmod55$ by hand, check the message $x=22$, and compute $\sigma=13^d\bmod N$.

*Solution:*

1. $27=11011_2$. Read the bits from the left, starting with $r=1$: square $r$, and if the bit is $1$ multiply by $52$, all modulo $55$.

| bit | $r^2\bmod55$ | new $r$ | exponent so far |
|---|---|---|---|
| 1 | 1 | 52 | 1 |
| 1 | 9 | 28 | 3 |
| 0 | 14 | 14 | 6 |
| 1 | 31 | 17 | 13 |
| 1 | 14 | 13 | 27 |

2. The result is $13$, the message of @exm-rsa-small.

3. Now $x=22$, with $\gcd(22,55)=11$. Encryption gives $22^3\bmod55=33$, and decryption gives $33^{27}\bmod55=22$. @thm-rsa-correct holds for every $x<N$, coprime to $N$ or not.

4. $\sigma=13^{27}\bmod55=7$, and everyone can check it with the public key: $7^3\bmod55=343\bmod55=13$. For large $p$ and $q$ no efficient way to compute $\sigma$ without $d$ is known. In this way RSA signs (@def-digital-signature); there $13$ is the hash of a message.

:::
