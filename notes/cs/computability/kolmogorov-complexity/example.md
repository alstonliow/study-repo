<!-- Added 2026-12-09 from Sipser 3e §6.4, in our own wording. -->

::: {#exm-complexity-of-zeros .example name="Complexity of a string of zeros" level="easy"}

*Problem:* Show that $K(0^n)\le \log_2 n+c$ for a constant $c$ and all $n\ge1$ (@def-kolmogorov-complexity), and compare with @thm-complexity-upper-bound.

*Solution:*

1. Let $M$ be the TM "on input a binary numeral $m$, output $0^m$". Put $c'=|\langle M\rangle|$.

2. The numeral of $n$ has $\lfloor\log_2 n\rfloor+1$ bits, so $\langle M\rangle\,\mathrm{bin}(n)$ is a description of $0^n$ of length $c'+\lfloor\log_2 n\rfloor+1$. With $c=c'+1$ this gives $K(0^n)\le\log_2 n+c$.

3. The generic bound would only give $n+c$. For $n=2^{20}$ the string of zeros needs about $20+c$ bits to describe, a vanishing fraction of its length; the same idea, with $M$ printing a repeated pattern, explains why a periodic string such as $(01)^{20}$ is highly compressible while a patternless string of the same length need not be.

:::

::: {#exm-counting-incompressible .example name="Counting incompressible strings" level="easy"}

*Problem:* At least how many binary strings of length $10$ are incompressible by $3$ (@def-incompressible)?

*Solution:*

1. By @cor-many-incompressible with $n=10$, $c=3$, at least $2^{10}-2^{10-3+1}+1$ strings are incompressible by $3$.

2. Directly: a $3$-compressible string has a description of length at most $7$, and there are $2^0+2^1+\dots+2^7=255$ binary strings of length at most $7$, so at most $255$ strings of length $10$ are $3$-compressible.

3. Hence at least $1024-255=769=2^{10}-2^{8}+1$ strings of length $10$ are incompressible by $3$, which is more than $75\%$ of them.

:::
