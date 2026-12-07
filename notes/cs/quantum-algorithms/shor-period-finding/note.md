---
title: "Shor's Period-Finding Algorithm"
sources: [dewolfqc-5]
requires: [cs/quantum-algorithms/quantum-fourier-transform, cs/quantum-algorithms/factoring-to-period-finding, cs/quantum-algorithms/continued-fractions]
status: draft
---

<!-- Added 2026-12-08 from de Wolf, Quantum Computing: Lecture Notes (v6), Chapter 5 (Shor's period-finding algorithm), in our own wording. The source quotes the probability bound $4/\pi^2$ of the hard case from Shor and from Nielsen and Chuang; the estimate below, with its $1-O(1/N)$ correction, is our own computation. The number-theoretic fact $\varphi(r)=\Omega(r/\log\log r)$ is quoted from Hardy and Wright. -->

Shor's algorithm has the structure of Simon's (transform, function evaluation, transform), with the Fourier transform over $\mathbb Z_q$ instead of over $\mathbb Z_2^n$. The Fourier transform of a state supported on a progression $s,s+r,s+2r,\dots$ is concentrated near multiples of $q/r$, from which $r$ is recovered.

::: {#def-shor-algorithm .definition name="Shor's period-finding algorithm"}

Given $f$ as in @def-period-finding, choose $q=2^\ell$ with $N^2<q\le2N^2$, and let $O_f:|a\rangle|0^n\rangle\mapsto|a\rangle|f(a)\rangle$ with $\ell$ qubits in the first and $n=\lceil\log N\rceil$ qubits in the second register.

1. Start with $|0^\ell\rangle|0^n\rangle$ and apply $F_q$ (or $H^{\otimes\ell}$) to the first register: $\frac1{\sqrt q}\sum_{a=0}^{q-1}|a\rangle|0^n\rangle$.
2. Apply $O_f$: $\frac1{\sqrt q}\sum_a|a\rangle|f(a)\rangle$.
3. Measure the second register, obtaining $f(s)$ for some $s<r$.
4. Apply $F_q$ to the first register and measure it, obtaining $b$.
5. Compute the fraction $c'/r'$ with $r'\le N$ closest to $b/q$ by continued fractions; output $r'$ if $f(r')=f(0)$.

:::

::: {#fig-shor-period-finding-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\begin{scope}[shift={(0,0)}]
\draw (0.5,-0.0) -- (7.2,-0.0);
\node[lab, anchor=east] at (0.45,-0.0) {$|0^\ell\rangle$};
\node[lab, anchor=west] at (7.25,-0.0) {$b$};
\draw (0.5,-0.95) -- (7.2,-0.95);
\node[lab, anchor=east] at (0.45,-0.95) {$|0^n\rangle$};
\node[box] at (0.9,-0.0) {$F_q$};
\path[draw=ink, fill=primarySoft] (1.75,0.38) rectangle (2.75,-1.33);
\node at (2.25,-0.48) {$O_f$};
\node[box] at (3.6,-0.95) {\footnotesize meas.};
\node[box] at (4.95,-0.0) {$F_q$};
\node[box] at (6.3,-0.0) {\footnotesize meas.};

\end{scope}
\end{tikzpicture}
\end{center}
```

Shor's period-finding algorithm: Fourier transform, evaluation of $f$ with measurement of the second register, Fourier transform, measurement.

:::

## Analysis

::: {#lem-shor-state .lemma name="The state before the final measurement"}

After step 3 the first register is $\frac1{\sqrt m}\sum_{j=0}^{m-1}|jr+s\rangle$, where $m$ is the number of $j$ with $jr+s<q$ (so $m=\lfloor q/r\rfloor$ or $\lceil q/r\rceil$). After step 4, if $\rho_b=e^{2\pi irb/q}\ne1$ then $|b\rangle$ is measured with probability

$$
\frac{1}{mq}\Big|\sum_{j=0}^{m-1}\rho_b^{\,j}\Big|^2=\frac1{mq}\,\frac{\sin^2(\pi mrb/q)}{\sin^2(\pi rb/q)},
$$

and with probability $m/q$ if $\rho_b=1$.

:::

::: {.proof}

1. $f(a)=f(s)$ iff $a\equiv s\pmod r$, so the measurement of step 3 leaves the superposition of $|s\rangle,|s+r\rangle,\dots$, and the second register holds the classical value $f(s)$.

2. $F_q\frac1{\sqrt m}\sum_j|jr+s\rangle=\frac1{\sqrt{mq}}\sum_be^{2\pi isb/q}\big(\sum_{j<m}\rho_b^{\,j}\big)|b\rangle$.

3. For $\rho_b\ne1$ the geometric sum is $\frac{1-\rho_b^m}{1-\rho_b}$, and $|1-e^{i\theta}|=2|\sin(\theta/2)|$ gives the stated modulus; for $\rho_b=1$ the sum is $m$, with probability $m^2/(mq)=m/q$.

:::

::: {#prp-shor-easy-case .proposition name="Easy case: $r$ divides $q$"}

If $r\mid q$ then $m=q/r$ and the measured $b$ is $cq/r$ for a uniformly random $c\in\{0,\dots,r-1\}$.

:::

::: {.proof}

1. $\rho_b=1$ iff $rb/q\in\mathbb Z$ iff $b$ is a multiple of $q/r$. For such $b$ the probability is $m/q=1/r$.

2. There are $r$ such $b$, so their probabilities already sum to $1$, and every other $b$ has probability $0$.

:::

Then $b/q=c/r$ with $c$ uniform, and $r$ is the denominator of $b/q$ in lowest terms if $\gcd(c,r)=1$. The proportion of such $c$ is $\varphi(r)/r=\Omega(1/\log\log r)$, so $O(\log\log N)$ repetitions find $r$ (and a number $r'=r/\gcd(c,r)$ that fails the test $f(r')=f(0)$ is simply discarded).

::: {#lem-shor-hard-case .lemma name="Hard case: $r$ need not divide $q$"}

Let $N\ge2$ and $r\le N$. For each $c\in\{0,\dots,r-1\}$ let $b_c$ be the integer nearest to $cq/r$. The $b_c$ are distinct, and each is measured with probability at least $\frac4{\pi^2r}\big(1-O(1/N)\big)$. In particular the outcome is some $b_c$, with $|b_c/q-c/r|\le\frac1{2q}$, with probability at least $\frac4{\pi^2}(1-O(1/N))$, and $c$ is coprime to $r$ with probability $\Omega(1/\log\log N)$ among these.

:::

::: {.proof}

1. Distinctness: consecutive values $cq/r$ differ by $q/r\ge N>1$.

2. Put $\varepsilon=rb_c-cq$, so $|\varepsilon|\le r/2$ and $\rho_{b_c}=e^{2\pi i\varepsilon/q}$. If $\varepsilon=0$ the probability is $m/q\ge1/r\cdot(1-1/N)$. Otherwise let $\theta=\pi\varepsilon/q$; then $|\theta|\le\frac{\pi r}{2q}<\frac\pi{2N}$ and, as $m\le q/r+1$, $|m\theta|\le\frac\pi2(1+\frac rq)\le\frac\pi2(1+\frac1N)$.

3. For $|x|\le\frac\pi2$ we have $|\sin x|\ge\frac{2|x|}\pi$, and for $\frac\pi2<|x|\le\frac\pi2(1+\frac1N)$ we have $|\sin x|\ge\cos\frac\pi{2N}$; in both cases $|\sin x|\ge\frac{2|x|}\pi(1-O(1/N))$. Also $|\sin\theta|\le|\theta|$.

4. Therefore the probability of $b_c$ is at least $\frac1{mq}\cdot\frac{4m^2\theta^2}{\pi^2\theta^2}(1-O(\tfrac1N))=\frac{4m}{\pi^2q}(1-O(\tfrac1N))\ge\frac4{\pi^2r}(1-O(\tfrac1N))$, using $m\ge q/r-1\ge\frac qr(1-\frac1N)$.

5. Summing over the $r$ values of $c$ gives the bound. Restricting to $c$ coprime to $r$ multiplies it by $\varphi(r)/r=\Omega(1/\log\log r)$.

:::

::: {#thm-shor-period-finding .theorem name="Shor's period-finding algorithm"}

With the parameters of @def-shor-algorithm, a run of steps 1–5 outputs $r$ with probability $\Omega(1/\log\log N)$, so $O(\log\log N)$ repetitions find the period with constant probability. Each repetition uses one evaluation of $f$ and two $O((\log N)^2)$-gate quantum Fourier transforms.

:::

::: {.proof}

1. By @lem-shor-hard-case, with probability $\Omega(1/\log\log N)$ the outcome is $b=b_c$ with $\gcd(c,r)=1$ and $|b/q-c/r|\le\frac1{2q}$.

2. Two distinct fractions $c/r$ and $c'/r'$ with $r,r'\le N$ differ by at least $\frac1{rr'}\ge\frac1{N^2}>\frac1q$, since $cr'-c'r$ is a nonzero integer. So $c/r$ is the only fraction with denominator $\le N$ within $\frac1{2q}$ of $b/q$.

3. Since $\frac1{2q}<\frac1{2N^2}\le\frac1{2r^2}$, $c/r$ is a convergent of the continued fraction of $b/q$ (@thm-legendre-convergents), found efficiently; in lowest terms its denominator is $r$.

4. The candidate is verified by checking $f(r')=f(0)$.

:::

The function $f$ needs $O(\log\log N)$ evaluations and $\log q\approx2\log N$ plus $\lceil\log N\rceil$ qubits, about $3\log N$ in total. Whenever the test fails the whole procedure is simply repeated, and the number of $f$-evaluations can in fact be brought down to $O(1)$. By contrast, every classical bounded-error algorithm needs $\Omega(N^{1/3}/\sqrt{\log N})$ evaluations of $f$ in the black-box model (Cleve).
