---
title: "Kolmogorov Complexity"
sources: [sipser3e-6]
requires: [cs/computability/undecidability]
status: draft
---

<!-- Added 2026-12-09 from Sipser 3e §6.4, in our own wording; proofs written out in steps. -->

There is no single definition of "information", but computability gives a useful one: the amount of information in an object is the size of its shortest precise description. A string that is a repetition of a short pattern has a short description; a string with no pattern has none shorter than itself.

## Minimal descriptions

We work with binary strings and binary descriptions. A description of $x$ is a pair of a TM $M$ and an input $w$ such that $M$ halts on $w$ with $x$ on its tape. Writing $w$ as an input, rather than building it into $M$'s transitions, keeps the description of a long table short. We encode the pair as $\langle M,w\rangle=\langle M\rangle w$, where $\langle M\rangle$ is self-delimiting: double every bit ($0\mapsto00$, $1\mapsto11$) and end with $01$. Then the boundary between $\langle M\rangle$ and $w$ can always be found.

::: {#def-kolmogorov-complexity .definition name="Descriptive complexity"}

The *minimal description* $d(x)$ of a binary string $x$ is the shortest string $\langle M,w\rangle$ such that $M$ halts on $w$ with $x$ on its tape; among several shortest ones take the first in lexicographic order. The *descriptive* (*Kolmogorov*) *complexity* of $x$ is

$$
K(x)=|d(x)| .
$$

:::

::: {#thm-complexity-upper-bound .theorem name="Complexity is at most length plus a constant"}

$$
\exists c\ \forall x\quad K(x)\le |x|+c .
$$

:::

::: {.proof}

1. Let $I$ be a TM that halts at once, so its output is its input. Put $c=|\langle I\rangle|$.

2. $\langle I\rangle x$ is a description of $x$ of length $|x|+c$, so the minimal description is no longer.

:::

::: {#thm-complexity-doubling .theorem name="Repeating a string adds a constant"}

$$
\exists c\ \forall x\quad K(xx)\le K(x)+c .
$$

:::

::: {.proof}

1. Let $D$ be the TM that, on input $\langle N,w\rangle$ with $N$ a TM, runs $N$ on $w$ until it halts with output $s$, and then outputs $ss$. Put $c=|\langle D\rangle|$.

2. The string $\langle D\rangle\, d(x)$ is a description of $xx$, since $d(x)$ is a pair $\langle N,w\rangle$ on which $N$ outputs $x$.

3. Its length is $c+|d(x)|=c+K(x)$, so $K(xx)\le K(x)+c$.

:::

::: {#thm-complexity-concatenation .theorem name="Complexity of a concatenation"}

$$
\exists c\ \forall x,y\quad K(xy)\le 2K(x)+K(y)+c .
$$

:::

::: {.proof}

1. Let $C$ be the TM that, on input $w$, reads the leading self-delimiting part (every bit doubled, ended by $01$) as a string $u$, takes the rest as $v$, runs the pairs $u$ and $v$ to obtain strings $s,t$, and outputs $st$. Put $c=|\langle C\rangle|$.

2. Feed $C$ the string consisting of $d(x)$ with every bit doubled, then $01$, then $d(y)$. It outputs $xy$.

3. This is a description of $xy$ of length $c+2K(x)+2+K(y)$; absorbing the $2$ into $c$ gives the claim.

:::

Writing the length of $d(x)$ in binary, doubled, instead of doubling $d(x)$ itself gives the bound $K(x)+K(y)+2\log_2K(x)+c$. The bound $K(x)+K(y)+c$ cannot be reached in general. Examples are in @exm-complexity-of-zeros.

## Independence of the description language

::: {#thm-complexity-optimal .theorem name="Optimality of the definition"}

Let $p:\Sigma^*\to\Sigma^*$ be any computable function, regarded as a description language: $K_p(x)=|d_p(x)|$ where $d_p(x)$ is the first shortest $s$ with $p(s)=x$. Then there is a constant $c$, depending only on $p$, with

$$
\forall x\quad K(x)\le K_p(x)+c .
$$

:::

::: {.proof}

1. Let $M$ be the TM "on input $w$, output $p(w)$"; it halts on every $w$ since $p$ is computable. Put $c=|\langle M\rangle|$.

2. Then $\langle M\rangle\, d_p(x)$ is a description of $x$ of length $c+K_p(x)$.

:::

So, up to an additive constant, no algorithmic description language (a programming language, say) is shorter than ours.

## Incompressible strings

::: {#def-incompressible .definition name="Incompressible string"}

A string $x$ is *$c$-compressible* if $K(x)\le|x|-c$. Otherwise it is *incompressible by $c$*, and *incompressible* if it is incompressible by $1$, that is, $K(x)\ge|x|$.

:::

::: {#thm-incompressible-exist .theorem name="Incompressible strings exist"}

For every $n$ there is an incompressible string of length $n$.

:::

::: {.proof}

1. There are $2^n$ binary strings of length $n$.

2. A description shorter than $n$ is a binary string of length $0,1,\dots,n-1$, so there are at most
$$
\sum_{i=0}^{n-1}2^i=2^n-1<2^n
$$
of them.

3. Each description describes at most one string (the output of $M$ on $w$). So some string of length $n$ has no description shorter than $n$.

:::

::: {#cor-many-incompressible .corollary name="Most strings are nearly incompressible"}

At least $2^n-2^{n-c+1}+1$ strings of length $n$ are incompressible by $c$.

:::

::: {.proof}

1. A $c$-compressible string of length $n$ has a description of length at most $n-c$, and there are at most $2^{n-c+1}-1$ such descriptions, as in the previous proof.

2. So at most $2^{n-c+1}-1$ strings of length $n$ are $c$-compressible, and the other $2^n-(2^{n-c+1}-1)$ are incompressible by $c$.

:::

For instance, at least half of all strings of each length are incompressible by $2$. A numerical case is in @exm-counting-incompressible.

## Randomness and non-computability

A *property* is a function $f$ from strings to $\{\text{true},\text{false}\}$; we say $f$ holds for *almost all* strings when, among the strings of length $n$, the share with $f=\text{false}$ goes to $0$ as $n\to\infty$. A random long string is very likely to have such a property, and so is every long incompressible string.

::: {#thm-incompressible-almost-all .theorem name="Incompressible strings have the almost-all properties"}

If a computable property $f$ holds for almost all strings, then for each $b>0$ only finitely many strings incompressible by $b$ fail $f$.

:::

::: {.proof}

1. Let $M$ be the TM "on input a binary integer $i$, find the $i$-th string $s$ with $f(s)=\text{false}$ in the standard order (by length, then lexicographically), and output $s$." This uses that $f$ is computable. Let $c=|\langle M\rangle|$.

2. If $f(x)=\text{false}$ and $x$ is the $i_x$-th such string, then $\langle M\rangle\,\mathrm{bin}(i_x)$ is a description of $x$, of length $c+|i_x|$ where $|i_x|$ is the length of the binary numeral. So we must show that $i_x$ is small.

3. Fix $b$. Because $f$ holds for almost all strings, for all large $n$ at most a fraction $2^{-(b+c+1)}$ of the $2^{n+1}-1$ strings of length at most $n$ have $f=\text{false}$.

4. Let $|x|=n$ with $n$ large and $f(x)=\text{false}$. Then $x$ is among those strings, so
$$
i_x\le \frac{2^{n+1}-1}{2^{b+c+1}}\le 2^{n-b-c}, \qquad\text{hence}\qquad |i_x|\le n-b-c .
$$

5. Therefore $K(x)\le c+|i_x|\le n-b$, so $x$ is $b$-compressible. Every sufficiently long string with $f=\text{false}$ is $b$-compressible, so only finitely many such strings are incompressible by $b$.

:::

Applied to the properties "about as many $0$s as $1$s" and "no run of $0$s much longer than $\log_2n$", this explains why incompressible strings look like coin tosses.

::: {#thm-complexity-uncomputable .theorem name="$K$ is not computable"}

There is no TM that computes $x\mapsto K(x)$.

:::

::: {.proof}

1. Suppose a TM $Q$ computes $K$. For every $n$ some string $s$ has $K(s)\ge n$, because there are fewer than $2^n$ descriptions shorter than $n$ but infinitely many strings.

2. Let $M$ be the TM "on input a binary integer $n$: go through all strings $s$ in the standard order, compute $K(s)$ with $Q$, and output the first $s$ with $K(s)\ge n$." It halts by step 1. Put $c=|\langle M\rangle|$.

3. Let $s_n$ be its output on $n$. Then $\langle M\rangle\,\mathrm{bin}(n)$ is a description of $s_n$, so
$$
n\le K(s_n)\le c+\lfloor\log_2 n\rfloor+1 .
$$

4. The right side grows like $\log_2n$, so this fails for large $n$, a contradiction.

:::

Consequently we can neither recognize incompressible strings nor list them. What we can show is that minimal descriptions are themselves almost incompressible.

::: {#thm-minimal-description-incompressible .theorem name="Minimal descriptions are incompressible"}

There is a constant $b$ such that $d(x)$ is incompressible by $b$ for every string $x$.

:::

::: {.proof}

1. Let $M$ be the TM "on input $\langle R,y\rangle$: run $R$ on $y$; if the output is not a pair $\langle S,z\rangle$, reject; otherwise run $S$ on $z$ and output the result." Put $b=|\langle M\rangle|+1$.

2. Suppose $d(x)$ is $b$-compressible for some $x$, that is, $|d(d(x))|\le|d(x)|-b$.

3. Then $\langle M\rangle\,d(d(x))$ is a description of $x$: $M$ first recovers $d(x)=\langle S,z\rangle$ and then outputs what $S$ outputs on $z$, which is $x$.

4. Its length is at most
$$
|\langle M\rangle|+|d(d(x))|\le (b-1)+(|d(x)|-b)=|d(x)|-1 ,
$$
shorter than $d(x)$, contradicting minimality.

:::
