---
title: "The Green–Tao Theorem: Proof Strategy"
sources: [mit18225-9.1]
requires: [math/combinatorics/fourier-and-roth/progressions-and-szemeredi]
status: draft
---

<!-- Added 2026-11-30 from MIT 18.225 (Fall 2023), Sections 9.0 and 9.1, in our own wording. This is an overview note: the number-theoretic part (the construction of the pseudorandom "almost primes") is not proved, as in the lectures. -->

::: {#thm-green-tao-relative .theorem name="Green–Tao theorem"}

The primes contain arbitrarily long arithmetic progressions. More precisely, for fixed $k\ge3$, if $A$ is a $k$-AP-free subset of the primes then $|A\cap[N]|/|\mathrm{Primes}\cap[N]|\to0$: every subset of the primes of positive relative density contains arbitrarily long progressions.

:::

::: {#rmk-green-tao-not-from-szemeredi .remark name="Why Szemerédi's theorem does not suffice"}

The primes have density $(1+o(1))/\log N$ in $[N]$, tending to zero, so Szemerédi's theorem does not apply. Current bounds for Szemerédi's theorem ($|A|\le N(\log\log N)^{-c_k}$ for $k$-APs) are too weak for the density of primes, though Bloom–Sisask ($N/(\log N)^{1+c}$ for $3$-APs) does give the case $k=3$ from the density of primes alone. Erdős conjectured that every $A$ with $\sum_{a\in A}1/a=\infty$ contains arbitrarily long progressions.

:::

::: {#def-almost-primes .definition name="Pseudorandom host set (strategy)"}

Embed the primes in a larger set $S$ of "almost primes" (roughly, integers with no small prime factors), constructed by analytic number theory (sieve methods in the spirit of small gaps between primes), such that (1) the primes occupy a positive constant fraction $\delta_k$ of $S$, and (2) $S$ behaves pseudorandomly with respect to the pattern counts needed (the $k$-linear forms condition of the next notes).

:::

::: {#thm-relative-szemeredi-informal .theorem name="Relative Szemerédi theorem (informal)"}

Fix $k\ge3$. If $S\subseteq\mathbb Z/N\mathbb Z$ satisfies suitable pseudorandomness hypotheses then every $k$-AP-free subset of $S$ has size $o(|S|)$. (Here $|S|=o(N)$, otherwise this is Szemerédi's theorem, and $|S|\ge N^{1-c_k}$.) The precise statement is given in the note on the relative Szemerédi theorem.

:::

::: {#rmk-w-trick .remark name="The $W$-trick"}

Primes are biased modulo small primes (all odd, none divisible by $3$ except $3$, ...), unlike a random set of density $1/\log n$. Let $w=w(N)\to\infty$ slowly and $W=\prod_{p\le w}p$; consider only primes $\equiv1\pmod W$, i.e. the set $\{n:nW+1\text{ is prime}\}$, which has no bias modulo any fixed small prime. The relative Szemerédi theorem is applied to this set inside the almost primes.

:::

::: {#rmk-green-tao-expositions .remark name="Credits"}

The graph-theoretic proof of the relative Szemerédi theorem in these notes is due to Conlon–Fox–Zhao (2014, 2015), which simplified the hypotheses and the proof of the original argument of Green and Tao (2008), whose "transference principle" is the central new ingredient.

:::

::: {#fig-green-tao-theorem-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[regionA] (0,0) ellipse (3 and 1.1);
\node[tick] at (0,0.75) {almost primes $S$: pseudorandom, $|S|=\Theta(N/\log N)$};
\draw[regionB] (-0.3,-0.2) ellipse (1.2 and 0.5); \node[tick] at (-0.3,-0.2) {primes};
\node[tick] at (0,-1.5) {primes have positive relative density in $S$, so contain long APs};
\end{tikzpicture}
\end{center}
```

The primes sit inside a pseudorandom host set in which they have positive relative density.

:::
