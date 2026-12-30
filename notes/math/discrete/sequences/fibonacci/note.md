---
title: "The Fibonacci sequence"
sources: [fit1058-cn-6.7, cs97si-2]
requires: [math/discrete/sequences/solving-recurrences]
status: draft
---

<!-- Migrated from 1058note notes/chapters/06-sequences-series.tex: The Fibonacci sequence. -->

How fast does the Fibonacci sequence grow, and is there a formula for its $n$-th term?

::: {#def-fibonacci-sequence .definition name="Fibonacci sequence"}

$f_1=1$, $f_2=1$, and $f_n=f_{n-1}+f_{n-2}$ for $n\ge3$. It begins $1,1,2,3,5,8,13,21,34,55,\dots$

:::

::: {#fig-fibonacci-1}

```{=latex}
\begin{tikzpicture}[scale=0.42]
  \foreach \x/\y/\s/\c in {0/0/1/primaryLight, 1/0/1/accentSoft, 0/1/2/secondarySoft, -3/0/3/primaryLight, -3/-5/5/accentSoft, 2/-5/8/secondarySoft}
    \filldraw[fill=\c, draw=ink] (\x,\y) rectangle (\x+\s,\y+\s);
  \foreach \x/\y/\s in {0/0/1, 1/0/1, 0/1/2, -3/0/3, -3/-5/5, 2/-5/8}
    \node[lbl] at (\x+\s/2,\y+\s/2) {$\s$};
  \draw[accent, emph] (0,1) arc[start angle=180, end angle=270, radius=1]
        arc[start angle=270, end angle=360, radius=1] arc[start angle=0, end angle=90, radius=2]
        arc[start angle=90, end angle=180, radius=3] arc[start angle=180, end angle=270, radius=5]
        arc[start angle=270, end angle=360, radius=8];
\end{tikzpicture}
```

Squares with sides $1,1,2,3,5,8$ tile a $13\times8$ rectangle, whose sides are again consecutive Fibonacci numbers

:::

The recurrence gives no formula. But the ratios $f_{n+1}/f_n$ settle near $1.618$ (for example $f_{10}/f_9=55/34$), which suggests exponential growth. We prove bounds first and then the exact formula.

### Upper bounds

::: {#prp-fibonacci-1 .proposition}

$f_n \le 2^n$ for all $n\ge1$.

:::

::: {.proof}

We use strong induction, with base cases $f_1=1\le2$ and $f_2=1\le4$. For the inductive step, let $k\ge2$ and assume the bound for $k$ and $k-1$. Then $f_{k+1}=f_k+f_{k-1}\le2^k+2^{k-1}<2^{k+1}$.

:::

The inductive step used only $2^k+2^{k-1}\le2^{k+1}$, that is $2+1\le2^2$. So any $r$ with $r+1\le r^2$ can replace $2$. The smallest positive such $r$, a root of $r^2=r+1$, gives the best bound of this form.

::: {#prp-best-bound-of-this-form .proposition name="Best bound of this form"}

Let $\varphi = \dfrac{1+\sqrt5}{2}\approx1.618$, the positive root of $r^2=r+1$. Then $f_n \le \varphi^n$ for all $n\ge1$.

:::

::: {.proof}

As before, by strong induction. The base cases are $f_1=1\le\varphi$ and $f_2=1\le\varphi^2$. For the inductive step, $f_{k+1}=f_k+f_{k-1}\le\varphi^k+\varphi^{k-1}=\varphi^{k-1}(\varphi+1)=\varphi^{k+1}$.

:::

### Lower bounds

::: {#prp-fibonacci-2 .proposition}

$f_n \ge \varphi^{n-2}$ for all $n\ge1$.

:::

::: {.proof}

By strong induction. The base cases are $f_1=1\ge\varphi^{-1}$ and $f_2=1=\varphi^0$. For the inductive step, $f_{k+1}=f_k+f_{k-1}\ge\varphi^{k-2}+\varphi^{k-3}=\varphi^{k-3}(\varphi+1)=\varphi^{k-1}$.

:::

### Asymptotic behaviour

Together the bounds give $\varphi^{n-2}\le f_n\le\varphi^n$. So $f_n$ grows like $\varphi^n$, up to a bounded factor. The number $\varphi$ is the *golden ratio*.

### An exact formula

An exact formula comes from solving the recurrence itself. Both roots of $r^2=r+1$, namely $\varphi$ and $\psi=\frac{1-\sqrt5}{2}\approx-0.618$, satisfy $r^n=r^{n-1}+r^{n-2}$. The recurrence is linear, so $\alpha\varphi^n+\beta\psi^n$ satisfies it for any constants $\alpha,\beta$. These two constants are what we need to match the two initial terms.

::: {#thm-binet .theorem name="Binet's formula"}

For all $n\ge1$,
$$f_n = \frac{\varphi^n - \psi^n}{\sqrt5}, \qquad \varphi=\frac{1+\sqrt5}{2},\quad \psi=\frac{1-\sqrt5}{2}.$$

:::

::: {.proof}

1. A sequence satisfying the recurrence is fixed by its first two terms. So it is enough to choose $\alpha,\beta$ with $\alpha\varphi+\beta\psi=1$ and $\alpha\varphi^2+\beta\psi^2=1$.

2. Multiply the first equation by $\psi$ and subtract it from the second: $\alpha\varphi(\varphi-\psi)=1-\psi$.

3. Here $1-\psi=\varphi$ and $\varphi-\psi=\sqrt5$, so $\alpha=1/\sqrt5$.

4. The first equation gives $\beta\psi=1-\varphi/\sqrt5=(\sqrt5-\varphi)/\sqrt5=-\psi/\sqrt5$, so $\beta=-1/\sqrt5$.

:::

Since $|\psi|<1$, the term $\psi^n$ tends to $0$. So $f_n/\varphi^n\to1/\sqrt5$, which agrees with the two bounds.

## Computing $f_n$ fast

<!-- Added 2026-11-26 from Stanford CS 97SI (Winter 2011-12), Lecture 2 (the matrix form of the Fibonacci numbers), in our own wording; proof written out in steps. The example is our own, checked by computation. -->

::: {#prp-fibonacci-matrix-power .proposition name="Fibonacci numbers by a matrix power"}

With $f_0=0$, for every $n\ge1$

$$
\begin{pmatrix}1&1\\1&0\end{pmatrix}^{n}=\begin{pmatrix}f_{n+1}&f_n\\f_n&f_{n-1}\end{pmatrix}.
$$

So $f_n$ (or $f_n\bmod m$) is computed with $O(\log n)$ multiplications of $2\times2$ matrices by repeated squaring, as in @def-binary-square-and-multiply-exponentiation.

:::

::: {.proof}

1. *Base* $n=1$: the matrix is $\begin{pmatrix}f_2&f_1\\f_1&f_0\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}$.

2. *Step.* If the formula holds for $n$, multiplying by the matrix once more gives
   $$\begin{pmatrix}f_{n+1}&f_n\\f_n&f_{n-1}\end{pmatrix}\begin{pmatrix}1&1\\1&0\end{pmatrix}=\begin{pmatrix}f_{n+1}+f_n&f_{n+1}\\f_n+f_{n-1}&f_n\end{pmatrix}=\begin{pmatrix}f_{n+2}&f_{n+1}\\f_{n+1}&f_n\end{pmatrix}.$$

3. *Cost.* Matrix multiplication is associative, so square-and-multiply computes the $n$-th power with at most $2\lfloor\log_2n\rfloor$ products. Reducing every entry modulo $m$ keeps the numbers small, because reduction respects sums and products.

:::

For example $\begin{pmatrix}1&1\\1&0\end{pmatrix}^{10}=\begin{pmatrix}89&55\\55&34\end{pmatrix}$, so $f_{10}=55$. Unlike Binet's formula (@thm-binet), this uses only integer arithmetic and works modulo any $m$; the same idea computes any linear recurrence $a_n=c_1a_{n-1}+\dots+c_ka_{n-k}$ with a $k\times k$ matrix in $O(k^3\log n)$.

