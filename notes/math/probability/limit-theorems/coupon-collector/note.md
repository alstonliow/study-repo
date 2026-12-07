---
title: "The coupon collector's problem"
sources: [cs70-19.1.2]
requires: [math/probability/distributions/geometric-distribution]
aliases: [math/probability/coupon-collector, math/probability/discrete/coupon-collector, math/probability/tail-bounds/coupon-collector]   # old ids (moved)
status: draft
---

<!-- Source: UC Berkeley CS 70, Fall 2020, Note 19 §1.2 (cs70-19.1.2); reviewed 2026-12-07 (motivation, remark to prose, one figure; example moved to example.md). -->

To collect a full set of $n$ different cards, one buys boxes that each hold a uniformly random card. The distribution of the number of boxes is hard to compute directly, but its expectation follows from linearity and the geometric distribution.

::: {#thm-coupon-collector .theorem name="Coupon collector"}

There are $n$ types of coupon, and each draw gives a type chosen uniformly at random, independently. Let $T$ be the number of draws needed to collect all $n$ types. Then
$$E[T] = n H_n = n\left(1+\frac12+\cdots+\frac1n\right).$$

:::

::: {.proof}

Let $T_i$ be the number of draws taken to go from $i-1$ to $i$ distinct types, so $T=\sum_{i=1}^n T_i$. When $i-1$ types have been collected, each draw is new with probability $\frac{n-i+1}{n}$, so $T_i$ is geometric with this $p$, and $E[T_i]=\frac{n}{n-i+1}$. By linearity,
$$E[T] = \sum_{i=1}^n \frac{n}{n-i+1} = n\sum_{j=1}^n\frac1j = nH_n,$$
substituting $j=n-i+1$.

:::

::: {#fig-coupon-collector-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\draw[->] (0,0) -- (4.8,0) node[lab, right] {throws};
\draw[->] (0,0) -- (0,3.0) node[lab, above] {distinct faces};
\draw[emph] (0.00,0.00) -- (0.30,0.00) -- (0.30,0.45);
\node[hl dot] at (0.30,0.45) {};
\draw[emph] (0.30,0.45) -- (0.60,0.45) -- (0.60,0.90);
\node[hl dot] at (0.60,0.90) {};
\draw[emph] (0.60,0.90) -- (0.90,0.90) -- (0.90,1.35);
\node[hl dot] at (0.90,1.35) {};
\draw[emph] (0.90,1.35) -- (1.20,1.35) -- (1.20,1.35);
\draw[emph] (1.20,1.35) -- (1.50,1.35) -- (1.50,1.35);
\draw[emph] (1.50,1.35) -- (1.80,1.35) -- (1.80,1.80);
\node[hl dot] at (1.80,1.80) {};
\draw[emph] (1.80,1.80) -- (2.10,1.80) -- (2.10,2.25);
\node[hl dot] at (2.10,2.25) {};
\draw[emph] (2.10,2.25) -- (2.40,2.25) -- (2.40,2.25);
\draw[emph] (2.40,2.25) -- (2.70,2.25) -- (2.70,2.25);
\draw[emph] (2.70,2.25) -- (3.00,2.25) -- (3.00,2.25);
\draw[emph] (3.00,2.25) -- (3.30,2.25) -- (3.30,2.25);
\draw[emph] (3.30,2.25) -- (3.60,2.25) -- (3.60,2.25);
\draw[emph] (3.60,2.25) -- (3.90,2.25) -- (3.90,2.25);
\draw[emph] (3.90,2.25) -- (4.20,2.25) -- (4.20,2.70);
\node[hl dot] at (4.20,2.70) {};
\draw (0,0.45) -- (-0.08,0.45) node[tick, left] {$1$};
\draw (0,0.9) -- (-0.08,0.9) node[tick, left] {$2$};
\draw (0,1.35) -- (-0.08,1.35) node[tick, left] {$3$};
\draw (0,1.8) -- (-0.08,1.8) node[tick, left] {$4$};
\draw (0,2.25) -- (-0.08,2.25) node[tick, left] {$5$};
\draw (0,2.7) -- (-0.08,2.7) node[tick, left] {$6$};
\draw (4.2,0) -- (4.2,-0.08) node[tick, below] {$14$};
\end{tikzpicture}
\end{center}
```

One run of collecting all faces of a die, which took 14 throws. New faces (dots) come fast at first and slowly at the end; the expected total is $6H_6=14.7$

:::

Since $H_n\approx\ln n$ (@sec-math-calculus-single-variable-limits-sums-and-series), collecting all $n$ types takes about $n\ln n$ draws, not about $n$: the early types come quickly, and the last one alone takes $n$ draws on average. For a die, $6H_6=6\bigl(1+\frac12+\cdots+\frac16\bigr)=14.7$ throws (@exm-coupon-collector-1).
