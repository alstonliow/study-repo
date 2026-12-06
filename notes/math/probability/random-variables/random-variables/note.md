---
title: "Random Variables and Distributions"
sources: [fit1058-cn-10.1, fit1058-cn-10.2, cs70-15.3]
requires: [math/probability/foundations/conditional-probability]
aliases: [math/probability/random-variables, math/probability/discrete/random-variables]   # old ids (moved)
status: draft
---

<!-- Rewritten 2026-12-06 in review after CS 70 (Fall 2020) Note 15 §1–3, in our own words; remarks turned into prose. -->

Often we care about a number measured on the outcome, such as the number of heads in four tosses. It is $3$ for $HTHH$ and $2$ for $HTHT$: it is not a fixed number, but each of its values has a probability.

## Random variables

::: {#def-random-variable .definition name="Random variable"}

A *random variable* on a sample space $\Omega$ is a function $X:\Omega\to\mathbb{R}$.

:::

The name is misleading: $X$ is neither random nor a variable, but a fixed function. What is random is the outcome $\omega$, and with it the value $X(\omega)$.

::: {#fig-random-variables-2}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[set] at (0,0) {};
\node[lab] at (0,1.9) {$S$};
\node[lab] (o0) at (0,1.05) {HH};
\node[lab] (o1) at (0,0.35) {HT};
\node[lab] (o2) at (0,-0.35) {TH};
\node[lab] (o3) at (0,-1.05) {TT};
\draw[->] (2.5,-1.6) -- (2.5,1.6) node[lab, above] {$\mathbb R$};
\node[dot] (v0) at (2.5,-1) {};
\node[tick, right] at (v0.east) {$0$};
\node[dot] (v1) at (2.5,0) {};
\node[tick, right] at (v1.east) {$1$};
\node[dot] (v2) at (2.5,1) {};
\node[tick, right] at (v2.east) {$2$};
\draw[map] (o0.east) -- (v2);
\draw[map] (o1.east) -- (v1);
\draw[map] (o2.east) -- (v1);
\draw[map] (o3.east) -- (v0);
\node[lab] at (1.3,1.6) {$X$};
\end{tikzpicture}
\end{center}
```

A random variable is a function on the sample space: $X$ sends each outcome of two coin tosses to its number of heads

:::

::: {#exm-random-variables-1 .example}

Throw two dice, so $\Omega=\{1,\dots,6\}^2$. The total $Z(d_1,d_2)=d_1+d_2$ is a random variable with values in $\{2,\dots,12\}$; the event $Z=9$ is $\{(3,6),(4,5),(5,4),(6,3)\}$.

:::

## Probability distributions

We write $X=a$ for the event $\{\omega\in\Omega:X(\omega)=a\}$, and similarly $X\le a$. As $a$ runs over the values of $X$, the events $X=a$ are disjoint and cover $\Omega$, because $X$ gives every outcome exactly one value. So their probabilities add up to $1$.

::: {#def-probability-distribution .definition name="Probability distribution"}

The *probability distribution* of $X$ is the function $p(a) = \Pr(X=a)$ over the possible values $a$ of $X$.

:::

::: {#exm-random-variables-1-2 .example}

For the total $Z$ of two fair dice,
$$\begin{array}{c|ccccccccccc}
a & 2&3&4&5&6&7&8&9&10&11&12\\\hline
36\Pr(Z=a) & 1&2&3&4&5&6&5&4&3&2&1
\end{array}$$

:::

::: {#fig-random-variables-1}

```{=latex}
\begin{tikzpicture}[x=0.62cm, y=0.42cm]
  \foreach \y in {2,4,6} {\draw[rule] (1.4,\y) -- (12.6,\y); \node[left, tick] at (1.4,\y) {$\y/36$};}
  \draw (1.4,0) -- (12.6,0);
  \foreach \k/\c in {2/1,3/2,4/3,5/4,6/5,7/6,8/5,9/4,10/3,11/2,12/1} {
    \fill[primaryStrong] (\k-0.34,0) rectangle (\k+0.34,\c);
    \node[below, tick] at (\k,0) {$\k$};
  }
\end{tikzpicture}
```

The distribution of the total $Z$ of two fair dice: symmetric about $7$, the most likely total

:::

The most common distributions (Bernoulli, binomial, hypergeometric, geometric, Poisson) have their own notes (@sec-math-probability-distributions-standard-distributions).

## Joint distributions

Several random variables can live on the same sample space: on two tosses, the number of heads, the number of tails, and whether the first toss is heads.

::: {#def-joint-distribution .definition name="Joint and marginal distributions"}

The *joint distribution* of $X$ and $Y$ on the same sample space gives
$$\Pr(X=a,\ Y=b)$$
for every pair of values $(a,b)$. The distribution of $X$ alone is its *marginal distribution*:
$$\Pr(X=a)=\sum_b \Pr(X=a,\ Y=b).$$
The same applies to any finite number of random variables.

:::

::: {.proof name="Why the marginal formula holds"}

The events $Y=b$ are disjoint and cover $\Omega$, so $X=a$ is the disjoint union of the events $X=a,\ Y=b$.

:::

::: {#def-independent-random-variables .definition name="Independent random variables"}

$X,Y$ are *independent* if for all $a,b$,
$$\Pr(X=a,\ Y=b) = \Pr(X=a)\cdot\Pr(Y=b).$$

:::

So $X$ and $Y$ are independent when the events $X=a$ and $Y=b$ are independent for every pair of values, that is, when the joint distribution is the product of the marginals. The results of repeated tosses of a coin are mutually independent and have the same distribution; such random variables are called *i.i.d.* (independent and identically distributed).
