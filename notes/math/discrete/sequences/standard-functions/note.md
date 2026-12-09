---
title: "Standard Functions in Algorithm Analysis"
sources: [clrs3e-3.2]
requires: [math/discrete/sequences/big-o]
status: draft
---

<!-- Added 2026-12-09 after CLRS 3e, Section 3.2, in our own words; proofs written out in steps. -->

Asymptotic bounds (@sec-math-discrete-sequences-big-o) are only useful if we can compare the functions that appear in them. The functions that turn up in running times fall into a few families (logarithms, powers, exponentials, factorials), and the families are ordered by growth rate.

Write $\lg n=\log_2 n$, $\ln n=\log_e n$ and $\lg^k n=(\lg n)^k$. A logarithm applies only to the next term, so $\lg n+k$ means $(\lg n)+k$.

## Logarithms

::: {#prp-log-identities .proposition name="Logarithm identities"}

For $a,b,c>0$ with $b,c\ne1$,
$$\log_b a=\frac{\log_c a}{\log_c b},\qquad a^{\log_b c}=c^{\log_b a}.$$

:::

::: {.proof}

1. Put $x=\log_b a$, so $a=b^x$. Taking $\log_c$ gives $\log_c a=x\log_c b$, and dividing by $\log_c b\ne0$ gives the first identity.

2. Write $a=b^{\log_b a}$ and $c=b^{\log_b c}$. Then $a^{\log_b c}=b^{(\log_b a)(\log_b c)}=c^{\log_b a}$, since the exponent is symmetric in $a$ and $c$.

:::

By the first identity, changing the base of a logarithm multiplies it by a constant, so inside $O$, $\Omega$, $\Theta$ the base does not matter and we write $\lg n$. The second identity lets us rewrite $n^{\log_2 3}$ as $3^{\lg n}$, which is how exponents of the master theorem (@thm-master-theorem) are usually evaluated.

## Powers, polylogarithms, exponentials

A function is *polynomially bounded* if it is $O(n^k)$ for some constant $k$, and *polylogarithmically bounded* if it is $O(\lg^k n)$ for some constant $k$.

::: {#thm-growth-hierarchy .theorem name="Growth hierarchy"}

For all real constants $a>1$, $b$ and $\varepsilon>0$,
$$\lim_{n\to\infty}\frac{n^b}{a^n}=0,\qquad \lim_{n\to\infty}\frac{\lg^b n}{n^\varepsilon}=0.$$
So every exponential with base above $1$ eventually exceeds every power, and every positive power exceeds every power of the logarithm: $n^b=o(a^n)$ and $\lg^b n=o(n^\varepsilon)$.

:::

::: {.proof}

1. Let $t_n=n^b/a^n$. Then $t_{n+1}/t_n=\bigl(\frac{n+1}{n}\bigr)^b\frac1a\to\frac1a<1$.

2. Choose $r$ with $\frac1a<r<1$. For some $N$ and all $n\ge N$ we have $t_{n+1}\le r\,t_n$, hence $t_n\le t_N\,r^{\,n-N}$, which tends to $0$. This is the first limit.

3. For the second, substitute $n=2^m$, so $m=\lg n\to\infty$. Then $\lg^b n/n^\varepsilon=m^b/(2^\varepsilon)^m$, which tends to $0$ by step 2 with $a=2^\varepsilon>1$.

:::

The hierarchy, read from slowest to fastest, is
$$1\ \prec\ \lg\lg n\ \prec\ \lg^k n\ \prec\ n^\varepsilon\ \prec\ n^k\ \prec\ a^n\ \prec\ n!\ \prec\ n^n,$$
where $f\prec g$ means $f=o(g)$ ($a>1$, $k>0$ constant, $0<\varepsilon<k$). The last two steps are shown below.

## Iterated functions

For a function $f$ and $i\ge0$, the iterate $f^{(i)}(n)$ is $n$ for $i=0$ and $f\bigl(f^{(i-1)}(n)\bigr)$ for $i>0$. For $f(n)=2n$ this gives $f^{(i)}(n)=2^in$. Do not confuse $\lg^{(i)}n$ (apply $\lg$ $i$ times) with $\lg^in$ (the $i$th power of $\lg n$).

::: {#def-iterated-logarithm .definition name="Iterated logarithm"}

$$\lg^* n=\min\{\,i\ge0 : \lg^{(i)}n\le1\,\}.$$

:::

This grows extremely slowly: $\lg^*2=1$, $\lg^*4=2$, $\lg^*16=3$, $\lg^*65536=4$, $\lg^*2^{65536}=5$. Since the number of atoms in the observable universe is only about $10^{80}<2^{65536}$, in practice $\lg^*n\le5$. Examples of its use are in the analysis of disjoint-set forests.

## Factorials

::: {#prp-factorial-growth .proposition name="Growth of the factorial"}

$n!=o(n^n)$, $n!=\omega(2^n)$ and $\lg(n!)=\Theta(n\lg n)$.

:::

::: {.proof}

1. Each of the $n$ factors of $n!=1\cdot2\cdots n$ is at most $n$, so $n!\le n^n$. In fact $n!/n^n=\frac1n\cdot\prod_{k=2}^n\frac kn\le\frac1n\to0$, so $n!=o(n^n)$.

2. By @prp-factorial-bounds, $n!\ge e\,(n/e)^n$. Then $n!/2^n\ge e\,(n/2e)^n\to\infty$, so $n!=\omega(2^n)$.

3. Upper bound: $\lg(n!)\le\lg(n^n)=n\lg n$.

4. Lower bound: by step 2, $\lg(n!)\ge n\lg n-n\lg e+\lg e\ge n\lg n-n\lg e$. For $n\ge8$ we have $\lg n\ge2\lg e$ (as $8>e^2$), so $n\lg e\le\frac12n\lg n$ and $\lg(n!)\ge\frac12n\lg n$. Together with step 3, $\lg(n!)=\Theta(n\lg n)$.

:::

## Floors and ceilings

For integers $a,b>0$ and real $x$, nested ceilings collapse. This is what allows the sloppiness of ignoring rounding in recurrences (@sec-math-discrete-sequences-substitution-method).

::: {#prp-nested-ceilings .proposition name="Nested ceilings"}

$$\Bigl\lceil\frac{\lceil x/a\rceil}{b}\Bigr\rceil=\Bigl\lceil\frac{x}{ab}\Bigr\rceil,\qquad \Bigl\lfloor\frac{\lfloor x/a\rfloor}{b}\Bigr\rfloor=\Bigl\lfloor\frac{x}{ab}\Bigr\rfloor.$$

:::

::: {.proof}

1. Let $k$ be an integer. By @def-floor-and-ceiling, $k\ge\lceil y\rceil$ holds exactly when $k\ge y$.

2. So $k\ge\bigl\lceil\lceil x/a\rceil/b\bigr\rceil\iff bk\ge\lceil x/a\rceil\iff bk\ge x/a$, where the middle step uses that $bk$ is an integer. Then $bk\ge x/a\iff k\ge x/(ab)\iff k\ge\lceil x/(ab)\rceil$.

3. The two ceilings are the least integers satisfying equivalent conditions, so they are equal. The floor identity follows in the same way, with $\le$ in place of $\ge$.

:::

Some further facts are in other notes: the Fibonacci numbers satisfy $F_i=\phi^i/\sqrt5$ rounded to the nearest integer (@thm-binet), and the sums $H_n$ are in @def-harmonic-numbers.

The comparisons above are worked numerically in @exm-exponential-overtakes-polynomial.
