<!-- Added 2026-12-09: examples after CLRS 3e (Section 31.9, Pollard's rho heuristic) in our own words; the sequence and gcds were checked by a script. -->

::: {#exm-pollard-rho-3149 .example name="Pollard's rho on 3149" level="medium"}

*Problem:* Factor $n=3149$ with @def-pollard-rho, starting at $x_1=2$ and using $x_i=(x_{i-1}^2-1)\bmod n$.

*Solution:*

1. *The sequence.* $x_1=2$, $x_2=3$, $x_3=8$, $x_4=63$, $x_5=819$, $x_6=23$, $x_7=528$, $x_8=1671$.

2. *The saved value $y$.* It starts at $x_1=2$, becomes $x_2=3$ when $i=2$ (then $k=4$), and becomes $x_4=63$ when $i=4$ (then $k=8$).

3. *The gcds.* For $i=2,\dots,7$ the gcd $\gcd(y-x_i,3149)$ is $1$: for example $i=5$ gives $\gcd(63-819,3149)=\gcd(756,3149)=1$. At $i=8$: $y-x_8=63-1671=-1608$, and $\gcd(1608,3149)=67$, a nontrivial divisor.

4. *Why it appeared there.* Modulo $67$ the sequence is $2,3,8,63,15,23,59,63$, so $x_8\equiv x_4\pmod{67}$ while $x_8\not\equiv x_4\pmod{47}$ (the residues are $26$ and $16$). Modulo $67$ the cycle has length $u=4$ and the tail length is $t=3$; the saved $y=x_4$ sits on the cycle and $x_8$ returns to it after one turn (@prp-pollard-rho-detection).

5. *Result.* $3149=67\cdot47$, with $3149/67=47$. Each of these is prime, so the factorisation is complete after $8$ steps, compared with $23$ odd trial divisors up to $47$.

:::
