---
title: "The Hardy–Ramanujan Theorem on Prime Divisors"
sources: [mit18226-4]
requires: [math/combinatorics/probabilistic-method/second-moment-method]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.226 (Fall 2022), Lecture 4, Section 4.5, in our own wording; proofs written out in steps. -->

Let $\nu(x)$ be the number of distinct primes dividing $x$. The theorem says that a typical integer $x\le n$ has about $\ln\ln n$ prime factors. The proof treats a uniformly random $x\in[n]$ as a random variable and divisibility by primes as nearly independent events (Turán 1934).

::: {#thm-hardy-ramanujan .theorem name="Hardy–Ramanujan (1917)"}

For every $\varepsilon>0$ there is $C$ such that for all large $n$, all but an $\varepsilon$-fraction of $x\in[n]$ satisfy $|\nu(x)-\ln\ln n|\le C\sqrt{\ln\ln n}$.

:::

::: {.proof}

1. Choose $x\in[n]$ uniformly. For a prime $p$ let $X_p=\mathbf 1\{p\mid x\}$. Put $M=n^{1/10}$ and $X=\sum_{p\le M}X_p$. An integer $x\le n$ has at most $10$ prime factors exceeding $n^{1/10}$, so $\nu(x)-10\le X(x)\le\nu(x)$.

2. Exactly $\lfloor n/p\rfloor$ integers up to $n$ are divisible by $p$, so $E[X_p]=\frac1p+O(\frac1n)$. By Mertens' theorem $\sum_{p\le n}1/p=\ln\ln n+O(1)$ (quoted, from analytic number theory), hence $E[X]=\ln\ln n+O(1)$.

3. For distinct primes $p,q$, $X_pX_q=1$ iff $pq\mid x$, so
$$
\operatorname{Cov}[X_p,X_q]=\frac{\lfloor n/pq\rfloor}n-\frac{\lfloor n/p\rfloor}n\frac{\lfloor n/q\rfloor}n=O\Bigl(\frac1n\Bigr).
$$
Summing over at most $M^2$ pairs gives $\sum_{p\ne q}\operatorname{Cov}[X_p,X_q]=O(M^2/n)=O(n^{-4/5})$.

4. Also $\operatorname{Var}X_p=\frac1p(1-\frac1p)+O(\frac1n)$, so
$$
\operatorname{Var}X=\sum_{p\le M}\frac1p+O(1)=\ln\ln n+O(1).
$$

5. By Chebyshev's inequality (@thm-chebyshev-s-inequality), for every $\lambda>0$,
$$
\Pr\bigl(|X-\ln\ln n|\ge\lambda\sqrt{\ln\ln n}\bigr)\le\frac{\operatorname{Var}X}{\lambda^2\ln\ln n}+o(1)=\frac1{\lambda^2}+o(1).
$$
(The $O(1)$ in the mean is absorbed into the deviation.)

6. Since $|X-\nu|\le10$, the same holds for $\nu$ with $\lambda$ slightly larger. Choose $\lambda$ with $\lambda^{-2}<\varepsilon$ and set $C=\lambda+1$. $\blacksquare$

:::

::: {#rmk-hardy-ramanujan-1 .remark name="Why the second moment works, and the Erdős–Kac theorem"}

The number of prime divisors behaves like a sum of independent variables; unlike random graphs, there are many weak dependencies, so the $\Delta^*$ method of @lem-delta-variance does not fit and the covariances are summed directly. By Lindeberg–Feller, a sum of independent Bernoulli variables with variance tending to infinity is asymptotically normal. The Erdős–Kac theorem says that $(\nu(x)-\ln\ln n)/\sqrt{\ln\ln n}$ is asymptotically $N(0,1)$ for random $x\le n$; one proof compares the moments of $\nu$ with those of $Y=\sum_{p\le M}Y_p$ for independent $Y_p\sim\mathrm{Bernoulli}(1/p)$ and applies the method of moments (a distribution determined by its moments is recovered from convergence of all moments).

:::

::: {#fig-hardy-ramanujan-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[box] (0,0) rectangle (6,0.5);
\draw[hl box] (2.2,0) rectangle (3.8,0.5);
\node[lab] at (3,-0.45) {$\ln\ln n$};
\node[lab] at (3,0.9) {$|\nu(x)-\ln\ln n|\le C\sqrt{\ln\ln n}$};
\end{tikzpicture}
\end{center}
```

Most integers $x\le n$ have a number of prime divisors in a window of width $O(\sqrt{\ln\ln n})$ around $\ln\ln n$ (highlighted).

:::
