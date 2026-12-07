<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-4-q1" status="draft"}
a. Since $e_bd_b\equiv1\pmod{\varphi(n)}$, the integer $V:=e_bd_b-1$ is a multiple of $\varphi(n)$.

b. 1. Suppose first $\gcd(e_a,V)=1$. The extended Euclidean algorithm gives $d$ with $de_a\equiv1\pmod V$, so $de_a=1+tV=1+t'\varphi(n)$ for integers $t,t'$.
2. Bob computes $\sigma=H(m)^d\bmod n$. Then $\sigma^{e_a}=H(m)^{de_a}=H(m)\cdot\bigl(H(m)^{\varphi(n)}\bigr)^{t'}=H(m)$, using Euler's theorem since $H(m)\in\mathbb Z_n^*$. So $\sigma$ is Alice's signature $H(m)^{1/e_a}$.
3. In general, let $V'$ be what remains of $V$ after dividing out repeatedly by $\gcd(V,e_a)$ until the gcd is $1$. Thus $V'$ is coprime to $e_a$ and every prime of $V$ that divides $e_a$ has been removed.
4. Because $\gcd(e_a,\varphi(n))=1$ (Alice's key is valid), no prime dividing $e_a$ divides $\varphi(n)$, so removing these primes from $V$ leaves a multiple of $\varphi(n)$: $\varphi(n)\mid V'$.
5. Now run step 1 with $V'$ in place of $V$: find $d$ with $de_a\equiv1\pmod{V'}$; then $de_a\equiv1\pmod{\varphi(n)}$ and $\sigma=H(m)^d$ works as before.
:::
