<!-- Added 2026-12-09: examples after CLRS 3e (Section 31.8, Miller-Rabin) in our own words; every sequence below was checked by a script. -->

::: {#exm-miller-rabin-561-221 .example name="Witnesses and nonwitnesses for 561 and 221" level="medium"}

*Problem:* Decide which of $a=2$ and $a=50$ are witnesses for the Carmichael number $n=561$, and which of $a=2$ and $a=174$ are witnesses for $n=221$.

*Solution:*

1. *Setup for $561$.* $n-1=560=2^4\cdot35$, so $t=4$, $u=35$. The Fermat test is useless here since $a^{560}\equiv1$ for every $a$ coprime to $561=3\cdot11\cdot17$.

2. *$a=2$.* $x_0=2^{35}\bmod561=263$, then squaring: $x_1=166$, $x_2=67$, $x_3=1$, $x_4=1$. Here $x_3=1$ while $x_2=67\notin\{1,560\}$, so $67$ is a nontrivial square root of $1$ and $2$ is a witness (@thm-witness-sound). Check: $67^2=4489=8\cdot561+1$.

3. *A factor from the root.* $\gcd(67-1,561)=33$ and $\gcd(67+1,561)=17$ are proper divisors of $561$, since $561\mid(67-1)(67+1)$ but divides neither factor.

4. *$a=50$.* $x_0=50^{35}\bmod561=560\equiv-1$, and then $x_1=\dots=x_4=1$. The last term different from $1$ is $n-1$, so $50$ is a nonwitness (it fools this round). A direct count shows $550$ of the $560$ bases are witnesses, well above the guaranteed $(n-1)/2=280$ (@thm-witness-density).

5. *Setup for $221=13\cdot17$.* $220=2^2\cdot55$, $t=2$, $u=55$.

6. *$a=2$.* $x_0=128$, $x_1=30$, $x_2=16\ne1$. So $2^{220}\not\equiv1$ and $2$ is a witness by Fermat's test alone.

7. *$a=174$.* $x_0=47$, $x_1=220\equiv-1$, $x_2=1$. The last term $\ne1$ is $n-1$, so $174$ is a nonwitness; one round with this base would answer PRIME. Altogether $6$ of the $220$ bases are nonwitnesses for $221$, so a round errs with probability $6/220$, far below $1/2$.

:::
