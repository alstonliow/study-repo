---
title: "Rational Generating Functions and Linear Recurrences"
sources: [stanley-ec1-4.1]
requires: [math/combinatorics/foundations/generating-functions]
status: draft
---

<!-- Added 2026-11-30 from Stanley, Enumerative Combinatorics vol. 1 (2nd ed.), Section 4.1, in our own wording; proofs written out in steps. -->

::: {#thm-rational-recurrence .theorem name="Rational power series and linear recurrences"}

Let $(f_n)_{n\ge0}$ be a sequence of complex numbers, $F(x)=\sum_nf_nx^n$, and let $Q(x)=1+c_1x+\dots+c_dx^d$ with $c_d\ne0$. The following are equivalent:

1. $F(x)=P(x)/Q(x)$ for a polynomial $P$ with $\deg P<d$.
2. $f_{n+d}+c_1f_{n+d-1}+\dots+c_df_n=0$ for all $n\ge0$.

:::

::: {.proof}

1. Write $Q(x)F(x)=\sum_{m\ge0}\bigl(f_m+c_1f_{m-1}+\dots+c_df_{m-d}\bigr)x^m$ with $f_j=0$ for $j<0$.

2. Condition 2 says that the coefficient of $x^m$ vanishes for every $m\ge d$, that is $Q(x)F(x)$ is a polynomial of degree less than $d$. This is condition 1, with $P=QF$. The argument is reversible. $\blacksquare$

:::

::: {#thm-rational-closed-form .theorem name="Closed form of the coefficients"}

Let $Q(x)=\prod_{i=1}^r(1-\gamma_ix)^{d_i}$ with distinct non-zero $\gamma_i$ and $\deg P<d=\sum d_i$. Then
$$
[x^n]\frac{P(x)}{Q(x)}=\sum_{i=1}^rR_i(n)\,\gamma_i^{\,n}\qquad(n\ge0),
$$
where $R_i$ is a polynomial of degree less than $d_i$. Conversely, every sequence of this form has a rational generating function with such a denominator.

:::

::: {.proof}

1. Partial fractions: $P/Q=\sum_i\sum_{j=1}^{d_i}a_{ij}/(1-\gamma_ix)^j$ with constants $a_{ij}$, since $\deg P<\deg Q$.

2. By the binomial series, $[x^n](1-\gamma x)^{-j}=\binom{n+j-1}{j-1}\gamma^n$, and $\binom{n+j-1}{j-1}$ is a polynomial in $n$ of degree $j-1$.

3. Adding up gives the form with $R_i(n)=\sum_ja_{ij}\binom{n+j-1}{j-1}$ of degree at most $d_i-1$.

4. Conversely, the polynomials $\binom{n+j-1}{j-1}$, $1\le j\le d_i$, span all polynomials of degree less than $d_i$, so every such sequence is a combination of the series $(1-\gamma_ix)^{-j}$. $\blacksquare$

:::

::: {#fig-rational-generating-functions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
  \node[box] (a) at (0,0) {linear recurrence\\ $f_{n+d}+\dots+c_df_n=0$};
  \node[box] (b) at (5,0) {$F(x)=\dfrac{P(x)}{Q(x)}$};
  \node[box] (c) at (10,0) {$f_n=\sum R_i(n)\gamma_i^{\,n}$};
  \draw[<->] (a) -- (b) node[midway, above, lbl] {multiply by $Q$};
  \draw[<->] (b) -- (c) node[midway, above, lbl] {partial fractions};
\end{tikzpicture}
\end{center}
```

Three equivalent descriptions of the same sequence. The $\gamma_i$ are the reciprocals of the roots of $Q$, and $R_i$ has degree one less than the multiplicity of $\gamma_i$

:::

::: {#exm-rational-double-root .example name="A repeated root"}

Let $f_{n+2}=4f_{n+1}-4f_n$ with $f_0=0$, $f_1=1$. Here $Q(x)=1-4x+4x^2=(1-2x)^2$ and $P=QF$ has degree $<2$: $P=f_0+(f_1-4f_0)x=x$. So $F(x)=x/(1-2x)^2$, and
$$
f_n=[x^{n-1}]\frac1{(1-2x)^2}=n\,2^{n-1}.
$$
The values $0,1,4,12,32,\dots$ agree with the recurrence. A double root produces the factor $n$ that the distinct-root method of @thm-distinct-roots cannot give.

:::

::: {#exm-rational-no-two-ones .example name="Words without two consecutive ones"}

Let $a_n$ be the number of words in $\{0,1\}^n$ with no two adjacent $1$'s. Split by the first letter: $a_n=a_{n-1}+a_{n-2}$ (a $0$ followed by any admissible word of length $n-1$, or $10$ followed by one of length $n-2$) for $n\ge2$, with $a_0=1$, $a_1=2$. By @thm-rational-recurrence, $\sum a_nx^n=(1+x)/(1-x-x^2)$, so $a_n$ is a Fibonacci number.

:::
