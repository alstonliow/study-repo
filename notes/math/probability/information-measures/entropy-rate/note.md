---
title: "Entropy Rate"
sources: [mit6441-5]
requires: [math/probability/information-measures/conditional-divergence-and-chain-rules, math/probability/markov-chains/invariant-distributions]
status: draft
---

<!-- Added 2026-12-07 from MIT 6.441 (Spring 2016), Lecture 5 (Sections 5.5 and 5.7), in our own wording, for finite alphabets; proofs written out in steps. -->

A source that emits symbols one after another is described by the entropy of its whole output, which grows with the length. What matters for compression is the growth per symbol, the entropy rate. The lectures use it as the limit that replaces $H(X)$ for sources with memory.

::: {#def-entropy-rate .definition name="Entropy rate"}

For a process $X_1,X_2,\dots$ on a finite alphabet, the *entropy rate* is
$$\bar H=\lim_{n\to\infty}\frac1nH(X_1,\dots,X_n)$$
when the limit exists. A process is *stationary* if $(X_{k+1},\dots,X_{k+n})$ has the same law as $(X_1,\dots,X_n)$ for all $k,n$.

:::

::: {#thm-entropy-rate-stationary .theorem name="Entropy rate of a stationary process"}

For a stationary process the limit exists and
$$\bar H=\lim_{n\to\infty}\frac1nH(X^n)=\lim_{n\to\infty}H(X_n\mid X^{n-1})=\inf_nH(X_n\mid X^{n-1}),$$
and $\frac1nH(X^n)\ge H(X_n\mid X^{n-1})$ for every $n$.

:::

::: {.proof}

1. By stationarity and because conditioning reduces entropy, $H(X_{n+1}\mid X^n)\le H(X_{n+1}\mid X_2^n)=H(X_n\mid X^{n-1})$. So $a_n=H(X_n\mid X^{n-1})$ is non-increasing and bounded below by $0$, hence converges to $\inf_na_n$.

2. By the chain rule (@thm-entropy-properties), $\frac1nH(X^n)=\frac1n\sum_{k=1}^na_k$ is the Cesàro mean of a convergent sequence, so it has the same limit.

3. Since $a_k\ge a_n$ for $k\le n$, the mean is at least $a_n$.

:::

::: {#prp-markov-entropy-rate .proposition name="Entropy rate of a Markov chain"}

For a stationary Markov chain with transition matrix $P$ and stationary law $\pi$,
$$\bar H=H(X_2\mid X_1)=\sum_i\pi_i\,H(P_{i\cdot})=\sum_i\pi_i\sum_jP_{ij}\log\frac1{P_{ij}} .$$

:::

::: {.proof}

1. By the Markov property $H(X_n\mid X^{n-1})=H(X_n\mid X_{n-1})$.

2. By stationarity this equals $H(X_2\mid X_1)$ for every $n\ge2$, and $H(X_2\mid X_1)=\sum_i\pi_iH(X_2\mid X_1=i)$.

3. Apply @thm-entropy-rate-stationary.

:::

For the symmetric two-state chain with flip probability $p$, $\pi=(\frac12,\frac12)$ and each row has entropy $h(p)$, so $\bar H=h(p)$ bits. With $p=0.1$ this is $0.469$ bits per symbol, against $1$ bit for an i.i.d. fair source. The block entropies are $H(X^n)=1+(n-1)h(p)$, so $\frac1nH(X^n)$ decreases to $\bar H$ like $\frac1n$, while $H(X_n\mid X^{n-1})$ reaches $\bar H$ already at $n=2$ (@fig-entropy-rate-1).

::: {#fig-entropy-rate-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[xscale=0.6,yscale=3]
\draw[->] (0,0) -- (10.5,0) node[lab, right] {$n$};
\draw[->] (0,0) -- (0,1.15);
\foreach \n in {1,...,10} {
  \node[hl dot] at (\n,{(1+(\n-1)*0.469)/\n}) {};
  \node[dot] at (\n,{(\n==1)?1:0.469}) {};
}
\draw[faint, dashed] (0,0.469) -- (10.5,0.469);
\node[tick, left] at (0,0.469) {$0.469$};
\node[tick, left] at (0,1) {$1$};
\node[lab, above right] at (4,0.7) {$\frac1nH(X^n)$};
\node[lab, above] at (6,0.5) {$H(X_n\mid X^{n-1})$};
\end{tikzpicture}
\end{center}
```

The two sequences of @thm-entropy-rate-stationary for the symmetric Markov chain with flip probability $0.1$. The conditional entropy (small dots) is already at the entropy rate $0.469$ from $n=2$, and the per-symbol block entropy (large dots) converges to it from above.

:::

The same construction applies to a pair of processes. For jointly stationary $(X_i,Y_i)$ the *mutual information rate* is $\lim_n\frac1nI(X^n;Y^n)$, which exists by the same argument applied to $H(X^n)+H(Y^n)-H(X^n,Y^n)$, and it is the quantity that replaces $I(X;Y)$ for channels with memory.
