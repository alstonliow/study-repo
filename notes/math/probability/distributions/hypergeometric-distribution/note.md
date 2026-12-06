---
title: "Hypergeometric Distribution"
sources: [cs70-15.2]
requires: [math/probability/distributions/binomial-distribution]
aliases: [math/probability/hypergeometric-distribution, math/probability/discrete/hypergeometric-distribution]   # old ids (moved)
status: draft
---

<!-- Added 2026-11-17 from CS70 Note 15 §2 (cs70-15.2), in our own wording. Rewritten 2026-12-07 in review after CS 70 (Fall 2020) Note 15 §2, in our own words; remarks turned into prose. -->

An urn holds $N$ balls, $B$ black and $N-B$ white, and we draw $n\le N$ of them. If the balls are drawn *with* replacement, every draw is black with probability $\frac BN$, independently of the others, so the number of black balls is $\mathrm{Bin}\bigl(n,\frac BN\bigr)$ (@def-binomial-distribution). Without replacement the draws are no longer independent, and the distribution changes.

::: {#def-hypergeometric-distribution .definition name="Hypergeometric distribution"}

Draw $n\le N$ balls *without* replacement from an urn with $B$ black and $N-B$ white balls, all orders equally likely. The number $Y$ of black balls drawn has the *hypergeometric distribution*, $Y\sim\mathrm{Hypergeometric}(N,B,n)$:
$$\Pr(Y=k)=\frac{\binom Bk\binom{N-B}{n-k}}{\binom Nn},\qquad k=0,1,\dots,n,$$
where $\binom mj=0$ when $j>m$.

:::

::: {.proof}

1. Consider one sequence of $n$ draws with $k$ black balls first and then $n-k$ white ones. By the product rule (@thm-chain-rule),
   $$\Pr=\frac{B}{N}\cdot\frac{B-1}{N-1}\cdots\frac{B-k+1}{N-k+1}\cdot\frac{N-B}{N-k}\cdots\frac{N-B-(n-k)+1}{N-n+1}=\frac{(B)_k\,(N-B)_{n-k}}{(N)_n},$$
   using falling factorials (@def-falling-factorial).

2. Any other sequence with $k$ black and $n-k$ white balls has the same probability. Its numerators are the same factors in a different order, and its denominators are again $N,N-1,\dots,N-n+1$.

3. There are $\binom nk$ such sequences, one for each choice of the $k$ draws that are black. They are mutually exclusive, so
   $$\Pr(Y=k)=\binom nk\frac{(B)_k\,(N-B)_{n-k}}{(N)_n}.$$

4. Writing $(m)_j=j!\binom mj$ (@prp-binomial-formula),
   $$\binom nk\frac{k!\binom Bk\,(n-k)!\binom{N-B}{n-k}}{n!\binom Nn}=\frac{\binom Bk\binom{N-B}{n-k}}{\binom Nn},$$
   since $\binom nk\,k!\,(n-k)!=n!$.

:::

The formula also counts sets: there are $\binom Nn$ equally likely sets of $n$ balls, and $\binom Bk\binom{N-B}{n-k}$ of them contain exactly $k$ black balls. So $\Pr(Y=k)>0$ only when $\max(0,n+B-N)\le k\le\min(n,B)$.

::: {#fig-hypergeometric-distribution-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=8cm]
\foreach \k/\a/\b in {0/0.0511/0.0778,1/0.2554/0.2592,2/0.3973/0.3456,3/0.2384/0.2304,4/0.0542/0.0768,5/0.0036/0.0102} {\fill[bar] ({\k-0.3},0) rectangle (\k,\a); \draw[cell frame] (\k,0) rectangle ({\k+0.3},\b); \node[tick, below] at (\k,0) {$\k$};}
\draw[muted] (-0.6,0) -- (5.6,0);
\fill[bar] (3.6,0.4) rectangle (3.85,0.43); \node[lab, anchor=west] at (3.9,0.415) {without replacement};
\draw[cell frame] (3.6,0.34) rectangle (3.85,0.37); \node[lab, anchor=west] at (3.9,0.355) {with replacement};
\end{tikzpicture}
\end{center}
```

Drawing $n=5$ balls from $N=20$, of which $B=8$ are black: $\mathrm{Hypergeometric}(20,8,5)$ without replacement, and $\mathrm{Bin}(5,0.4)$ with replacement. Without replacement the count is more concentrated around the mean $2$.

:::

::: {#prp-hypergeometric-mean-variance .proposition name="Mean and variance of the hypergeometric distribution"}

If $Y\sim\mathrm{Hypergeometric}(N,B,n)$ and $p=\frac BN$, then
$$E[Y]=np,\qquad \mathrm{Var}(Y)=np(1-p)\,\frac{N-n}{N-1}.$$

:::

::: {.proof}

1. Number the draws $1,\dots,n$ and let $I_i$ indicate that draw $i$ is black, so $Y=I_1+\dots+I_n$. By symmetry each draw is equally likely to be any of the $N$ balls, so $\Pr(I_i=1)=p$, and $E[Y]=np$ by @thm-linearity-of-expectation.

2. For $i\ne j$, draws $i$ and $j$ are both black with probability $\frac BN\cdot\frac{B-1}{N-1}$. With $B=pN$,
   $$\mathrm{Cov}(I_i,I_j)=\frac{p(pN-1)}{N-1}-p^2=\frac{p\,(pN-1-pN+p)}{N-1}=-\frac{p(1-p)}{N-1}.$$

3. Expanding $\mathrm{Var}(Y)$ as the sum of all covariances $\mathrm{Cov}(I_i,I_j)$ (@prp-covariance-properties), with $\mathrm{Var}(I_i)=p(1-p)$ and $n(n-1)$ ordered pairs $i\ne j$:
   $$\mathrm{Var}(Y)=np(1-p)-n(n-1)\frac{p(1-p)}{N-1}=np(1-p)\,\frac{N-1-(n-1)}{N-1}=np(1-p)\,\frac{N-n}{N-1}.$$

:::

The factor $\frac{N-n}{N-1}<1$ (for $n>1$) is why drawing without replacement is more concentrated than $\mathrm{Bin}(n,p)$: both have mean $np$, but the variance is smaller. For $N$ much larger than $n$ the factor is close to $1$ and the two distributions are almost the same.
