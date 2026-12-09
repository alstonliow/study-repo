<!-- Added 2026-12-09: examples after CLRS 3e (Section 31.2, EUCLID on small inputs) in our own words. -->

::: {#exm-euclid-30-21 .example name="The Euclidean Algorithm on 30 and 21" level="easy"}

*Problem:* Compute $\gcd(30,21)$ with the Euclidean Algorithm (@def-euclidean-algorithm-ea) and check the answer against the list of common divisors (@def-gcd-lcm).

*Solution:*

1. $30\bmod21=9$, because $30=1\cdot21+9$. So by @lem-euclid-step, $\gcd(30,21)=\gcd(21,9)$.

2. $21=2\cdot9+3$, so $\gcd(21,9)=\gcd(9,3)$.

3. $9=3\cdot3+0$, so $3\mid9$ and the algorithm stops with $\gcd(9,3)=3$.

4. Hence $\gcd(30,21)=3$, found in $3$ division steps.

5. Check with divisors. The divisors of $30$ are $1,2,3,5,6,10,15,30$ and those of $21$ are $1,3,7,21$. The common divisors are $1$ and $3$, and the largest is $3$.

:::

::: {#exm-euclid-99-78 .example name="Counting the steps for 99 and 78" level="medium"}

*Problem:* Run the Euclidean Algorithm on $(99,78)$, list each quotient and remainder, and compare the number of division steps with @prp-ea-steps.

*Solution:*

1. $99=1\cdot78+21$, so $\gcd(99,78)=\gcd(78,21)$.

2. $78=3\cdot21+15$, so $\gcd(78,21)=\gcd(21,15)$.

3. $21=1\cdot15+6$, so $\gcd(21,15)=\gcd(15,6)$.

4. $15=2\cdot6+3$, so $\gcd(15,6)=\gcd(6,3)$.

5. $6=2\cdot3+0$, so the algorithm stops and $\gcd(99,78)=3$.

6. The remainders $21,15,6,3,0$ are strictly decreasing, and there were $5$ division steps. The number $99$ has $7$ bits ($99<128$), so @prp-ea-steps allows at most $14$ steps; the actual number is much smaller.

7. The quotients $1,3,1,2,2$ are the numbers used in the extended algorithm, which recovers $3=99\cdot(-11)+78\cdot14$ from the same steps (@exm-eea-recursive-99-78).

:::
