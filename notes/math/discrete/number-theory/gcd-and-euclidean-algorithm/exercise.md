<!-- Migrated from 1058note exercises/chapters (CN end-of-chapter exercises). -->

::: {.problem #prob-number-theory-12 origin="external" source="fit1058-cn-7.19-q12"}
Use the Euclidean algorithm to find the gcd of the consecutive Fibonacci
numbers 34 and 55. What do you notice about the other numbers found at each
step?

Prove, by induction on $n$, that for all $n\ge3$ the Euclidean algorithm uses
$n-2$ subtractions to compute $\gcd(f_n,f_{n+1})$, and that every
intermediate number found is also a Fibonacci number.
:::

::: {.problem #prob-cs70hw-4-q1 origin="external" source="cs70hw-4-q1"}
**Fibonacci GCD.** The Fibonacci sequence is given by $F_n = F_{n-1} + F_{n-2}$, where $F_0 = 0$ and $F_1 = 1$. Prove that, for all $n \ge 0$, $\gcd(F_n, F_{n-1}) = 1$.
:::

::: {.problem #prob-mit6042f10-3-q2 origin="external" source="mit6042f10-3-q2"}
Prove the following statements, assuming all numbers are positive integers.

(a) If $a \mid b$, then $\forall c$, $a \mid bc$

(b) If $a \mid b$ and $a \mid c$, then $a \mid sb + tc$.

(c) $\forall c$, $a \mid b \iff ca \mid cb$

(d) $\gcd(ka, kb) = k \gcd(a, b)$
:::

::: {.problem #prob-mit6042f10-3-q5 origin="external" source="mit6042f10-3-q5"}
Here is a very, very fun game. We start with two distinct, positive integers written on a blackboard. Call them $x$ and $y$. You and I now take turns. (I'll let you decide who goes first.) On each player's turn, he or she must write a new positive integer on the board that is a common divisor of two numbers that are already there. If a player can not play, then he or she loses.

For example, suppose that 12 and 15 are on the board initially. Your first play can be 3 or 1. Then I play 3 or 1, whichever one you did not play. Then you can not play, so you lose.

(a) Show that every number on the board at the end of the game is either $x$, $y$, or a positive divisor of $\gcd(x, y)$.

(b) Show that every positive divisor of $\gcd(x, y)$ is on the board at the end of the game.

(c) Describe a strategy that lets you win this game every time.
:::

::: {.problem #prob-clrs3e-31-q1 origin="external" source="clrs3e-31-q1"}
**Binary gcd algorithm**

Most computers can perform the operations of subtraction, testing the parity (odd or even) of a binary integer, and halving more quickly than computing remainders. This problem investigates the binary gcd algorithm, which avoids the remainder computations used in Euclid's algorithm.

**a.** Prove that if $a$ and $b$ are both even, then $\gcd(a,b) = 2\cdot\gcd(a/2, b/2)$.

**b.** Prove that if $a$ is odd and $b$ is even, then $\gcd(a,b) = \gcd(a, b/2)$.

**c.** Prove that if $a$ and $b$ are both odd, then $\gcd(a,b) = \gcd((a-b)/2, b)$.

**d.** Design an efficient binary gcd algorithm for input integers $a$ and $b$, where $a \ge b$, that runs in $O(\lg a)$ time. Assume that each subtraction, parity test, and halving takes unit time.
:::

::: {.problem #prob-clrs3e-31-q2 origin="external" source="clrs3e-31-q2"}
**Analysis of bit operations in Euclid's algorithm**

**a.** Consider the ordinary "paper and pencil" algorithm for long division: dividing $a$ by $b$, which yields a quotient $q$ and remainder $r$. Show that this method requires $O((1 + \lg q)\lg b)$ bit operations.

**b.** Define $\mu(a,b) = (1 + \lg a)(1 + \lg b)$. Show that the number of bit operations performed by $\textsc{Euclid}$ in reducing the problem of computing $\gcd(a,b)$ to that of computing $\gcd(b, a \bmod b)$ is at most $c(\mu(a,b) - \mu(b, a \bmod b))$ for some sufficiently large constant $c > 0$.

**c.** Show that $\textsc{Euclid}(a,b)$ requires $O(\mu(a,b))$ bit operations in general and $O(\beta^2)$ bit operations when applied to two $\beta$-bit inputs.
:::
