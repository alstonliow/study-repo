---
title: "Continued Fractions"
sources: [dewolfqc-5]
requires: [math/discrete/number-theory/gcd-and-euclidean-algorithm]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 5 (Continued fractions), in our own wording. The source quotes the convergent recurrences and approximation theorems from Hardy and Wright; here the recurrences and Legendre's criterion are proved, the best-approximation property is not. -->

Shor's algorithm measures a number $b$ with $b/q$ very close to an unknown fraction $c/r$ of small denominator. Continued fractions find that fraction.

::: {#def-continued-fraction .definition name="Continued fraction, convergent"}

For integers $a_0\ge0$ and $a_1,a_2,\dots\ge1$ (the *partial quotients*), $[a_0,a_1,\dots]$ denotes $a_0+\cfrac1{a_1+\cfrac1{a_2+\cdots}}$ (finite or infinite). The finite truncation $[a_0,\dots,a_n]$ is the *$n$-th convergent*.

:::

::: {#thm-convergents .theorem name="Convergents"}

Let $p_0=a_0$, $q_0=1$, $p_1=a_1a_0+1$, $q_1=a_1$ and $p_n=a_np_{n-1}+p_{n-2}$, $q_n=a_nq_{n-1}+q_{n-2}$ for $n\ge2$. Then $[a_0,\dots,a_n]=p_n/q_n$, and

$$
p_nq_{n-1}-p_{n-1}q_n=(-1)^{n-1},
$$

so $p_n/q_n$ is in lowest terms. The denominators grow exponentially, since $q_n\ge2q_{n-2}$.

:::

::: {.proof}

1. *Formula.* By induction on $n$, in the stronger form $[a_0,\dots,a_{n-1},t]=\frac{tp_{n-1}+p_{n-2}}{tq_{n-1}+q_{n-2}}$ for real $t>0$ (with $p_{-1}=1,q_{-1}=0$). For $n=1$ it reads $a_0+\frac1t=\frac{ta_0+1}t$. For the step, $[a_0,\dots,a_n,t]=[a_0,\dots,a_{n-1},a_n+\frac1t]$; insert $a_n+\frac1t$ for $t$ and use the recurrence, giving $\frac{t(a_np_{n-1}+p_{n-2})+p_{n-1}}{t(a_nq_{n-1}+q_{n-2})+q_{n-1}}=\frac{tp_n+p_{n-1}}{tq_n+q_{n-1}}$. Setting $t=a_n$ at level $n-1$ gives $[a_0,\dots,a_n]=p_n/q_n$.

2. *Determinant.* $p_nq_{n-1}-p_{n-1}q_n=(a_np_{n-1}+p_{n-2})q_{n-1}-p_{n-1}(a_nq_{n-1}+q_{n-2})=-(p_{n-1}q_{n-2}-p_{n-2}q_{n-1})$, and for $n=1$ the value is $1$. Hence the value is $(-1)^{n-1}$, and a common divisor of $p_n,q_n$ divides $1$.

3. *Growth.* $q_n=a_nq_{n-1}+q_{n-2}\ge q_{n-1}+q_{n-2}\ge2q_{n-2}$.

:::

::: {#fig-continued-fractions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[cell frame] (1.6,0.0) rectangle (2.6,0.8);
\node[lab] at (2.1,0.4) {$0$};
\draw[cell frame] (2.6,0.0) rectangle (3.6,0.8);
\node[lab] at (3.1,0.4) {$2$};
\draw[cell frame] (3.6,0.0) rectangle (4.6,0.8);
\node[lab] at (4.1,0.4) {$1$};
\draw[cell frame] (4.6,0.0) rectangle (5.6,0.8);
\node[lab] at (5.1,0.4) {$1$};
\draw[cell frame] (5.6,0.0) rectangle (6.6,0.8);
\node[lab] at (6.1,0.4) {$2$};
\draw[cell frame] (1.6,-1.2) rectangle (2.6,-0.4);
\node[lab] at (2.1,-0.8) {$\tfrac01$};
\node[lab, note] at (2.1,-1.5) {$n=0$};
\draw[cell frame] (2.6,-1.2) rectangle (3.6,-0.4);
\node[lab] at (3.1,-0.8) {$\tfrac12$};
\node[lab, note] at (3.1,-1.5) {$n=1$};
\draw[cell frame] (3.6,-1.2) rectangle (4.6,-0.4);
\node[lab] at (4.1,-0.8) {$\tfrac13$};
\node[lab, note] at (4.1,-1.5) {$n=2$};
\draw[cell frame] (4.6,-1.2) rectangle (5.6,-0.4);
\node[lab] at (5.1,-0.8) {$\tfrac25$};
\node[lab, note] at (5.1,-1.5) {$n=3$};
\draw[hl cell] (5.6,-1.2) rectangle (6.6,-0.4);
\node[lab] at (6.1,-0.8) {$\tfrac5{13}$};
\node[lab, note] at (6.1,-1.5) {$n=4$};
\node[lab, anchor=east] at (1.4,0.4) {$a_n$};
\node[lab, anchor=east] at (1.4,-0.8) {$p_n/q_n$};
\end{tikzpicture}
\end{center}
```

The continued fraction $\frac5{13}=[0,2,1,1,2]$ and its convergents $p_n/q_n$, computed by $p_n=a_np_{n-1}+p_{n-2}$ and $q_n=a_nq_{n-1}+q_{n-2}$.

:::

Every real $x$ has an expansion given by the algorithm $a_0=\lfloor x\rfloor$, $x_1=\frac1{x-a_0}$, $a_1=\lfloor x_1\rfloor$, $x_2=\frac1{x_1-a_1}$, and so on: take the integer part, then continue with the reciprocal of the fractional part. For a rational $x=u/v$ this is the Euclidean algorithm on $(u,v)$ with the quotients as partial quotients (@def-euclidean-algorithm-ea), so it terminates after $O(\log v)$ steps and all convergents are computed efficiently.

::: {#thm-legendre-convergents .theorem name="Legendre's criterion"}

If $p/q$ is a fraction in lowest terms and $x$ is real with $\big|x-\frac pq\big|<\frac1{2q^2}$, then $p/q$ is a convergent of the continued fraction expansion of $x$.

:::

::: {.proof}

1. Write $x-\frac pq=\frac{\sigma\theta}{q^2}$ with $\sigma=\pm1$ and $0\le\theta<\frac12$. A rational $p/q$ has two expansions $[a_0,\dots,a_n]$ with the last partial quotient $\ge1$ and $[a_0,\dots,a_n-1,1]$ whose lengths differ by one, so we may choose the one whose length $n$ satisfies $(-1)^n=\sigma$; then $p_n=p,q_n=q$ by @thm-convergents.

2. Define $\omega$ by $x=\frac{\omega p_n+p_{n-1}}{\omega q_n+q_{n-1}}$, that is $x=[a_0,\dots,a_n,\omega]$ formally. Then
$$
x-\frac{p_n}{q_n}=\frac{p_{n-1}q_n-p_nq_{n-1}}{q_n(\omega q_n+q_{n-1})}=\frac{(-1)^n}{q(\omega q+q_{n-1})}.
$$

3. Comparing with step 1, $\frac\theta{q^2}=\frac1{q(\omega q+q_{n-1})}$, so $\omega=\frac1\theta-\frac{q_{n-1}}q>2-1=1$, because $q_{n-1}\le q_n=q$.

4. Since $\omega>1$, expand $\omega=[b_0,b_1,\dots]$ with $b_0\ge1$. Then $x=[a_0,\dots,a_n,b_0,b_1,\dots]$ is a valid continued fraction expansion of $x$, so $p/q$ is its $n$-th convergent. (The expansion of a real number is unique except for the two forms of a rational.)

:::

For Shor's algorithm take $x=b/q$ and $p/q=c/r$: since $q>N^2\ge r^2$ and $\big|\frac bq-\frac cr\big|\le\frac1{2q}<\frac1{2r^2}$, the fraction $c/r$ is among the $O(\log q)$ convergents of $b/q$, and the one with largest denominator $\le N$ is it. The convergents also satisfy $\big|x-\frac{p_n}{q_n}\big|<\frac1{q_n^2}$ and are the best approximations of their size: if $q\le q_n$ and $p/q\ne p_n/q_n$ then $|x-p_n/q_n|<|x-p/q|$ (Hardy and Wright, quoted without proof).
