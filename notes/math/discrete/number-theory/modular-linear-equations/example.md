<!-- Added 2026-12-09: examples after CLRS 3e (Section 31.4, solving modular linear equations) in our own words; solutions checked by a script. -->

::: {#exm-modular-linear-equation-21x .example name="Solving $21x\equiv b\pmod{33}$" level="easy"}

*Problem:* Find all $x$ modulo $33$ with $21x\equiv12\pmod{33}$, and decide whether $21x\equiv13\pmod{33}$ is solvable.

*Solution:*

1. *Gcd and Bézout.* The Euclidean algorithm gives $33=1\cdot21+12$, $21=1\cdot12+9$, $12=1\cdot9+3$, $9=3\cdot3$, so $d=\gcd(21,33)=3$. Back-substitution gives $21\cdot(-3)+33\cdot2=3$, so $x'=-3$, $y'=2$.

2. *First equation.* $3\mid12$, so the equation is solvable (@thm-modular-linear-solvable) with $d=3$ solutions. The base solution is
   $$x_0=x'\cdot\frac{12}3\bmod33=(-3)(4)\bmod33=-12\bmod33=21.$$

3. *All solutions.* The spacing is $n/d=11$, so the solutions are $21,\ 21+11=32,\ 21+22=43\equiv10$, that is $\{10,21,32\}$ (@thm-modular-linear-solutions).

4. *Check.* $21\cdot10=210=6\cdot33+12$, $21\cdot21=441=13\cdot33+12$, $21\cdot32=672=20\cdot33+12$; and a direct search over $0,\dots,32$ finds no other solution.

5. *Second equation.* $3\nmid13$, so $21x\equiv13\pmod{33}$ has no solution. Indeed $21x-33k$ is always a multiple of $3$, and $13$ is not.

:::
