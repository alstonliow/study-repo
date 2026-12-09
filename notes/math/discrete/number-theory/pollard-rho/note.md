---
title: "Pollard's Rho Factorisation"
sources: [clrs3e-31.9]
requires: [math/discrete/number-theory/gcd-and-euclidean-algorithm]
status: draft
---

<!-- Added 2026-12-09 from CLRS 3e, Section 31.9 (Integer factorization, Pollard's rho heuristic), in our own words; example in example.md (checked by computation). -->

Primality tests such as @def-miller-rabin say that $n$ is composite but not what its factors are, and factoring a large $n$ appears to be much harder than testing it. Pollard's rho finds a small prime factor $p$ of $n$ after about $\sqrt p$ steps, using only a constant amount of memory, whereas trial division needs about $p$ steps.

The method on $n=3149=47\cdot67$ is worked in @exm-pollard-rho-3149.

## The method

The idea is to walk along a pseudo-random sequence modulo $n$ and wait for a collision modulo an unknown factor $p$, which is far sooner than a collision modulo $n$.

::: {#def-pollard-rho .definition name="Pollard's rho"}

Let $n$ be composite. Pick $x_1\in\{0,\dots,n-1\}$ and put
$$x_i=(x_{i-1}^2-1)\bmod n.$$
Keep a saved value $y$, set to $x_1$ at the start, and replace $y$ by $x_k$ whenever the index reaches $k=2,4,8,\dots$ (the powers of $2$). After computing each $x_i$ ($i\ge2$) compute $d=\gcd(y-x_i,n)$. If $1<d<n$, output $d$.

:::

Only the latest $x_i$ and $y$ are stored. Any output $d$ is a genuine divisor, since it is a gcd with $n$ that is neither $1$ nor $n$. The procedure may output nothing, or only the useless value $n$, and nothing guarantees success; in that case one restarts with another start or another recurrence $x_i=x_{i-1}^2-c$ (avoiding $c=0$ and $c=2$).

## Why it works

Let $p$ be a nontrivial divisor of $n$ with $\gcd(p,n/p)=1$, for instance a prime factor.

::: {#prp-pollard-rho-mod-p .proposition name="The sequence modulo $p$"}

The residues $x_i'=x_i\bmod p$ satisfy the same recurrence $x_i'=(x_{i-1}'^2-1)\bmod p$.

:::

::: {.proof}

1. Since $p\mid n$, reduction modulo $n$ and then modulo $p$ is the same as reduction modulo $p$: $x_i\bmod p=((x_{i-1}^2-1)\bmod n)\bmod p=(x_{i-1}^2-1)\bmod p$.

2. Squaring and subtraction respect congruences (@thm-congarith), so $(x_{i-1}^2-1)\bmod p=((x_{i-1}\bmod p)^2-1)\bmod p$.

:::

The sequence $x_i'$ lives in a set of $p$ elements, so it becomes periodic: let $t$ be the length of its tail and $u>0$ the length of its cycle, so $x'_{t+i}=x'_{t+u+i}$ for all $i\ge0$. The shape of tail plus cycle gives the method its name.

::: {#prp-pollard-rho-detection .proposition name="When a factor appears"}

Once the saved index $k$ satisfies $k\ge t$ and the current index $i>k$ is such that $i-k$ is a multiple of $u$, then $p\mid x_i-y$ and hence $p\mid\gcd(y-x_i,n)$.

:::

::: {.proof}

1. For $k\ge t$ the saved $y=x_k$ is on the cycle modulo $p$, so $x'_{k+mu}=x'_k$ for all $m\ge0$.

2. Take $i=k+mu$. Then $x_i\equiv x_k=y\pmod p$, that is $p\mid x_i-y$. Also $p\mid n$, so $p\mid\gcd(y-x_i,n)$.

:::

Since $k$ doubles, it eventually exceeds both $t$ and $u$, and then $i$ runs through at least one full turn of the cycle with $y$ fixed, so such an $i$ occurs. The gcd then is a multiple of $p$ and equals $p$ unless the other factors collide at the same moment (@exm-pollard-rho-3149 shows the usual case).

## Running time (heuristic)

If the map $x\mapsto x^2-1$ behaves like a random function on $p$ points, the birthday estimate (@prp-birthday-attack) gives $t,u=\Theta(\sqrt p)$ in expectation. So a factor $p$ is expected after $\Theta(\sqrt p)$ steps. Every prime factor of a composite $n$ except possibly one is below $\sqrt n$, so about $n^{1/4}$ steps find enough factors for a full factorisation. With about $R$ operations trial division is sure to factor numbers up to $R^2$, while Pollard's rho factors numbers up to about $R^4$ (unless unlucky). The argument is not rigorous, because the map is not random, but it matches practice, and Pollard's rho is the usual way to find small prime factors of a big number.
