---
title: "Modular Linear Equations"
sources: [clrs3e-31.4]
requires: [math/discrete/number-theory/extended-euclidean-algorithm]
status: draft
---

<!-- Added 2026-12-09 from CLRS 3e, Section 31.4 (Solving modular linear equations), in our own words; the proofs avoid the subgroup language of the book and use Bézout directly; example in example.md (checked by computation). -->

The equation $ax\equiv b\pmod n$ with $a,n>0$ may have no solution, one, or several modulo $n$; the question arises for instance when choosing keys in RSA. One run of the extended Euclidean algorithm (@def-extended-euclidean-algorithm-eea) decides solvability and produces all solutions.

Two equations, one solvable with several solutions and one unsolvable, are worked in @exm-modular-linear-equation-21x.

::: {#thm-modular-linear-solvable .theorem name="When $ax\equiv b$ is solvable"}

Let $d=\gcd(a,n)$. The equation $ax\equiv b\pmod n$ has a solution if and only if $d\mid b$.

:::

::: {.proof}

1. If $x$ is a solution then $ax-b=nk$ for some integer $k$, so $b=ax-nk$. Since $d\mid a$ and $d\mid n$, $d\mid b$ (@prp-divlinear).

2. Conversely let $d\mid b$. By @thm-bezout choose $x',y'$ with $ax'+ny'=d$, and put $b=db'$. Then $a(x'b')+n(y'b')=b$, so $a(x'b')\equiv b\pmod n$.

:::

The second step already gives a solution; its exact form is the next theorem.

::: {#thm-modular-linear-solutions .theorem name="All solutions"}

Let $d=\gcd(a,n)$ with $d\mid b$, and let $ax'+ny'=d$. Then
$$x_0=x'\cdot\frac bd\bmod n$$
is a solution of $ax\equiv b\pmod n$, and the solutions modulo $n$ are exactly the $d$ values
$$x_i=x_0+i\,\frac nd\pmod n,\qquad i=0,1,\dots,d-1.$$
If $d=1$ the solution is unique modulo $n$.

:::

::: {.proof}

1. *$x_0$ is a solution.* Since $ax'\equiv d\pmod n$,
$$ax_0\equiv ax'\cdot\frac bd\equiv d\cdot\frac bd=b\pmod n.$$

2. *Each $x_i$ is a solution.* Since $d\mid a$, the number $a\cdot\frac nd=\frac ad\,n$ is a multiple of $n$, so
$$ax_i=ax_0+i\cdot\frac ad\,n\equiv ax_0\equiv b\pmod n.$$

3. *They are distinct modulo $n$.* The offsets $i\frac nd$ with $0\le i\le d-1$ lie in $[0,n)$ and differ pairwise, because $\frac nd>0$.

4. *There are no others.* Let $x$ be any solution. Then $a(x-x_0)\equiv0\pmod n$, that is $n\mid a(x-x_0)$. Dividing by $d$ gives $\frac nd\mid\frac ad(x-x_0)$, and $\gcd\bigl(\frac nd,\frac ad\bigr)=1$, so $\frac nd\mid x-x_0$ by the coprime divisor rule (@prp-coprimedivides). Hence $x\equiv x_0+i\frac nd\pmod n$ for some $i$, and reducing $i$ modulo $d$ shows it is one of $x_0,\dots,x_{d-1}$.

:::

The solutions are thus a single residue class modulo $n/d$. Two special cases are used constantly.

::: {#cor-modular-inverse-ext .corollary name="Unique solution and inverse"}

If $\gcd(a,n)=1$, then $ax\equiv b\pmod n$ has exactly one solution modulo $n$, namely $x\equiv x'b$ where $ax'+ny'=1$. In particular $ax\equiv1\pmod n$ has a solution if and only if $\gcd(a,n)=1$, and then $x'$ is the inverse $a^{-1}\bmod n$ (@thm-inverse).

:::

::: {#def-modular-linear-equation-solver .definition name="Solver for $ax\equiv b\pmod n$"}

1. Run the extended Euclidean algorithm on $(a,n)$ to get $d=\gcd(a,n)$ and $x',y'$ with $ax'+ny'=d$.
2. If $d\nmid b$, report that there is no solution.
3. Otherwise set $x_0=x'(b/d)\bmod n$ and report $x_0+i\,(n/d)\bmod n$ for $i=0,\dots,d-1$.

:::

The cost is $O(\log n)$ arithmetic operations for the Euclidean algorithm plus $O(d)$ to list the solutions, so $O(\log n+d)$ in total.

## Two unknowns

<!-- Added 2026-12-24 in our own words. TODO: add a source if one is integrated later. -->

The same facts solve one equation in two unknown integers, with coefficients of any sign.

::: {#prp-linear-equation-two-unknowns .proposition name="The equation $ax+by=c$"}

Let $a,b,c$ be integers, $a$ and $b$ not both $0$, and $d=\gcd(|a|,|b|)$. The equation $ax+by=c$ has integer solutions if and only if $d\mid c$. If $ax'+by'=d$ and $(x_0,y_0)=(x'\frac cd,\,y'\frac cd)$, then the solutions are exactly
$$\Bigl(x_0+t\,\frac bd,\ y_0-t\,\frac ad\Bigr),\qquad t\in\mathbb Z.$$

:::

::: {.proof}

1. $d$ divides $ax+by$ for all integers $x,y$, so a solution needs $d\mid c$. If $d\mid c$, multiplying $ax'+by'=d$ by $\frac cd$ shows that $(x_0,y_0)$ is a solution. Adding $t\frac bd$ and $-t\frac ad$ changes $ax+by$ by $t\frac{ab}d-t\frac{ab}d=0$.

2. Let $(x,y)$ be any solution and, say, $b\ne0$ (otherwise exchange the unknowns). Subtracting the two equations and dividing by $d$ gives
$$\frac ad(x-x_0)=-\frac bd(y-y_0).$$
Since $\frac ad$ and $\frac bd$ are coprime, $\frac bd$ divides $x-x_0$ (@prp-coprimedivides). With $x-x_0=t\frac bd$ the equation gives $y-y_0=-t\frac ad$.

:::

To find $x',y'$, run the extended Euclidean algorithm on $|a|$ and $|b|$, and change the sign of $x'$ if $a<0$ and of $y'$ if $b<0$. If $b=0$, then $d=|a|$, with $y'=0$ and $x'=1$ or $-1$.
