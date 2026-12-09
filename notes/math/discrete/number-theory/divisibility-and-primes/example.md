<!-- Added 2026-12-09: examples after CLRS 3e (Section 31.1, factors and unique factorisation) in our own words. -->

::: {#exm-factor-6000 .example name="Factoring 6000 and counting its divisors" level="easy"}

*Problem:* Write $6000$ as a product of primes (@thm-primefactexists) and use the factorisation to count its positive divisors (@def-divisibility).

*Solution:*

1. Divide out the smallest prime factor repeatedly. $6000=2\cdot3000$, $3000=2\cdot1500$, $1500=2\cdot750$, $750=2\cdot375$. Now $375$ is odd.

2. $3\mid375$ (the digit sum $3+7+5=15$ is a multiple of $3$), and $375=3\cdot125$. Then $125=5\cdot25=5\cdot5\cdot5$.

3. So $6000=2^4\cdot3\cdot5^3$.

4. A positive divisor of $6000$ has the form $2^a3^b5^c$ with $0\le a\le4$, $0\le b\le1$, $0\le c\le3$: by unique factorisation, the exponent of each prime in a divisor cannot exceed its exponent in $6000$, and no other prime can occur.

5. The choices are independent, so the number of divisors is $5\cdot2\cdot4=40$.

6. The same reasoning for $30=2\cdot3\cdot5$ gives $2\cdot2\cdot2=8$ divisors: $1,2,3,5,6,10,15,30$, the products of subsets of $\{2,3,5\}$.

:::

::: {#exm-trial-division-561 .example name="Trial division on 561" level="medium"}

*Problem:* Factor $561$ with the bound of @prp-sqrtbound.

*Solution:*

1. $\sqrt{561}\approx23.7$, so if $561$ is composite it has a prime divisor $p\le23$.

2. Try the primes in order. $2\nmid561$ because it is odd. $3\mid561$ because the digit sum $5+6+1=12$ is a multiple of $3$. Indeed $561=3\cdot187$.

3. Factor $187$ the same way. $\sqrt{187}\approx13.7$, so only primes up to $13$ matter. $2$ and $3$ do not divide it ($1+8+7=16$), $5$ does not (last digit $7$), $7$ does not ($7\cdot26=182$, remainder $5$), and $11\mid187$ since $187=11\cdot17$.

4. The number $17$ is prime: $\sqrt{17}\approx4.1$, and neither $2$ nor $3$ divides it.

5. So $561=3\cdot11\cdot17$, a product of three distinct primes. The search made $9$ trial divisions in all, because the bound stopped it at $\sqrt n$ at each stage.

:::
