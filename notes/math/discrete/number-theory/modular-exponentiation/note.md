---
title: "Modular Exponentiation"
sources: [fit1058-cn-7.13, fit1058-cn-7.14, cs70-7, clrs3e-31]
requires: [math/discrete/number-theory/euler-totient]
status: draft
---

<!-- Migrated from 1058note notes/chapters/07-number-theory.tex: Fast exponentiation; Modular exponentiation. -->

How is $a^m$ computed when $m$ has many digits? Multiplying $m$ times is hopeless, but squaring doubles the exponent in one step.

## Fast exponentiation

::: {#def-binary-square-and-multiply-exponentiation .definition name="Binary (square-and-multiply) exponentiation"}

Write $m=\sum_{i}b_i2^i$ in binary. Then $a^m=\prod_{i \,:\, b_i=1}a^{2^i}$, where the powers $a^{2^i}$ are obtained by repeated squaring: $a^{2^{i+1}}=\bigl(a^{2^i}\bigr)^2$.

:::

::: {#prp-fastexpcost .proposition name="Cost"}

For $m\ge1$, binary exponentiation computes $a^m$ using at most $2\lfloor\log_2 m\rfloor$ multiplications.

:::

::: {.proof}

Producing $a^2,a^4,\dots,a^{2^{\lfloor\log_2m\rfloor}}$ takes $\lfloor\log_2m\rfloor$ squarings. The binary expansion of $m$ has $\lfloor\log_2m\rfloor+1$ digits, so at most that many ones, and combining the corresponding powers takes at most $\lfloor\log_2m\rfloor$ further multiplications.

:::

::: {#exm-square-and-multiply .example name="Square-and-multiply"}

Compute $3^{36}$. Since $36=100100_2=2^5+2^2$, we have $3^{36}=3^{32}\cdot3^4$. Squaring repeatedly gives $3^2=9$, $3^4=81$, $3^8=6561$, $3^{16}=43046721$, $3^{32}=1853020188851841$, and one final multiplication by $3^4=81$ gives $3^{36}$. That is six multiplications, versus $35$ for the naive method.

:::

```{=latex}
\begin{algorithm}
\caption{Power modulo $n$}
\begin{algorithmic}
\INPUT An integer $a$, an exponent $m\ge0$, a modulus $n\ge1$
\OUTPUT $a^m\bmod n$
\STATE $r\gets1\bmod n$; $b\gets a\bmod n$; $e\gets m$
\WHILE{$e>0$}
    \IF{$e$ is odd}
        \STATE $r\gets r\cdot b\bmod n$
    \ENDIF
    \STATE $b\gets b\cdot b\bmod n$; $e\gets\lfloor e/2\rfloor$
\ENDWHILE
\RETURN $r$
\end{algorithmic}
\end{algorithm}
```

It is right because $r\,b^e\equiv a^m\pmod n$ holds before and after every round. At the start $r=1$ and $e=m$. In a round, $b^e=b\cdot(b^2)^{(e-1)/2}$ if $e$ is odd, and $b^e=(b^2)^{e/2}$ if $e$ is even. At the end $e=0$, so $r\equiv a^m$. In C++ the products need `long long`: for $n$ near $10^9$ they reach $10^{18}$.

A modular run reading the exponent bits from the top, with a Carmichael number as modulus, is worked in @exm-modexp-7-560-561.

::: {#fig-modular-exponentiation-1}

```{=latex}
\begin{tikzpicture}
  \foreach \i/\b in {0/0, 1/0, 2/1, 3/0, 4/0, 5/1} {
    \pgfmathtruncatemacro{\e}{2^\i}
    \ifnum\b=1
      \node[hl box] (p\i) at (\i*2.4,0) {$3^{\e}$};
    \else
      \node[box] (p\i) at (\i*2.4,0) {$3^{\e}$};
    \fi
    \node[lbl, text=muted] at (\i*2.4,0.85) {$b_{\i}=\b$};
  }
  \foreach \i/\j in {0/1, 1/2, 2/3, 3/4, 4/5} \draw[map] (p\i) -- node[lab, below=3pt, tick, text=muted] {square} (p\j);
  \draw[accent, emph] (p2.south) -- ++(0,-0.75) -| node[lab, near start, below, text=accent] {multiply: $3^{36}=3^{32}\cdot3^{4}$} (p5.south);
\end{tikzpicture}
```

Square-and-multiply for $3^{36}$, where $36=100100_2$: square repeatedly, then multiply together the powers whose bit $b_i$ is $1$

:::

## Modular exponentiation

Modular exponentiation is exponentiation in $\mathbb{Z}_n$. Two separate savings apply. Each intermediate product is reduced modulo $n$ (@thm-congarith). And when $\gcd(a,n)=1$, the *exponent* may be reduced modulo $\varphi(n)$ (@cor-expred below), where $\varphi(n)$ is the number of integers in $\{1,\dots,n\}$ that are coprime to $n$ (@def-totient).

::: {#thm-euler .theorem name="Euler"}

If $\gcd(x,n)=1$, then $x^{\varphi(n)}\equiv1\pmod n$.

:::

::: {.proof}

Let $\mathbb{Z}_n^*=\{y_1,\dots,y_{\varphi(n)}\}$ and consider $xy_1,\dots,xy_{\varphi(n)}$. These lie in $\mathbb{Z}_n^*$ by @lem-coprimeprod. They are also distinct mod $n$: if $xy_i\equiv xy_j$, multiplying by $x^{-1}$ (which exists by @thm-inverse) gives $y_i=y_j$. So multiplying by $x$ just permutes $\mathbb{Z}_n^*$, and the two lists have the same product:
$$y_1y_2\cdots y_{\varphi(n)} \equiv (xy_1)(xy_2)\cdots(xy_{\varphi(n)}) = x^{\varphi(n)}\,y_1y_2\cdots y_{\varphi(n)} \pmod n.$$
The product $y_1\cdots y_{\varphi(n)}$ lies in $\mathbb{Z}_n^*$, so it has an inverse; multiplying both sides by it gives $x^{\varphi(n)}\equiv1\pmod n$.

:::

::: {#cor-flt .corollary name="Fermat's Little Theorem"}

If $p$ is prime and $p\nmid x$, then $x^{p-1}\equiv1\pmod p$.

:::

::: {.proof}

Take $n=p$ in @thm-euler, and use $\varphi(p)=p-1$ (@prp-totientpp).

:::

::: {.proof name="Second proof, by rearranging residues"}

1. Since $p\nmid x$, multiplication by $x$ modulo $p$ is injective on $\{1,\dots,p-1\}$: if $ax\equiv bx$, multiply by $x^{-1}$ (@thm-inverse). None of the products is $0$, so $x,2x,\dots,(p-1)x$ are the numbers $1,\dots,p-1$ in some order, modulo $p$.

2. Multiplying all of them in both forms, $x^{p-1}(p-1)!\equiv(p-1)!\pmod p$.

3. $(p-1)!$ is a product of numbers coprime to $p$, so it has an inverse modulo $p$. Multiplying by it gives $x^{p-1}\equiv1$.

:::

This gives inverses modulo a prime without the Euclidean algorithm: $x\cdot x^{p-2}\equiv1$, so $x^{-1}\equiv x^{p-2}\pmod p$ for $p\nmid x$.

::: {#cor-expred .corollary name="Exponent reduction"}

If $\gcd(a,n)=1$ and $x\equiv y\pmod{\varphi(n)}$ with $x,y\ge0$, then $a^x\equiv a^y\pmod n$.

:::

::: {.proof}

Taking $x\ge y$, write $x=y+k\varphi(n)$. Then $a^x=a^y\bigl(a^{\varphi(n)}\bigr)^k\equiv a^y\cdot1^k=a^y\pmod n$ by @thm-euler.

:::

The hypothesis $\gcd(a,n)=1$ is needed. For $n=4$, $\varphi(4)=2$ and $3\equiv1\pmod2$, yet $2^3=8\equiv0$ while $2^1=2\pmod4$. Modulo a prime $p$ the only exception is $a\equiv0$: then $a^m\equiv0$ for every $m\ge1$, but an exponent reduced to $0$ would give $1$.

::: {#exm-modular-exponentiation-1 .example}

Simplify $2^9\bmod7$. Since $\varphi(7)=6$, the exponent reduces mod $6$: $9\bmod6=3$. So $2^9\equiv2^3=8\equiv1\pmod7$.

:::

::: {#exm-exponent-reduction .example name="Exponent reduction"}

Compute $3^{36}\bmod25$. Here $\varphi(25)=20$ and $\gcd(3,25)=1$, so $3^{36}\equiv3^{36\bmod20}=3^{16}\pmod{25}$. Squaring repeatedly mod $25$: $3^2=9$, $3^4=81\equiv6$, $3^8\equiv6^2=36\equiv11$, $3^{16}\equiv11^2=121\equiv21$. So $3^{36}\equiv21\pmod{25}$, using four multiplications and no number larger than $121$.

:::

## Binomial coefficients modulo a prime

<!-- Added 2026-12-24 in our own words (owner decision 2026-12-24). No registered source states it in this form; TODO: add a source if one is integrated later. -->

::: {#prp-binomial-mod-prime .proposition name="Binomial coefficients from factorial tables"}

Let $p$ be a prime and $N<p$. Compute $f_k=k!\bmod p$ for $k=0,\dots,N$, then $g_N=f_N^{\,p-2}\bmod p$, and $g_{k-1}=k\,g_k\bmod p$ for $k=N$ down to $1$. Then $g_k$ is the inverse of $k!$, and for $0\le r\le n\le N$ the coefficient $\binom nr=n!/(r!\,(n-r)!)$ (@prp-binomial-formula) satisfies
$$\binom nr\equiv f_n\,g_r\,g_{n-r}\pmod p.$$
The tables take $O(N+\log p)$ multiplications, and each coefficient after that two.

:::

::: {.proof}

1. Since $N<p$, $p$ divides none of $1,\dots,N$, hence not $N!$ (@thm-euclidlemma). By @cor-flt, $f_N\cdot f_N^{\,p-2}=f_N^{\,p-1}\equiv1$, so $g_N$ is the inverse of $N!$.

2. If $g_k\,k!\equiv1$, then $g_{k-1}\,(k-1)!\equiv g_k\,k\,(k-1)!=g_k\,k!\equiv1$.

3. Multiply $\binom nr\,r!\,(n-r)!=n!$ by $g_r\,g_{n-r}$.

4. The table $f$ takes $N$ multiplications, the power $O(\log p)$ (@prp-fastexpcost) and the table $g$ another $N$.

:::

For $n\ge p$ the factorials vanish modulo $p$ and the method fails; Lucas' theorem (@thm-lucas) applies there. In C++ multiply in 64 bits and reduce after every product.
