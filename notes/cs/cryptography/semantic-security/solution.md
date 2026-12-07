<!-- Solutions marked status="draft" were written by Claude in our own words, 
     no official solutions were available. Owner to review, then remove status. -->

::: {.solution for="prob-cs255hw-2-q1" status="draft"}
a. 1. Let $m_0=0^n$, which compresses to a string of length $\ell_0<n$, and let $m_1$ be an $n$-bit message that does not compress, so its compressed form has length $n$. Such an $m_1$ exists: there are $2^n$ strings of length $n$ but only $2^n-1$ strings shorter, so a lossless compressor cannot shrink them all.
2. Both messages have $n$ bits, so the adversary may submit them.
3. The ciphertext has length $|\mathrm{compress}(m_b)|+128$, which is $\ell_0+128$ for $b=0$ and $n+128$ for $b=1$.
4. The adversary outputs $0$ iff the ciphertext is shorter than $n+128$ bits. It is correct with probability $1$, so its advantage is $1$.

b. 1. The ciphertext $c=E(k,m)$ of a semantically secure cipher looks like a random string to an efficient observer, since it is indistinguishable from the encryption of anything else, including random messages.
2. A lossless compressor cannot shorten random strings: for length $\ell$ there are $2^\ell$ strings and at most $2^\ell-1$ shorter ones, so at most a fraction $2^{1-s}$ of strings of length $\ell$ can be shortened by $s$ bits.
3. So the compressed ciphertext is, with overwhelming probability, not shorter than the ciphertext. The proposal saves nothing.
:::

::: {.solution for="prob-cs255hw-2-q3" status="draft"}
a. 1. In EXP(0), $A_0$ outputs $1$ iff $x\in\{5,6\}$, so $\Pr[W_0]=2/6=1/3$.
2. In EXP(1), $A_0$ outputs $1$ iff $y\in\{5,\dots,10\}$, so $\Pr[W_1]=6/10=3/5$.
3. Hence $\Pr[W_0]-\Pr[W_1]=\tfrac13-\tfrac35=-\tfrac4{15}$, so the advantage in absolute value is $4/15$. (The signed quantity is negative because $A_0$ outputs $1$ more often in EXP(1); flipping its output gives $+4/15$.)

b. 1. Let $A_1$ output $1$ iff $z\in\{1,\dots,6\}$. Then $\Pr[W_0]=1$ and $\Pr[W_1]=6/10$.
2. Its advantage is $1-\tfrac35=\tfrac25$.
3. This is optimal: the points $1,\dots,6$ are exactly those where EXP(0) is more likely than EXP(1) ($\tfrac16>\tfrac1{10}$), and for any set $S$ the difference $\Pr[x\in S]-\Pr[y\in S]$ is largest when $S$ collects exactly these points. Points $7,\dots,10$ occur only in EXP(1), so including them can only lower the difference.
:::

::: {.solution for="prob-cs255hw-2-q6" status="draft"}
a. Secure. Given an attacker $A$ against $E_1$, define $B$ against $E$: it runs $A$, passes on $m_0,m_1$, and when the challenger returns $c=E(k,m_b)$ it gives $0\,\|\,c$ to $A$. This is exactly $E_1(k,m_b)$, so $B$ has the same advantage as $A$.

b. Not secure. Take $m_0=0^L$ (parity $0$) and $m_1=0^{L-1}1$ (parity $1$), both of length $L$. The last bit of $E_2(k,m_b)$ is $\mathrm{parity}(m_b)=b$, so the adversary reads $b$ off the ciphertext and has advantage $1$.

c. Secure. Given $A$ against $E_3$, define $B$: pass $m_0,m_1$ unchanged, and give $A$ the string $\mathrm{reverse}(c)$ when the challenger returns $c=E(k,m_b)$. This equals $E_3(k,m_b)$, so the advantage is the same.

d. Secure. Given $A$ against $E_4$, define $B$: when $A$ outputs $m_0,m_1$, submit $\mathrm{reverse}(m_0),\mathrm{reverse}(m_1)$, which have equal length $L$. The challenger returns $E(k,\mathrm{reverse}(m_b))=E_4(k,m_b)$, which $B$ passes to $A$. The advantage is the same.
:::
